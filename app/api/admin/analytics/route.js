import { requireAuth, requireRole } from "@/lib/auth-middleware";
import { User, Job, Application, StudentProfile } from "@/models";
import connectDB from "@/lib/db";

export async function GET(req) {
	try {
		await connectDB();
		const user = await requireAuth(req);
		requireRole(user, "admin");

		const [totalUsers, totalJobs, totalApplications, totalEmployers, totalGraduates, employedGraduates] = await Promise.all([
			User.countDocuments(),
			Job.countDocuments(),
			Application.countDocuments(),
			User.countDocuments({ role: "employer" }),
			User.countDocuments({ role: "graduate" }),
			Application.countDocuments({ status: "hired" }),
		]);

		// Employment tracking by month (last 6 months)
		const sixMonthsAgo = new Date();
		sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

		const employmentData = await Application.aggregate([
			{
				$match: {
					status: "hired",
					appliedAt: { $gte: sixMonthsAgo },
				},
			},
			{
				$group: {
					_id: {
						year: { $year: "$appliedAt" },
						month: { $month: "$appliedAt" },
					},
					count: { $sum: 1 },
				},
			},
			{
				$sort: { "_id.year": 1, "_id.month": 1 },
			},
		]);

		const employmentTracking = employmentData.map((item) => ({
			month: new Date(item._id.year, item._id.month - 1).toLocaleDateString("en-US", { month: "short" }),
			employed: item.count,
		}));

		return Response.json({
			stats: {
				totalUsers,
				totalJobs,
				totalApplications,
				totalEmployers,
				totalGraduates,
				employedGraduates,
			},
			employmentTracking,
		});
	} catch (error) {
		if (error instanceof Response) return error;
		console.error("Error fetching analytics:", error);
		return Response.json({ error: "Internal server error" }, { status: 500 });
	}
}
