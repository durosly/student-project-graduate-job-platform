import { requireAuth, requireRole } from "@/lib/auth-middleware";
import { Application, Job, StudentProfile } from "@/models";
import connectDB from "@/lib/db";

export async function GET(req, { params }) {
	try {
		await connectDB();
		const user = await requireAuth(req);
		requireRole(user, "employer");

		const application = await Application.findById(params.id)
			.populate("student", "name email")
			.populate("job", "title location");

		if (!application) {
			return Response.json({ error: "Application not found" }, { status: 404 });
		}

		// Verify the job belongs to this company
		const job = await Job.findById(application.job._id);
		if (job.postedBy.toString() !== user._id.toString()) {
			return Response.json({ error: "Unauthorized" }, { status: 403 });
		}

		// Get student profile
		const studentProfile = await StudentProfile.findOne({ user: application.student._id });

		return Response.json({
			application,
			studentProfile,
		});
	} catch (error) {
		if (error instanceof Response) return error;
		console.error("Error fetching candidate:", error);
		return Response.json({ error: "Internal server error" }, { status: 500 });
	}
}

export async function PUT(req, { params }) {
	try {
		await connectDB();
		const user = await requireAuth(req);
		requireRole(user, "employer");

		const body = await req.json();
		const { status } = body;

		const application = await Application.findById(params.id).populate("job");

		if (!application) {
			return Response.json({ error: "Application not found" }, { status: 404 });
		}

		// Verify the job belongs to this company
		if (application.job.postedBy.toString() !== user._id.toString()) {
			return Response.json({ error: "Unauthorized" }, { status: 403 });
		}

		application.status = status;
		await application.save();

		return Response.json({ application });
	} catch (error) {
		if (error instanceof Response) return error;
		console.error("Error updating application:", error);
		return Response.json({ error: "Internal server error" }, { status: 500 });
	}
}
