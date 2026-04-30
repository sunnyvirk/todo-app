/**
 * Shared fetch helpers for Route Handler JSON contracts (`{ error: { message } }`).
 */

export function messageFromApiBody(body: unknown): string | null {
  if (
    body &&
    typeof body === "object" &&
    "error" in body &&
    (body as { error?: { message?: unknown } }).error?.message != null
  ) {
    const m = (body as { error: { message: unknown } }).error.message;
    if (typeof m === "string" && m.length > 0) return m;
  }
  return null;
}

export function networkFailureMessage(error: unknown): string {
  if (error instanceof TypeError) {
    return "Could not connect to the server. Check your network and try again.";
  }
  if (error instanceof Error) return error.message;
  return "Could not complete the request.";
}

export function defaultHttpError(status: number): string {
  if (status >= 500) {
    return "The server had a problem. Try again in a moment.";
  }
  return `Request failed (${status}).`;
}

/** Reads JSON (if any) and throws Error with API or fallback message when !ok. */
export async function expectOkJson<T>(res: Response): Promise<T> {
  const text = await res.text();
  let body: unknown;
  if (text) {
    try {
      body = JSON.parse(text) as unknown;
    } catch {
      body = undefined;
    }
  }
  if (!res.ok) {
    throw new Error(
      messageFromApiBody(body) ?? defaultHttpError(res.status),
    );
  }
  return body as T;
}

export async function fetchJson<T>(
  input: RequestInfo | URL,
  init?: RequestInit,
): Promise<T> {
  let res: Response;
  try {
    res = await fetch(input, init);
  } catch (e) {
    throw new Error(networkFailureMessage(e));
  }
  return expectOkJson<T>(res);
}

/** DELETE may return 204 with no body; 404/5xx may include JSON error. */
export async function fetchDelete(input: RequestInfo | URL): Promise<void> {
  let res: Response;
  try {
    res = await fetch(input, { method: "DELETE" });
  } catch (e) {
    throw new Error(networkFailureMessage(e));
  }
  const text = await res.text();
  let body: unknown;
  if (text) {
    try {
      body = JSON.parse(text) as unknown;
    } catch {
      body = undefined;
    }
  }
  if (!res.ok) {
    throw new Error(
      messageFromApiBody(body) ?? defaultHttpError(res.status),
    );
  }
}
