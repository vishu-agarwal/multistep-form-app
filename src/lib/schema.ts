import { z } from "zod";

/** Step 1 – Personal info */
export const personalSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(1, "Name is required"),
  email: z
    .string()
    .min(1, "Email is required")
    .pipe(z.email({ message: "Invalid email format" }))
    .transform((email) => email.toLowerCase()),
});

/** Step 2 – Grievance details */
export const grievanceSchema = z.object({
  subject: z
    .string()
    .trim()
    .min(1, "Subject is required"),
  category: z
    .enum(["Care Request", "Concern", "Feedback"], {
    message: "Please select a category",
  }),
  description: z
    .string()
    .trim()
    .min(10, "Description must be at least 10 characters"),
});

/** Full form – merged for submit payload */
export const formSchema = personalSchema.extend(grievanceSchema.shape);

export type Step1Data = z.infer<typeof personalSchema>;
export type Step2Data = z.infer<typeof grievanceSchema>;
export type FormData = z.infer<typeof formSchema>;