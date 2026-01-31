"use client";

import { grievanceSchema, Step2Data } from "@/src/lib/schema";
import { getDraft, saveDraft } from "@/src/lib/storage";
import { zodIssuesToFieldErrors } from "@/src/lib/validation";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const Step2Page = () => {
  const router = useRouter();
  const [data, setData] = useState<Step2Data>({
    subject: "",
    category: "Care Request",
    description: "",
  });
  const [errors, setErrors] = useState<{
    subject?: string;
    category?: string;
    description?: string;
  }>({});

const handleNextStep = () => {
  const result = grievanceSchema.safeParse(data);

  if (!result.success) {
    setErrors(
      zodIssuesToFieldErrors(result.error) as {
        subject?: string;
        category?: string;
        description?: string;
      }
    );
    return;
  }

  // clear old errors
  setErrors({});

  // merge with existing draft from step-1
  const existingDraft = getDraft();

  saveDraft({
    ...existingDraft,
    ...data,
  });

  router.push("/form/review");
};

 const handleChange = (
   event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
 ) => {
   const { name, value } = event.target;
   setData((prev) => ({ ...prev, [name]: value }));
 };

  useEffect(() => {
    const draft = getDraft();
    if (draft) {
      setData({
        subject: draft.subject ?? "",
        category: draft.category ?? "Care Request",
        description: draft.description ?? ""
      });
    }
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 px-4 pt-20 pb-10 dark:bg-slate-950 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <div className="mb-6">
          <Link
            href="/form/step-1"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
          >
            ← Back
          </Link>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-lg shadow-slate-200/50 dark:border-slate-700/80 dark:bg-slate-900/80 dark:shadow-slate-900/50 sm:p-8">
          <div className="mb-8">
            <span className="inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-slate-600 dark:bg-slate-700 dark:text-slate-300">
              Step 2 of 2
            </span>
            <h1 className="mt-4 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-3xl">
              Grievance details
            </h1>
          </div>

          <div className="space-y-6">
            <div>
              <label
                htmlFor="subject"
                className="block text-sm font-medium text-slate-700 dark:text-slate-300"
              >
                Subject
              </label>
              <input
                name="subject"
                id="subject"
                type="text"
                value={data.subject}
                onChange={handleChange}
                placeholder="e.g. Delay in response to my request"
                className="input-base"
                aria-invalid={!!errors.subject}
                aria-describedby={errors.subject ? "subject-error" : undefined}
              />
              {errors.subject && (
                <p
                  id="subject-error"
                  className="mt-1.5 text-sm text-red-600 dark:text-red-400"
                  role="alert"
                >
                  {errors.subject}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="category"
                className="block text-sm font-medium text-slate-700 dark:text-slate-300"
              >
                Category
              </label>
              <select
                id="category"
                name="category"
                value={data.category}
                onChange={handleChange}
                className="input-base"
                aria-invalid={!!errors.category}
                aria-describedby={
                  errors.category ? "category-error" : undefined
                }
              >
                <option value="Care Request">Care Request</option>
                <option value="Concern">Concern</option>
                <option value="Feedback">Feedback</option>
              </select>
              {errors.category && (
                <p
                  id="category-error"
                  className="mt-1.5 text-sm text-red-600 dark:text-red-400"
                  role="alert"
                >
                  {errors.category}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="description"
                className="block text-sm font-medium text-slate-700 dark:text-slate-300"
              >
                Description
              </label>
              <textarea
                name="description"
                id="description"
                rows={2}
                value={data.description}
                onChange={handleChange}
                autoComplete="description"
                placeholder="e.g. I submitted a request on [date] and have not received any update."
                className="input-base min-h-0 resize-y max-h-[7.5rem]"
                aria-invalid={!!errors.description}
                aria-describedby={
                  errors.description ? "description-error" : undefined
                }
              />
              {errors.description && (
                <p
                  id="description-error"
                  className="mt-1.5 text-sm text-red-600 dark:text-red-400"
                  role="alert"
                >
                  {errors.description}
                </p>
              )}
            </div>

            <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
              To save your changes, click the button below. Otherwise you may lose your data.
            </p>
            <div className="flex gap-3 pt-3">
              <button
                onClick={handleNextStep}
                className="flex-1 cursor-pointer rounded-xl bg-slate-900 px-4 py-3.5 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:bg-slate-800 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-200 dark:focus:ring-slate-400 dark:focus:ring-offset-slate-900"
              >
                Next & Save
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Step2Page;
