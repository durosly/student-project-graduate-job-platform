import { requireAuth, requireRole } from "@/lib/auth-middleware";
import { Job, StudentProfile, SavedJob, Application } from "@/models";
import connectDB from "@/lib/db";

export async function GET(req) {
	try {
		await connectDB();
		const user = await requireAuth(req);
		requireRole(user, "graduate");

		// Get student profile and skills
		const profile = await StudentProfile.findOne({ user: user._id });
		const studentSkills = profile?.skills || [];

		// Get already applied and saved job IDs
		const [appliedJobs, savedJobs] = await Promise.all([
			Application.find({ student: user._id }).select("job"),
			SavedJob.find({ student: user._id }).select("job"),
		]);

		const excludedJobIds = [
			...appliedJobs.map((app) => app.job.toString()),
			...savedJobs.map((saved) => saved.job.toString()),
		];

		// Find jobs that match student skills
		const jobs = await Job.find({
			status: "active",
			_id: { $nin: excludedJobIds },
		})
			.populate("company", "name")
			.sort({ createdAt: -1 })
			.limit(20);

		// Score jobs based on skill match
		const scoredJobs = jobs.map((job) => {
			const jobSkills = job.requiredSkills || [];
			const matchingSkills = jobSkills.filter((skill) =>
				studentSkills.some((studentSkill) => studentSkill.toLowerCase().includes(skill.toLowerCase()) || skill.toLowerCase().includes(studentSkill.toLowerCase()))
			);
			const matchScore = jobSkills.length > 0 ? (matchingSkills.length / jobSkills.length) * 100 : 0;

			return {
				...job.toObject(),
				matchScore: Math.round(matchScore),
			};
		});

		// Sort by match score
		scoredJobs.sort((a, b) => b.matchScore - a.matchScore);

		return Response.json({ jobs: scoredJobs });
	} catch (error) {
		if (error instanceof Response) return error;
		console.error("Error fetching recommendations:", error);
		return Response.json({ error: "Internal server error" }, { status: 500 });
	}
}
