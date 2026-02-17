import { requireAuth, requireRole } from "@/lib/auth-middleware";
import { Application } from "@/models";
import connectDB from "@/lib/db";

export async function GET(req, { params }) {
	try {
		await connectDB();
		const user = await requireAuth(req);
		requireRole(user, "graduate");

		const application = await Application.findOne({
			_id: params.id,
			student: user._id,
		}).populate("job", "title location type company description requiredSkills");

		if (!application) {
			return Response.json({ error: "Application not found" }, { status: 404 });
		}

		return Response.json({ application });
	} catch (error) {
		if (error instanceof Response) return error;
		console.error("Error fetching application:", error);
		return Response.json({ error: "Internal server error" }, { status: 500 });
	}
}

export async function DELETE(req, { params }) {
	try {
		await connectDB();
		const user = await requireAuth(req);
		requireRole(user, "graduate");

		const application = await Application.findOneAndDelete({
			_id: params.id,
			student: user._id,
		});

		if (!application) {
			return Response.json({ error: "Application not found" }, { status: 404 });
		}

		return Response.json({ message: "Application withdrawn successfully" });
	} catch (error) {
		if (error instanceof Response) return error;
		console.error("Error deleting application:", error);
		return Response.json({ error: "Internal server error" }, { status: 500 });
	}
}
