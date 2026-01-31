import { ReactNode } from "react";

type AlertVariant = "warning" | "error";

const variantStyles: Record<
  AlertVariant,
  { wrapper: string; icon: string; iconChar: string }
> = {
  warning: {
    wrapper:
      "border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-800/60 dark:bg-amber-950/50 dark:text-amber-200",
    icon: "text-amber-600 dark:text-amber-400",
    iconChar: "⚠",
  },
  error: {
    wrapper:
      "border-red-200 bg-red-50 text-red-800 dark:border-red-800/60 dark:bg-red-950/50 dark:text-red-200",
    icon: "text-red-600 dark:text-red-400",
    iconChar: "!",
  },
};

type AlertProps = {
  variant: AlertVariant;
  children: ReactNode;
  showIcon?: boolean;
  className?: string;
};

export function Alert({
  variant,
  children,
  showIcon = true,
  className = "",
}: AlertProps) {
  const styles = variantStyles[variant];
  return (
    <div
      role="alert"
      className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-sm font-medium ${styles.wrapper} ${className}`}
    >
      {showIcon && (
        <span className={styles.icon} aria-hidden>
          {styles.iconChar}
        </span>
      )}
      <div className="flex-1">{children}</div>
    </div>
  );
}
