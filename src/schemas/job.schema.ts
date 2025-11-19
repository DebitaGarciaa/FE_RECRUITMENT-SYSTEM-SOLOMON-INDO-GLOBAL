
import * as z from 'zod';
export const JobVacancySchema = z.object({
  position: z.string().min(3, "Position is required."),
  category: z.string().min(1, "Job category is required "),
  employmentType: z.string().min(1, "Employment type is required."),
  quota: z.string().min(1, "Quota must be a number greater than 0."),
  description: z.string().min(10, "Job description is too short (min 10 chars)."),
  requirements: z.string().min(30, "Job requirements are too short (min 30 chars)."),
});

export type NewJobFormValues = z.infer<typeof JobVacancySchema>;