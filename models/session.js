import mongoose from "mongoose";

const sessionSchema = new mongoose.Schema(
	{
		expiresAt: {
			type: Date,
			required: true,
		},
		token: {
			type: String,
			required: true,
			unique: true,
		},
		createdAt: {
			type: Date,
			default: () => new Date(),
		},
		updatedAt: {
			type: Date,
			default: () => new Date(),
		},
		userId: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "User",
			required: true,
		},
		userAgent: {
			type: String,
			default: null,
		},
		ipAddress: {
			type: String,
			default: null,
		},
	},
	{ collection: "session" }
);

export const Session = mongoose.models?.Session || mongoose.model("Session", sessionSchema);
