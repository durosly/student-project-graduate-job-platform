import mongoose from "mongoose";

const studentProfileSchema = new mongoose.Schema(
	{
		user: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "User",
			required: true,
			unique: true,
		},
		firstName: {
			type: String,
			required: true,
			trim: true,
		},
		lastName: {
			type: String,
			required: true,
			trim: true,
		},
		degree: {
			type: String,
			default: null,
			trim: true,
		},
		graduationYear: {
			type: Number,
			default: null,
		},
		skills: {
			type: [String],
			default: [],
		},
		resume: {
			type: String,
			default: null,
		},
		profileImage: {
			type: String,
			default: null,
		},
		bio: {
			type: String,
			default: null,
		},
		location: {
			type: String,
			default: null,
			trim: true,
		},
		phone: {
			type: String,
			default: null,
			trim: true,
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
	{ collection: "student_profile" }
);

studentProfileSchema.pre("findOneAndUpdate", function (next) {
	this.set({ updatedAt: new Date() });
	next();
});

studentProfileSchema.pre("save", function (next) {
	this.updatedAt = new Date();
	next();
});

export const StudentProfile = mongoose.models?.StudentProfile || mongoose.model("StudentProfile", studentProfileSchema);
