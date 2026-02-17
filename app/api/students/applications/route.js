import { requireAuth, requireRole } from "@/lib/auth-middleware";
import { Application } from "@/models";
import connectDB from "@/lib/db";

export async function GET(req) {
	try {
		await connectDB();
		const user = await requireAuth(req);
		requireRole(user, "graduate");

		const { searchParams } = new URL(req.url);
		const status = searchParams.get("status");
		const page = parseInt(searchParams.get("page") || "1");
		const limit = parseInt(searchParams.get("limit") || "10");
		const skip = (page - 1) * limit;

		const query = { student: user._id };
		if (status) {
			query.status = status;
		}

		const [applications, total] = await Promise.all([
			Application.find(query)
				.populate("job", "title location type company")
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
		console.error("Error fetching applications:", error);
		return Response.json({ error: "Internal server error" }, { status: 500 });
	}
}

export async function POST(req) {
	try {
		await connectDB();
		const user = await requireAuth(req);
		requireRole(user, "graduate");

		const body = await req.json();
		const { jobId, coverLetter, resume } = body;

		if (!jobId) {
			return Response.json({ error: "Job ID is required" }, { status: 400 });
		}

		// Check if already applied
		const existingApplication = await Application.findOne({
			job: jobId,
			student: user._id,
		});

		if (existingApplication) {
			return Response.json({ error: "You have already applied for this job" }, { status: 400 });
		}

		const application = new Application({
			job: jobId,
			student: user._id,
			coverLetter: coverLetter || null,
			resume: resume || null,
			status: "pending",
		});

		await application.save();

		return Response.json({ application }, { status: 201 });
	} catch (error) {
		if (error instanceof Response) return error;
		console.error("Error creating application:", error);
		return Response.json({ error: "Internal server error" }, { status: 500 });
	}
}
