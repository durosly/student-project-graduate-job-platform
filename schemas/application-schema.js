import { z } from "zod";

export const applicationSchema = z.object({
	jobId: z.string().min(1, "Job ID is required"),
	coverLetter: z.string().max(2000, "Cover letter must not exceed 2000 characters").optional().nullable(),
	resume: z.string().url("Please enter a valid resume URL").optional().nullable().or(z.literal("")),
});
