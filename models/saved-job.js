import mongoose from "mongoose";

const savedJobSchema = new mongoose.Schema(
	{
		student: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "User",
			required: true,
		},
		job: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "Job",
			required: true,
		},
		savedAt: {
			type: Date,
			default: () => new Date(),
		},
	},
	{ collection: "saved_job" }
);

// Prevent duplicate saved jobs
savedJobSchema.index({ student: 1, job: 1 }, { unique: true });

export const SavedJob = mongoose.models?.SavedJob || mongoose.model("SavedJob", savedJobSchema);
