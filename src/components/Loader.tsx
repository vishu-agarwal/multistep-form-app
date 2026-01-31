"use client";

type LoaderProps = {
  show?: boolean;
};

export function Loader({ show = true }: LoaderProps) {
  if (!show) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-[2px] dark:bg-slate-950/50"
      aria-busy="true"
      aria-label="Loading"
    >
      <div
        className="h-12 w-12 animate-spin rounded-full border-4 border-slate-200 border-t-slate-700 dark:border-slate-700 dark:border-t-slate-300"
        role="status"
      />
    </div>
  );
}
