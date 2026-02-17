import { z } from "zod";

// Company Profile Schema
export const companyProfileSchema = z.object({
	companyName: z.string().min(1, "Company name is required").min(2, "Company name must be at least 2 characters").max(100, "Company name must not exceed 100 characters"),
	industry: z.string().min(1, "Industry is required").max(100, "Industry must not exceed 100 characters").optional().nullable(),
	website: z
		.string()
		.url("Please enter a valid website URL")
		.optional()
		.nullable()
		.or(z.literal("")),
	description: z.string().max(2000, "Description must not exceed 2000 characters").optional().nullable(),
	logo: z.string().url("Please enter a valid logo URL").optional().nullable().or(z.literal("")),
	location: z.string().max(100, "Location must not exceed 100 characters").optional().nullable(),
	size: z.enum(["1-10", "11-50", "51-200", "201-500", "501-1000", "1000+"]).optional().nullable(),
});

// Student Profile Schema
export const studentProfileSchema = z.object({
	firstName: z.string().min(1, "First name is required").min(2, "First name must be at least 2 characters").max(50, "First name must not exceed 50 characters"),
	lastName: z.string().min(1, "Last name is required").min(2, "Last name must be at least 2 characters").max(50, "Last name must not exceed 50 characters"),
	degree: z.string().max(100, "Degree must not exceed 100 characters").optional().nullable(),
	graduationYear: z
		.number()
		.int("Graduation year must be a whole number")
		.min(1900, "Graduation year must be after 1900")
		.max(new Date().getFullYear() + 10, "Graduation year cannot be too far in the future")
		.optional()
		.nullable(),
	skills: z.array(z.string().min(1)).max(50, "Maximum 50 skills allowed").optional(),
	resume: z.string().url("Please enter a valid resume URL").optional().nullable().or(z.literal("")),
	profileImage: z.string().url("Please enter a valid image URL").optional().nullable().or(z.literal("")),
	bio: z.string().max(1000, "Bio must not exceed 1000 characters").optional().nullable(),
	location: z.string().max(100, "Location must not exceed 100 characters").optional().nullable(),
	phone: z
		.string()
		.regex(/^[+]?[(]?[0-9]{1,4}[)]?[-\s.]?[(]?[0-9]{1,4}[)]?[-\s.]?[0-9]{1,9}$/, "Please enter a valid phone number")
		.optional()
		.nullable()
		.or(z.literal("")),
});
