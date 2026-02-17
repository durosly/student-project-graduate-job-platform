import mongoose from "mongoose";

const jobSchema = new mongoose.Schema(
	{
		title: {
			type: String,
			required: true,
			trim: true,
		},
		description: {
			type: String,
			required: true,
		},
		company: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "User",
			required: true,
		},
		postedBy: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "User",
			required: true,
		},
		location: {
			type: String,
			required: true,
			trim: true,
		},
		type: {
			type: String,
			enum: ["full-time", "part-time", "contract", "internship"],
			required: true,
		},
		salaryMin: {
			type: Number,
			default: null,
		},
		salaryMax: {
			type: Number,
			default: null,
		},
		requiredSkills: {
			type: [String],
			default: [],
		},
		status: {
			type: String,
			enum: ["active", "closed"],
			default: "active",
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
	{ collection: "job" }
);

jobSchema.pre("findOneAndUpdate", function (next) {
	this.set({ updatedAt: new Date() });
	next();
});

jobSchema.pre("save", function (next) {
	this.updatedAt = new Date();
	next();
});

export const Job = mongoose.models?.Job || mongoose.model("Job", jobSchema);
