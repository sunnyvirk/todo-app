import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

/**
 * Guards FR-020 / Story 2.1: compose must define db + web and in-container DATABASE_URL.
 */
describe("docker-compose full stack", () => {
  it("defines web and db with DATABASE_URL reaching Postgres on the compose network", () => {
    const yml = readFileSync(
      join(__dirname, "../../../docker-compose.yml"),
      "utf8",
    );
    expect(yml).toContain("services:");
    expect(yml).toMatch(/\bweb:\s*$/m);
    expect(yml).toMatch(/\bdb:\s*$/m);
    expect(yml).toContain("postgresql://todo:todo@db:5432/todo");
    expect(yml).toMatch(/depends_on:\s*$/m);
    expect(yml).toContain("condition: service_healthy");
  });
});
