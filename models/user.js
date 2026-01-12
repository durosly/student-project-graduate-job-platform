import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
	{
		name: {
			type: String,
			default: null,
		},
		email: {
			type: String,
			required: true,
			unique: true,
			lowercase: true,
			trim: true,
		},
		emailVerified: {
			type: Boolean,
			default: false,
		},
		image: {
			type: String,
			default: null,
		},
		role: {
			type: String,
			enum: ["graduate", "employer", "admin"],
			default: "graduate",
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
	{ collection: "user" }
);

userSchema.pre("findByIdAndUpdate", function (next) {
	this.set({ updatedAt: new Date() });
	next();
});

export const User = mongoose.models?.User || mongoose.model("User", userSchema);
