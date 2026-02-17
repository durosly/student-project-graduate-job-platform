import mongoose from "mongoose";

const applicationSchema = new mongoose.Schema(
	{
		job: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "Job",
			required: true,
		},
		student: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "User",
			required: true,
		},
		status: {
			type: String,
			enum: ["pending", "shortlisted", "rejected", "hired"],
			default: "pending",
		},
		coverLetter: {
			type: String,
			default: null,
		},
		resume: {
			type: String,
			default: null,
		},
		appliedAt: {
			type: Date,
			default: () => new Date(),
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
	{ collection: "application" }
);

applicationSchema.pre("findOneAndUpdate", function (next) {
	this.set({ updatedAt: new Date() });
	next();
});

applicationSchema.pre("save", function (next) {
	this.updatedAt = new Date();
	next();
});

// Prevent duplicate applications
applicationSchema.index({ job: 1, student: 1 }, { unique: true });

export const Application = mongoose.models?.Application || mongoose.model("Application", applicationSchema);
