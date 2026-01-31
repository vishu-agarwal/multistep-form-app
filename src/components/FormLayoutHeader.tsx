"use client";

import FormStepIndicator from "@/src/components/FormStepIndicator";
import { usePathname } from "next/navigation";

export default function FormLayoutHeader() {
  const pathname = usePathname();
  if (pathname === "/form/success") return null;

  return (
    <header className="sticky top-0 z-10 border-b border-slate-200/80 bg-slate-50/95 px-4 py-4 backdrop-blur dark:border-slate-700/80 dark:bg-slate-950/95 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <FormStepIndicator />
      </div>
    </header>
  );
}
