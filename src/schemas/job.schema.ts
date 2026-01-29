import * as z from 'zod';
export const JobVacancySchema = z.object({
  category: z.string().min(1, "Job category is required."),
  position: z.string().min(3, "Position name is required (min 3 chars)."),
  employmentType: z.string().min(1, "Employment type is required."),
  
  quota: z.string()
    .min(1, "Quota is required.")
    .refine((val) => !isNaN(Number(val)) && Number(val) > 0, {
      message: "Quota must be a number greater than 0.",
    }),

  description: z.string().min(10, "Description is too short (min 10 chars)."),
  requirements: z.string().min(10, "Requirements are too short (min 10 chars)."),
});

export type NewJobFormValues = z.infer<typeof JobVacancySchema>;