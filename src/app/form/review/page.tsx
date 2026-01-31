"use client";

import { Alert } from "@/src/components/Alert";
import { Loader } from "@/src/components/Loader";
import { clearDraft, getDraft } from "@/src/lib/storage";
import { FormData, formSchema } from "@/src/lib/schema";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { submitForm } from "@/src/app/actions/submitForm";

const ReviewPage = () => {
  const router = useRouter();
  const [data, setData] = useState<Partial<FormData>>();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isFormComplete = useMemo(
    () => data && formSchema.safeParse(data).success,
    [data]
  );

  const handleSubmit = async () => {
    if (!data) return;
    const parsed = formSchema.safeParse(data);
    if (!parsed.success) {
      setError("Please fill all required details before submitting.");
      return;
    }
    setError(null);

    try {
      setIsSubmitting(true);

      const result = await submitForm(parsed.data);
      if (!result.success) {
        setError(
          "error" in result && result.error
            ? result.error
            : "Failed to submit request. Please try again."
        );
        return;
      }
      clearDraft();
      router.push("/form/success");
    } catch (error) {
      setError("Failed to submit request. Please try again.");
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    const draft = getDraft();
    if (!draft) {
      router.replace("/form/step-1");
      return;
    }
    setData(draft);
  }, [router]);

  if (!data) {
    return <Loader />;
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 pt-20 pb-10 dark:bg-slate-950 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <div className="mb-6">
          <Link
            href="/form/step-2"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
          >
            ← Back
          </Link>
        </div>

        {!isFormComplete && (
          <Alert variant="warning" className="mb-6">
            Fill the pending details.
          </Alert>
        )}

        {error && (
          <Alert variant="error" className="mb-6">
            {error}
          </Alert>
        )}

        <div className="mb-8">
          <span className="inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-slate-600 dark:bg-slate-700 dark:text-slate-300">
            Review
          </span>
          <h1 className="mt-4 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-3xl">
            Review your details
          </h1>
          <p className="mt-2 text-slate-600 dark:text-slate-400">
            Check everything below, then submit.
          </p>
        </div>

        <div className="space-y-6 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-lg shadow-slate-200/50 dark:border-slate-700/80 dark:bg-slate-900/80 dark:shadow-slate-900/50 sm:p-8">
          <section>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Personal details
            </h2>
            <dl className="mt-4 space-y-4">
              <div className="rounded-xl bg-slate-50/80 px-4 py-3 dark:bg-slate-800/50">
                <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Name
                </dt>
                <dd className="mt-1 text-slate-900 dark:text-slate-100">
                  {data?.fullName ?? "—"}
                </dd>
              </div>
              <div className="rounded-xl bg-slate-50/80 px-4 py-3 dark:bg-slate-800/50">
                <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Email
                </dt>
                <dd className="mt-1 text-slate-900 dark:text-slate-100">
                  {data?.email ?? "—"}
                </dd>
              </div>
            </dl>
            <Link
              href="/form/step-1"
              className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
            >
              Edit personal details →
            </Link>
          </section>

          <section className="border-t border-slate-200 pt-6 dark:border-slate-700">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Grievance details
            </h2>
            <dl className="mt-4 space-y-4">
              <div className="rounded-xl bg-slate-50/80 px-4 py-3 dark:bg-slate-800/50">
                <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Subject
                </dt>
                <dd className="mt-1 text-slate-900 dark:text-slate-100">
                  {data?.subject ?? "—"}
                </dd>
              </div>
              <div className="rounded-xl bg-slate-50/80 px-4 py-3 dark:bg-slate-800/50">
                <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Category
                </dt>
                <dd className="mt-1 text-slate-900 dark:text-slate-100">
                  {data?.category ?? "—"}
                </dd>
              </div>
              <div className="rounded-xl bg-slate-50/80 px-4 py-3 dark:bg-slate-800/50">
                <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Description
                </dt>
                <dd className="mt-1 whitespace-pre-wrap text-slate-900 dark:text-slate-100">
                  {data?.description ?? "—"}
                </dd>
              </div>
            </dl>
            <Link
              href="/form/step-2"
              className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
            >
              Edit grievance details →
            </Link>
          </section>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <Link
            href="/form/step-2"
            className="rounded-xl border border-slate-200 bg-white px-5 py-3.5 text-center text-sm font-semibold text-slate-700 shadow-sm transition-all duration-200 hover:bg-slate-50 hover:shadow focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 dark:focus:ring-slate-400 dark:focus:ring-offset-slate-900"
          >
            Back to edit
          </Link>
          <button
            type="button"
            onClick={handleSubmit}
            disabled={!isFormComplete || isSubmitting}
            aria-busy={isSubmitting}
            className={
              isFormComplete && !isSubmitting
                ? "cursor-pointer rounded-xl bg-slate-900 px-6 py-3.5 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:bg-slate-800 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-200 dark:focus:ring-slate-400 dark:focus:ring-offset-2"
                : "cursor-not-allowed rounded-xl bg-slate-300 px-6 py-3.5 text-sm font-semibold text-slate-500 opacity-60 dark:bg-slate-700 dark:text-slate-400"
            }
          >
            {isSubmitting ? "Submitting…" : "Submit Form"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReviewPage;
