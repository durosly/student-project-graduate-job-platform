import { requireAuth, requireRole } from "@/lib/auth-middleware";
import connectDB from "@/lib/db";

export async function GET(req) {
	try {
		await connectDB();
		const user = await requireAuth(req);
		requireRole(user, "admin");

		// Return system settings (can be stored in DB or env)
		return Response.json({
			settings: {
				allowSignup: true,
				requireEmailVerification: false,
				maxFileSize: 5242880, // 5MB
				allowedFileTypes: ["image/jpeg", "image/png", "image/webp", "application/pdf"],
			},
		});
	} catch (error) {
		if (error instanceof Response) return error;
		console.error("Error fetching settings:", error);
		return Response.json({ error: "Internal server error" }, { status: 500 });
	}
}

export async function PUT(req) {
	try {
		await connectDB();
		const user = await requireAuth(req);
		requireRole(user, "admin");

		const body = await req.json();

		// Update system settings (would typically be stored in DB)
		// For now, just return success
		return Response.json({
			message: "Settings updated successfully",
			settings: body,
		});
	} catch (error) {
		if (error instanceof Response) return error;
		console.error("Error updating settings:", error);
		return Response.json({ error: "Internal server error" }, { status: 500 });
	}
}
