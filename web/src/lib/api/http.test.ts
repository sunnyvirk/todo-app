import { describe, expect, it } from "vitest";
import {
  defaultHttpError,
  expectOkJson,
  messageFromApiBody,
  networkFailureMessage,
} from "./http";

describe("messageFromApiBody", () => {
  it("returns message string", () => {
    expect(
      messageFromApiBody({ error: { message: "Bad input" } }),
    ).toBe("Bad input");
  });

  it("returns null when missing", () => {
    expect(messageFromApiBody({})).toBeNull();
  });
});

describe("networkFailureMessage", () => {
  it("maps TypeError", () => {
    expect(networkFailureMessage(new TypeError("Failed to fetch"))).toContain(
      "connect",
    );
  });
});

describe("defaultHttpError", () => {
  it("uses server wording for 5xx", () => {
    expect(defaultHttpError(503)).toContain("server");
  });
});

describe("expectOkJson", () => {
  it("throws with API message on 400 JSON body", async () => {
    const res = new Response(JSON.stringify({ error: { message: "Nope" } }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
    await expect(expectOkJson(res)).rejects.toThrow("Nope");
  });

  it("returns parsed body on 200", async () => {
    const res = new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
    await expect(expectOkJson<{ ok: boolean }>(res)).resolves.toEqual({
      ok: true,
    });
  });
});
