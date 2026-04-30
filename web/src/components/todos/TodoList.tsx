import type { TodoDto } from "@/lib/types/todo";
import { TodoItem } from "./TodoItem";

export type TodoListProps = {
  todos: TodoDto[];
  onToggle: (id: string, completed: boolean) => void;
  onDelete: (id: string) => void;
  disabled?: boolean;
};

export function TodoList({
  todos,
  onToggle,
  onDelete,
  disabled,
}: TodoListProps) {
  return (
    <ul
      aria-label="Todo list"
      className="divide-y divide-zinc-200 rounded-lg border border-zinc-200 dark:divide-zinc-700 dark:border-zinc-700"
    >
      {todos.map((t) => (
        <TodoItem
          key={t.id}
          todo={t}
          onToggle={onToggle}
          onDelete={onDelete}
          disabled={disabled}
        />
      ))}
    </ul>
  );
}
