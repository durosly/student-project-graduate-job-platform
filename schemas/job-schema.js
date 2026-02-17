import { z } from "zod";

export const jobSchema = z.object({
	title: z.string().min(1, "Title is required").min(3, "Title must be at least 3 characters").max(100, "Title must not exceed 100 characters"),
	description: z.string().min(1, "Description is required").min(50, "Description must be at least 50 characters"),
	location: z.string().min(1, "Location is required").min(2, "Location must be at least 2 characters"),
	type: z.enum(["full-time", "part-time", "contract", "internship"], {
		errorMap: () => ({ message: "Please select a valid job type" }),
	}),
	salaryMin: z.number().min(0, "Minimum salary must be positive").optional().nullable(),
	salaryMax: z.number().min(0, "Maximum salary must be positive").optional().nullable(),
	requiredSkills: z.array(z.string().min(1)).min(1, "At least one skill is required").max(20, "Maximum 20 skills allowed"),
	status: z.enum(["active", "closed"]).optional(),
}).refine(
	(data) => {
		if (data.salaryMin !== null && data.salaryMax !== null) {
			return data.salaryMax >= data.salaryMin;
		}
		return true;
	},
	{
		message: "Maximum salary must be greater than or equal to minimum salary",
		path: ["salaryMax"],
	}
);
