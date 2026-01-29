import * as z from "zod";


const MAX_FILE_SIZE = 5 * 1024 * 1024; 
const ACCEPTED_FILE_TYPES = ["application/pdf"];

export const experienceItemSchema = z.object({
  position: z.string().min(1, "Position is required"),
  company: z.string().min(1, "Company name is required"),
  years: z.string().min(1, "Years/Duration is required"),
});

export const applySchema = z.object({
  experienceLevel: z.string().min(1, "Please select an experience level"),
  
  experiences: z.array(experienceItemSchema).optional(),

  
  expectedSalary: z.string()
    .min(1, "Expected salary is required")
    .refine((val) => !isNaN(Number(val)), "Must be a valid number"),

  workedInFMCG: z.string().optional(),


  cvFile: z
    .any() 
    .refine((files) => files?.length > 0, "CV file is required")
    .refine((files) => files?.[0]?.size <= MAX_FILE_SIZE, "Max file size is 5MB")
    .refine(
      (files) => ACCEPTED_FILE_TYPES.includes(files?.[0]?.type),
      "Only .pdf format is accepted"
    ),

  coverLetterFile: z
    .any()
    .optional()
    .refine(
      (files) => !files || files.length === 0 || files[0].size <= MAX_FILE_SIZE,
      "Max file size is 5MB"
    )
    .refine(
      (files) => !files || files.length === 0 || ACCEPTED_FILE_TYPES.includes(files[0].type),
      "Only .pdf format is accepted"
    ),

  portfolioFile: z
    .any()
    .optional()
    .refine(
      (files) => !files || files.length === 0 || files[0].size <= MAX_FILE_SIZE,
      "Max file size is 5MB"
    )
    .refine(
      (files) => !files || files.length === 0 || ACCEPTED_FILE_TYPES.includes(files[0].type),
      "Only .pdf format is accepted"
    ),
});

export type TApplySchema = z.infer<typeof applySchema>;