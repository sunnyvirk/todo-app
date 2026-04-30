"use client";

import type { TodoDto } from "@/lib/types/todo";

function formatCreatedAt(iso: string): string {
  try {
    const d = new Date(iso);
    return new Intl.DateTimeFormat(undefined, {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(d);
  } catch {
    return iso;
  }
}

export type TodoItemProps = {
  todo: TodoDto;
  onToggle: (id: string, completed: boolean) => void;
  onDelete: (id: string) => void;
  disabled?: boolean;
};

export function TodoItem({
  todo,
  onToggle,
  onDelete,
  disabled,
}: TodoItemProps) {
  const timeId = `todo-created-${todo.id}`;

  return (
    <li className="flex items-start gap-3 px-3 py-3 text-sm">
      <input
        type="checkbox"
        className="mt-1 h-4 w-4 shrink-0 rounded border-zinc-300 text-zinc-900 focus:ring-2 focus:ring-zinc-400 dark:border-zinc-600"
        checked={todo.completed}
        onChange={() => onToggle(todo.id, !todo.completed)}
        disabled={disabled}
        aria-describedby={timeId}
        aria-label={
          todo.completed
            ? `Mark "${todo.description}" as not done`
            : `Mark "${todo.description}" as done`
        }
      />
      <div className="min-w-0 flex-1">
        <p
          className={
            todo.completed
              ? "text-zinc-500 line-through dark:text-zinc-400"
              : "text-zinc-900 dark:text-zinc-100"
          }
        >
          {todo.description}
        </p>
        <time
          id={timeId}
          dateTime={todo.createdAt}
          className="mt-0.5 block text-xs text-zinc-500 dark:text-zinc-400"
        >
          Created {formatCreatedAt(todo.createdAt)}
        </time>
      </div>
      <button
        type="button"
        className="shrink-0 rounded-md border border-zinc-300 px-2 py-1 text-xs font-medium text-zinc-700 hover:bg-zinc-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 disabled:opacity-50 dark:border-zinc-600 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:focus-visible:ring-zinc-500"
        onClick={() => onDelete(todo.id)}
        disabled={disabled}
        aria-label={`Delete todo: ${todo.description}`}
      >
        Delete
      </button>
    </li>
  );
}
