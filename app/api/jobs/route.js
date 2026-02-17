import { Job } from "@/models";
import connectDB from "@/lib/db";

export async function GET(req) {
	try {
		await connectDB();

		const { searchParams } = new URL(req.url);
		const search = searchParams.get("search");
		const location = searchParams.get("location");
		const type = searchParams.get("type");
		const skills = searchParams.get("skills")?.split(",").filter(Boolean);
		const page = parseInt(searchParams.get("page") || "1");
		const limit = parseInt(searchParams.get("limit") || "10");
		const skip = (page - 1) * limit;

		const query = { status: "active" };

		if (search) {
			query.$or = [
				{ title: { $regex: search, $options: "i" } },
				{ description: { $regex: search, $options: "i" } },
			];
		}

		if (location) {
			query.location = { $regex: location, $options: "i" };
		}

		if (type) {
			query.type = type;
		}

		if (skills && skills.length > 0) {
			query.requiredSkills = { $in: skills.map((s) => new RegExp(s, "i")) };
		}

		const [jobs, total] = await Promise.all([
			Job.find(query)
				.populate("company", "name email")
				.skip(skip)
				.limit(limit)
				.sort({ createdAt: -1 }),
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
		console.error("Error fetching jobs:", error);
		return Response.json({ error: "Internal server error" }, { status: 500 });
	}
}
