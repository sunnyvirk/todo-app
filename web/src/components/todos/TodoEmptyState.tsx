export function TodoEmptyState() {
  return (
    <div
      role="status"
      className="rounded-lg border border-dashed border-zinc-300 p-8 text-center text-zinc-600 dark:border-zinc-600 dark:text-zinc-400"
    >
      <p className="font-medium text-zinc-800 dark:text-zinc-200">
        No todos yet
      </p>
      <p className="mt-1 text-sm">
        Add a task above — your list will show up here.
      </p>
    </div>
  );
}
