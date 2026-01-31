import type { FormData } from "@/src/lib/schema";

const STORAGE_KEY = "multistep-form-draft";

export function saveDraft(data: Partial<FormData>): void {
  if (typeof window === "undefined") return;
  const payload: Partial<FormData> = data;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
}

export function getDraft(): Partial<FormData> | null {
  if (typeof window === "undefined") return null;
    const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<FormData>;
    if (parsed && typeof parsed === "object") {
      return parsed;
    }
  } catch (error) {
      console.error("Error parsing draft data", error);
      return null;
  }
  return null;
}

export function clearDraft() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(STORAGE_KEY);
}
