import { requireAuth, requireRole } from "@/lib/auth-middleware";
import { User, Job, Application } from "@/models";
import connectDB from "@/lib/db";

export async function GET(req) {
	try {
		await connectDB();
		const user = await requireAuth(req);
		requireRole(user, "admin");

		const { searchParams } = new URL(req.url);
		const type = searchParams.get("type") || "employment";

		if (type === "employment") {
			const applications = await Application.find({ status: "hired" })
				.populate("student", "name email")
				.populate("job", "title company")
				.sort({ appliedAt: -1 })
				.limit(100);

			return Response.json({ type: "employment", data: applications });
		}

		if (type === "users") {
			const users = await User.find().sort({ createdAt: -1 }).limit(100);
			return Response.json({ type: "users", data: users });
		}

		if (type === "jobs") {
			const jobs = await Job.find().populate("company", "name email").sort({ createdAt: -1 }).limit(100);
			return Response.json({ type: "jobs", data: jobs });
		}

		return Response.json({ error: "Invalid report type" }, { status: 400 });
	} catch (error) {
		if (error instanceof Response) return error;
		console.error("Error generating report:", error);
		return Response.json({ error: "Internal server error" }, { status: 500 });
	}
}
