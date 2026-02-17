import { requireAuth, requireRole } from "@/lib/auth-middleware";
import { SavedJob } from "@/models";
import connectDB from "@/lib/db";

export async function GET(req) {
	try {
		await connectDB();
		const user = await requireAuth(req);
		requireRole(user, "graduate");

		const { searchParams } = new URL(req.url);
		const page = parseInt(searchParams.get("page") || "1");
		const limit = parseInt(searchParams.get("limit") || "10");
		const skip = (page - 1) * limit;

		const [savedJobs, total] = await Promise.all([
			SavedJob.find({ student: user._id })
				.populate("job", "title location type company requiredSkills")
				.skip(skip)
				.limit(limit)
				.sort({ savedAt: -1 }),
			SavedJob.countDocuments({ student: user._id }),
		]);

		return Response.json({
			savedJobs,
			pagination: {
				page,
				limit,
				total,
				pages: Math.ceil(total / limit),
			},
		});
	} catch (error) {
		if (error instanceof Response) return error;
		console.error("Error fetching saved jobs:", error);
		return Response.json({ error: "Internal server error" }, { status: 500 });
	}
}

export async function POST(req) {
	try {
		await connectDB();
		const user = await requireAuth(req);
		requireRole(user, "graduate");

		const body = await req.json();
		const { jobId } = body;

		if (!jobId) {
			return Response.json({ error: "Job ID is required" }, { status: 400 });
		}

		// Check if already saved
		const existing = await SavedJob.findOne({
			job: jobId,
			student: user._id,
		});

		if (existing) {
			return Response.json({ error: "Job already saved" }, { status: 400 });
		}

		const savedJob = new SavedJob({
			job: jobId,
			student: user._id,
		});

		await savedJob.save();

		return Response.json({ savedJob }, { status: 201 });
	} catch (error) {
		if (error instanceof Response) return error;
		console.error("Error saving job:", error);
		return Response.json({ error: "Internal server error" }, { status: 500 });
	}
}

export async function DELETE(req) {
	try {
		await connectDB();
		const user = await requireAuth(req);
		requireRole(user, "graduate");

		const { searchParams } = new URL(req.url);
		const jobId = searchParams.get("jobId");

		if (!jobId) {
			return Response.json({ error: "Job ID is required" }, { status: 400 });
		}

		const savedJob = await SavedJob.findOneAndDelete({
			job: jobId,
			student: user._id,
		});

		if (!savedJob) {
			return Response.json({ error: "Saved job not found" }, { status: 404 });
		}

		return Response.json({ message: "Job unsaved successfully" });
	} catch (error) {
		if (error instanceof Response) return error;
		console.error("Error unsaving job:", error);
		return Response.json({ error: "Internal server error" }, { status: 500 });
	}
}
