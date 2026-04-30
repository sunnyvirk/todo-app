"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { TodoDto } from "@/lib/types/todo";
import { fetchDelete, fetchJson } from "@/lib/api/http";
import { ListFetchError } from "./ListFetchError";
import { MutationErrorBanner } from "./MutationErrorBanner";
import { NewTodoForm } from "./NewTodoForm";
import { TodoEmptyState } from "./TodoEmptyState";
import { TodoList } from "./TodoList";

async function fetchTodos(): Promise<{ todos: TodoDto[] }> {
  return fetchJson<{ todos: TodoDto[] }>("/api/todos");
}

function pickMutationMessage(
  mutations: Array<{ isError: boolean; error: unknown }>,
): string | null {
  for (const m of mutations) {
    if (m.isError && m.error instanceof Error) {
      return m.error.message;
    }
  }
  return null;
}

export function TodoDashboard() {
  const queryClient = useQueryClient();

  const listQuery = useQuery({
    queryKey: ["todos"],
    queryFn: fetchTodos,
  });

  const createMutation = useMutation({
    mutationFn: async (description: string) => {
      const body = await fetchJson<{ todo: TodoDto }>("/api/todos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ description }),
      });
      return body.todo;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
  });

  const patchMutation = useMutation({
    mutationFn: async ({
      id,
      completed,
    }: {
      id: string;
      completed: boolean;
    }) => {
      const body = await fetchJson<{ todo: TodoDto }>(`/api/todos/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ completed }),
      });
      return body.todo;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => fetchDelete(`/api/todos/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
  });

  const todos = listQuery.data?.todos ?? [];
  const rowActionsBusy =
    patchMutation.isPending || deleteMutation.isPending;

  const mutationBanner = pickMutationMessage([
    createMutation,
    patchMutation,
    deleteMutation,
  ]);

  const listErrorMessage =
    listQuery.error instanceof Error
      ? listQuery.error.message
      : "Could not load todos.";

  return (
    <main className="mx-auto flex min-w-0 max-w-lg flex-col gap-6 px-4 py-10">
      <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
        Todo app
      </h1>

      <NewTodoForm
        onSubmit={async (text) => {
          await createMutation.mutateAsync(text);
        }}
        isSubmitting={createMutation.isPending}
      />

      <MutationErrorBanner message={mutationBanner} />

      {listQuery.isLoading ? (
        <div
          role="status"
          aria-live="polite"
          className="rounded-md border border-zinc-200 bg-zinc-50 px-3 py-4 text-sm text-zinc-600 dark:border-zinc-700 dark:bg-zinc-900/50 dark:text-zinc-400"
        >
          Loading todos…
        </div>
      ) : null}

      {listQuery.isError ? (
        <ListFetchError
          message={listErrorMessage}
          onRetry={() => {
            void listQuery.refetch();
          }}
        />
      ) : null}

      {listQuery.isSuccess && todos.length === 0 ? <TodoEmptyState /> : null}

      {listQuery.isSuccess && todos.length > 0 ? (
        <TodoList
          todos={todos}
          disabled={rowActionsBusy}
          onToggle={(id, completed) => {
            patchMutation.mutate({ id, completed });
          }}
          onDelete={(id) => {
            deleteMutation.mutate(id);
          }}
        />
      ) : null}
    </main>
  );
}
