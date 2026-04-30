import { NextResponse } from "next/server";

/** Safe JSON for unexpected server failures (no stack traces). */
export function internalServerError(): NextResponse {
  return NextResponse.json(
    {
      error: {
        message: "Something went wrong on the server.",
        code: "INTERNAL",
      },
    },
    { status: 500 },
  );
}
