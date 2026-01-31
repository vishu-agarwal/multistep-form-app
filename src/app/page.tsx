import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4 dark:bg-slate-950 sm:px-6">
      <main className="mx-auto flex max-w-xl flex-col items-center text-center">
        <div className="space-y-6">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-4xl">
            Multistep Form
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            Submit your grievance in a few simple steps. Your information is
            saved as you go.
          </p>
          <Link
            href="/form/step-1"
            className="inline-flex rounded-xl bg-slate-900 px-6 py-3.5 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:bg-slate-800 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-200"
          >
            Start
          </Link>
        </div>
      </main>
    </div>
  );
}
