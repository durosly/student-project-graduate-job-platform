import { Job } from "@/models";
import connectDB from "@/lib/db";

export async function GET(req, { params }) {
	try {
		await connectDB();

		const job = await Job.findById(params.id).populate("company", "name email").populate("postedBy", "name email");

		if (!job) {
			return Response.json({ error: "Job not found" }, { status: 404 });
		}

		return Response.json({ job });
	} catch (error) {
		console.error("Error fetching job:", error);
		return Response.json({ error: "Internal server error" }, { status: 500 });
	}
}
