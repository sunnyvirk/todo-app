"use client";

export type ListFetchErrorProps = {
  message: string;
  onRetry: () => void;
};

export function ListFetchError({ message, onRetry }: ListFetchErrorProps) {
  return (
    <div
      role="alert"
      aria-live="polite"
      className="rounded-md border border-red-200 bg-red-50 px-4 py-4 dark:border-red-900 dark:bg-red-950/40"
    >
      <p className="text-sm font-medium text-red-800 dark:text-red-200">
        Couldn&apos;t load your todos
      </p>
      <p className="mt-1 text-sm text-red-700 dark:text-red-300">{message}</p>
      <button
        type="button"
        className="mt-3 rounded-md bg-red-800 px-3 py-1.5 text-sm font-medium text-white hover:bg-red-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-300 dark:bg-red-700 dark:hover:bg-red-600"
        onClick={() => onRetry()}
      >
        Retry
      </button>
    </div>
  );
}
