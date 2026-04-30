import { z } from "zod";

/** Max length aligned with NFR-SEC-3 (abuse limits) and Prisma `String` / text storage. */
export const TODO_DESCRIPTION_MAX = 2000;

export const createTodoBodySchema = z.object({
  description: z
    .string()
    .trim()
    .min(1, "Description cannot be empty")
    .max(
      TODO_DESCRIPTION_MAX,
      `Description must be at most ${TODO_DESCRIPTION_MAX} characters`,
    ),
});

export type CreateTodoBody = z.infer<typeof createTodoBodySchema>;

export const patchTodoBodySchema = z.object({
  completed: z.boolean(),
});

export type PatchTodoBody = z.infer<typeof patchTodoBodySchema>;
