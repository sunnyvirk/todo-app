"use client";

export type MutationErrorBannerProps = {
  message: string | null;
};

/** Single consistent spot for POST / PATCH / DELETE failures (FR-010 mutations). */
export function MutationErrorBanner({ message }: MutationErrorBannerProps) {
  if (!message) return null;
  return (
    <div
      role="alert"
      aria-live="polite"
      className="rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-950 dark:border-amber-900 dark:bg-amber-950/50 dark:text-amber-100"
    >
      {message}
    </div>
  );
}
