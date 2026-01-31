'use server';

import { formSchema } from "@/src/lib/schema";

export type SubmitFormResult =
  | { success: true }
  | { success: false; error: string };

export async function submitForm(data: unknown): Promise<SubmitFormResult> {
  const parsed = formSchema.safeParse(data);
  if (!parsed.success) {
    return {
      success: false,
      error: "Invalid form data. Please check all fields and try again.",
    };
  }

  const payload = parsed.data;

  console.log("Submitted form data:", payload);

  return { success: true };
}