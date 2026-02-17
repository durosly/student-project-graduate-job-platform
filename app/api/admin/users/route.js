import { requireAuth, requireRole } from "@/lib/auth-middleware";
import { User } from "@/models";
import connectDB from "@/lib/db";

export async function GET(req) {
	try {
		await connectDB();
		const user = await requireAuth(req);
		requireRole(user, "admin");

		const { searchParams } = new URL(req.url);
		const role = searchParams.get("role");
		const page = parseInt(searchParams.get("page") || "1");
		const limit = parseInt(searchParams.get("limit") || "10");
		const skip = (page - 1) * limit;

		const query = {};
		if (role) {
			query.role = role;
		}

		const [users, total] = await Promise.all([
			User.find(query).skip(skip).limit(limit).sort({ createdAt: -1 }),
			User.countDocuments(query),
		]);

		return Response.json({
			users,
			pagination: {
				page,
				limit,
				total,
				pages: Math.ceil(total / limit),
			},
		});
	} catch (error) {
		if (error instanceof Response) return error;
		console.error("Error fetching users:", error);
		return Response.json({ error: "Internal server error" }, { status: 500 });
	}
}

export async function PUT(req) {
	try {
		await connectDB();
		const user = await requireAuth(req);
		requireRole(user, "admin");

		const body = await req.json();
		const { userId, ...updateData } = body;

		if (!userId) {
			return Response.json({ error: "User ID is required" }, { status: 400 });
		}

		const updatedUser = await User.findByIdAndUpdate(userId, updateData, { new: true, runValidators: true });

		if (!updatedUser) {
			return Response.json({ error: "User not found" }, { status: 404 });
		}

		return Response.json({ user: updatedUser });
	} catch (error) {
		if (error instanceof Response) return error;
		console.error("Error updating user:", error);
		return Response.json({ error: "Internal server error" }, { status: 500 });
	}
}

export async function DELETE(req) {
	try {
		await connectDB();
		const user = await requireAuth(req);
		requireRole(user, "admin");

		const { searchParams } = new URL(req.url);
		const userId = searchParams.get("userId");

		if (!userId) {
			return Response.json({ error: "User ID is required" }, { status: 400 });
		}

		if (userId === user._id.toString()) {
			return Response.json({ error: "Cannot delete your own account" }, { status: 400 });
		}

		const deletedUser = await User.findByIdAndDelete(userId);

		if (!deletedUser) {
			return Response.json({ error: "User not found" }, { status: 404 });
		}

		return Response.json({ message: "User deleted successfully" });
	} catch (error) {
		if (error instanceof Response) return error;
		console.error("Error deleting user:", error);
		return Response.json({ error: "Internal server error" }, { status: 500 });
	}
}
