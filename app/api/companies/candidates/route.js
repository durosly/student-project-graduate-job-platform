import { requireAuth, requireRole } from "@/lib/auth-middleware";
import { Application, Job } from "@/models";
import connectDB from "@/lib/db";

export async function GET(req) {
	try {
		await connectDB();
		const user = await requireAuth(req);
		requireRole(user, "employer");

		const { searchParams } = new URL(req.url);
		const jobId = searchParams.get("jobId");
		const status = searchParams.get("status");
		const page = parseInt(searchParams.get("page") || "1");
		const limit = parseInt(searchParams.get("limit") || "10");
		const skip = (page - 1) * limit;

		// Get all jobs posted by this company
		const companyJobs = await Job.find({ postedBy: user._id }).select("_id");
		const jobIds = companyJobs.map((job) => job._id);

		const query = { job: { $in: jobIds } };
		if (jobId) {
			query.job = jobId;
		}
		if (status) {
			query.status = status;
		}

		const [applications, total] = await Promise.all([
			Application.find(query)
				.populate("student", "name email")
				.populate("job", "title location")
				.skip(skip)
				.limit(limit)
				.sort({ appliedAt: -1 }),
			Application.countDocuments(query),
		]);

		return Response.json({
			applications,
			pagination: {
				page,
				limit,
				total,
				pages: Math.ceil(total / limit),
			},
		});
	} catch (error) {
		if (error instanceof Response) return error;
		console.error("Error fetching candidates:", error);
		return Response.json({ error: "Internal server error" }, { status: 500 });
	}
}
