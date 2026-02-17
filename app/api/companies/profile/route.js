import { requireAuth, requireRole } from "@/lib/auth-middleware";
import { CompanyProfile, User } from "@/models";
import connectDB from "@/lib/db";

export async function GET(req) {
	try {
		await connectDB();
		const user = await requireAuth(req);
		requireRole(user, "employer");

		const profile = await CompanyProfile.findOne({ user: user._id }).populate("user", "name email");

		if (!profile) {
			return Response.json({ profile: null });
		}

		return Response.json({ profile });
	} catch (error) {
		if (error instanceof Response) return error;
		console.error("Error fetching company profile:", error);
		return Response.json({ error: "Internal server error" }, { status: 500 });
	}
}

export async function PUT(req) {
	try {
		await connectDB();
		const user = await requireAuth(req);
		requireRole(user, "employer");

		const body = await req.json();

		const profile = await CompanyProfile.findOneAndUpdate({ user: user._id }, body, {
			new: true,
			upsert: true,
			runValidators: true,
		}).populate("user", "name email");

		return Response.json({ profile });
	} catch (error) {
		if (error instanceof Response) return error;
		console.error("Error updating company profile:", error);
		return Response.json({ error: "Internal server error" }, { status: 500 });
	}
}
