import mongoose from "mongoose";

const companyProfileSchema = new mongoose.Schema(
	{
		user: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "User",
			required: true,
			unique: true,
		},
		companyName: {
			type: String,
			required: true,
			trim: true,
		},
		industry: {
			type: String,
			default: null,
			trim: true,
		},
		website: {
			type: String,
			default: null,
			trim: true,
		},
		description: {
			type: String,
			default: null,
		},
		logo: {
			type: String,
			default: null,
		},
		location: {
			type: String,
			default: null,
			trim: true,
		},
		size: {
			type: String,
			enum: ["1-10", "11-50", "51-200", "201-500", "501-1000", "1000+"],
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
	{ collection: "company_profile" }
);

companyProfileSchema.pre("findOneAndUpdate", function (next) {
	this.set({ updatedAt: new Date() });
	next();
});

companyProfileSchema.pre("save", function (next) {
	this.updatedAt = new Date();
	next();
});

export const CompanyProfile = mongoose.models?.CompanyProfile || mongoose.model("CompanyProfile", companyProfileSchema);
