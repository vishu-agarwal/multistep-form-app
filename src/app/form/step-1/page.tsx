"use client";

import { personalSchema, Step1Data } from "@/src/lib/schema";
import { getDraft, saveDraft } from "@/src/lib/storage";
import { zodIssuesToFieldErrors } from "@/src/lib/validation";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";


const Step1Page = () => {
  const router = useRouter();
  const [data, setData] = useState<Step1Data>({
    fullName: "",
    email: "",
  });
  const [errors, setErrors] = useState<{ fullName?: string; email?: string }>({});

    const handleNextStep = () => {
      const result = personalSchema.safeParse(data);

      if (!result.success) {
        setErrors(zodIssuesToFieldErrors(result.error) as { fullName?: string; email?: string });
        return;
      }

      // clear old errors
      setErrors({});

      // merge with existing draft (important)
      const existingDraft = getDraft();
      saveDraft({
        ...existingDraft,
        ...data,
      });

      router.push("/form/step-2");
    };
  
    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = event.target
        setData(prev=>({...prev, [name]: value}))
    }

    useEffect(() => {
      const draft = getDraft();
      if (draft) {
        setData({
          fullName: draft.fullName ?? "",
          email: draft.email ?? "",
        });
      }
    }, []);

  return (
    <div className="min-h-screen bg-slate-50 px-4 pt-20 pb-10 dark:bg-slate-950 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-lg shadow-slate-200/50 dark:border-slate-700/80 dark:bg-slate-900/80 dark:shadow-slate-900/50 sm:p-8">
          <div className="mb-8">
            <span className="inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-slate-600 dark:bg-slate-700 dark:text-slate-300">
              Step 1 of 2
            </span>
            <h1 className="mt-4 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-3xl">
              Personal details
            </h1>
          </div>

          <div className="space-y-6">
            <div>
              <label
                htmlFor="fullName"
                className="block text-sm font-medium text-slate-700 dark:text-slate-300"
              >
                Name
              </label>
              <input
                name="fullName"
                id="fullName"
                type="text"
                value={data.fullName}
                onChange={handleChange}
                placeholder="e.g. Jane Doe"
                className="input-base"
                aria-invalid={!!errors.fullName}
                aria-describedby={errors.fullName ? "name-error" : undefined}
              />
              {errors.fullName && (
                <p
                  id="name-error"
                  className="mt-1.5 text-sm text-red-600 dark:text-red-400"
                  role="alert"
                >
                  {errors.fullName}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-slate-700 dark:text-slate-300"
              >
                Email
              </label>
              <input
                name="email"
                id="email"
                type="email"
                value={data.email}
                onChange={handleChange}
                autoComplete="email"
                placeholder="e.g. jane.doe@example.com"
                className="input-base"
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? "email-error" : undefined}
              />
              {errors.email && (
                <p
                  id="email-error"
                  className="mt-1.5 text-sm text-red-600 dark:text-red-400"
                  role="alert"
                >
                  {errors.email}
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

export default Step1Page;
