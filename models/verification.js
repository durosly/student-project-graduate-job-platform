import mongoose from "mongoose";

const verificationSchema = new mongoose.Schema(
	{
		identifier: {
			type: String,
			required: true,
		},
		value: {
			type: String,
			required: true,
		},
		expiresAt: {
			type: Date,
			required: true,
		},
		createdAt: {
			type: Date,
			default: () => new Date(),
		},
		updatedAt: {
			type: Date,
			default: () => new Date(),
		},
	},
	{ collection: "verification" }
);

verificationSchema.index({ identifier: 1, value: 1 });

export const Verification = mongoose.models?.Verification || mongoose.model("Verification", verificationSchema);
