import mongoose from "mongoose";

const accountSchema = new mongoose.Schema(
	{
		userId: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "User",
			required: true,
		},
		accountId: {
			type: String,
			required: true,
		},
		providerId: {
			type: String,
			required: true,
		},
		providerUserId: {
			type: String,
			required: true,
		},
		accessToken: {
			type: String,
			default: null,
		},
		refreshToken: {
			type: String,
			default: null,
		},
		idToken: {
			type: String,
			default: null,
		},
		expiresAt: {
			type: Date,
			default: null,
		},
		scope: {
			type: String,
			default: null,
		},
		password: {
			type: String,
			default: null,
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
	{ collection: "account" }
);

accountSchema.index({ userId: 1, providerId: 1 });

export const Account = mongoose.models?.Account || mongoose.model("Account", accountSchema);
