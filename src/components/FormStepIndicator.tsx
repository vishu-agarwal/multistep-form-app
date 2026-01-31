"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const steps = [
  { step: 1, label: "Your details", href: "/form/step-1" },
  { step: 2, label: "Grievance details", href: "/form/step-2" },
  { step: "review", label: "Review & submit", href: "/form/review" },
] as const;

export default function FormStepIndicator() {
  const pathname = usePathname();

  const currentIndex = pathname === "/form/step-1" ? 0 : pathname === "/form/step-2" ? 1 : pathname === "/form/review" ? 2 : -1;

  return (
    <nav aria-label="Form progress" className="w-full">
      <p className="flex flex-wrap items-center justify-center gap-x-1 gap-y-1 rounded-full bg-slate-100 px-4 py-2 text-xs font-medium uppercase tracking-wider text-slate-600 dark:bg-slate-800 dark:text-slate-400 sm:gap-x-2">
        {steps.map(({ step, label, href }, index) => {
          const isCurrent = index === currentIndex;
          const isPast = currentIndex >= 0 && index < currentIndex;
          const isFuture = currentIndex >= 0 && index > currentIndex;

          return (
            <span key={String(step)} className="inline-flex items-center gap-x-1 sm:gap-x-2">
              {index > 0 && (
                <span className="text-slate-400 dark:text-slate-500" aria-hidden>
                  ·
                </span>
              )}
              {isCurrent ? (
                <span
                  className="font-semibold text-slate-900 dark:text-slate-100"
                  aria-current="step"
                >
                  {typeof step === "number" ? `Step ${step}: ` : ""}{label}
                </span>
              ) : (
                <Link
                  href={href}
                  className={
                    isPast
                      ? "text-slate-700 underline decoration-slate-400 underline-offset-2 hover:text-slate-900 dark:text-slate-300 dark:hover:text-slate-100"
                      : isFuture
                        ? "text-slate-500 hover:text-slate-700 dark:text-slate-500 dark:hover:text-slate-300"
                        : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
                  }
                >
                  {typeof step === "number" ? `Step ${step}: ` : ""}
                  {label}
                </Link>
              )}
            </span>
          );
        })}
      </p>
    </nav>
  );
}
