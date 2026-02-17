import { requireAuth, requireRole } from "@/lib/auth-middleware";
import { Job } from "@/models";
import connectDB from "@/lib/db";

export async function GET(req, { params }) {
	try {
		await connectDB();
		const user = await requireAuth(req);
		requireRole(user, "employer");

		const job = await Job.findOne({ _id: params.id, postedBy: user._id });

		if (!job) {
			return Response.json({ error: "Job not found" }, { status: 404 });
		}

		return Response.json({ job });
	} catch (error) {
		if (error instanceof Response) return error;
		console.error("Error fetching job:", error);
		return Response.json({ error: "Internal server error" }, { status: 500 });
	}
}

export async function PUT(req, { params }) {
	try {
		await connectDB();
		const user = await requireAuth(req);
		requireRole(user, "employer");

		const body = await req.json();

		const job = await Job.findOneAndUpdate({ _id: params.id, postedBy: user._id }, body, {
			new: true,
			runValidators: true,
		});

		if (!job) {
			return Response.json({ error: "Job not found" }, { status: 404 });
		}

		return Response.json({ job });
	} catch (error) {
		if (error instanceof Response) return error;
		console.error("Error updating job:", error);
		return Response.json({ error: "Internal server error" }, { status: 500 });
	}
}

export async function DELETE(req, { params }) {
	try {
		await connectDB();
		const user = await requireAuth(req);
		requireRole(user, "employer");

		const job = await Job.findOneAndDelete({ _id: params.id, postedBy: user._id });

		if (!job) {
			return Response.json({ error: "Job not found" }, { status: 404 });
		}

		return Response.json({ message: "Job deleted successfully" });
	} catch (error) {
		if (error instanceof Response) return error;
		console.error("Error deleting job:", error);
		return Response.json({ error: "Internal server error" }, { status: 500 });
	}
}
