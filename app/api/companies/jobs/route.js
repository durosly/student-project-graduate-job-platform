import { requireAuth, requireRole } from "@/lib/auth-middleware";
import { Job } from "@/models";
import connectDB from "@/lib/db";

export async function GET(req) {
	try {
		await connectDB();
		const user = await requireAuth(req);
		requireRole(user, "employer");

		const { searchParams } = new URL(req.url);
		const status = searchParams.get("status");
		const page = parseInt(searchParams.get("page") || "1");
		const limit = parseInt(searchParams.get("limit") || "10");
		const skip = (page - 1) * limit;

		const query = { postedBy: user._id };
		if (status) {
			query.status = status;
		}

		const [jobs, total] = await Promise.all([
			Job.find(query).skip(skip).limit(limit).sort({ createdAt: -1 }),
			Job.countDocuments(query),
		]);

		return Response.json({
			jobs,
			pagination: {
				page,
				limit,
				total,
				pages: Math.ceil(total / limit),
			},
		});
	} catch (error) {
		if (error instanceof Response) return error;
		console.error("Error fetching company jobs:", error);
		return Response.json({ error: "Internal server error" }, { status: 500 });
	}
}

export async function POST(req) {
	try {
		await connectDB();
		const user = await requireAuth(req);
		requireRole(user, "employer");

		const body = await req.json();
		const { title, description, location, type, salaryMin, salaryMax, requiredSkills } = body;

		const job = new Job({
			title,
			description,
			company: user._id,
			postedBy: user._id,
			location,
			type,
			salaryMin,
			salaryMax,
			requiredSkills: requiredSkills || [],
			status: "active",
		});

		await job.save();

		return Response.json({ job }, { status: 201 });
	} catch (error) {
		if (error instanceof Response) return error;
		console.error("Error creating job:", error);
		return Response.json({ error: "Internal server error" }, { status: 500 });
	}
}
