import type { ZodError } from "zod";

/**
 * Converts Zod validation error issues into a flat field → message map
 * for use in form state (e.g. setErrors).
 */
export function zodIssuesToFieldErrors(error: ZodError): Record<string, string> {
  const fieldErrors: Record<string, string> = {};
  error.issues.forEach((issue) => {
    const field = String(issue.path[0]);
    fieldErrors[field] = issue.message;
  });
  return fieldErrors;
}
