"use client";

import { type FormEvent, useState } from "react";

export type NewTodoFormProps = {
  onSubmit: (description: string) => Promise<void>;
  isSubmitting?: boolean;
};

export function NewTodoForm({ onSubmit, isSubmitting }: NewTodoFormProps) {
  const [value, setValue] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const text = value.trim();
    if (!text) return;
    try {
      await onSubmit(text);
      setValue("");
    } catch {
      // Failures are surfaced by TanStack Query (e.g. MutationErrorBanner); avoid unhandled rejection.
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-2">
      <div>
        <label htmlFor="new-todo" className="mb-1 block text-sm font-medium">
          New task
        </label>
        <div className="flex flex-wrap gap-2">
          <input
            id="new-todo"
            name="description"
            type="text"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            className="min-w-0 flex-1 rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 dark:border-zinc-600 dark:bg-zinc-900 dark:focus-visible:ring-zinc-500"
            maxLength={2000}
            autoComplete="off"
            disabled={isSubmitting}
          />
          <button
            type="submit"
            className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-zinc-400 disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900 dark:focus-visible:ring-zinc-600"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Adding…" : "Add"}
          </button>
        </div>
      </div>
    </form>
  );
}
