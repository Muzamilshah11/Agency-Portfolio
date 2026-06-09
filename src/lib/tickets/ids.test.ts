import { describe, it, expect } from "vitest";
import { generateTicketId } from "@/lib/tickets/ids";

describe("generateTicketId", () => {
  it("returns string matching TKT-XXXX pattern", () => {
    const id = generateTicketId();
    expect(id).toMatch(/^TKT-[A-Z0-9]{4}$/);
  });

  it("generates unique IDs", () => {
    const ids = new Set<string>();
    for (let i = 0; i < 100; i++) {
      ids.add(generateTicketId());
    }
    expect(ids.size).toBe(100);
  });
});
