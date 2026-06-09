import { describe, it, expect } from "vitest";
import {
  TICKET_STATUSES,
  TICKET_PRIORITIES,
  isTransitionAllowed,
  nextStatuses,
  progressIndex,
} from "@/lib/tickets/status";

describe("ticket status constants", () => {
  it("has all statuses", () => {
    expect(TICKET_STATUSES).toEqual([
      "OPEN",
      "ASSIGNED",
      "IN_PROGRESS",
      "RESOLVED",
      "CLOSED",
      "REJECTED",
    ]);
  });

  it("has all priorities", () => {
    expect(TICKET_PRIORITIES).toEqual(["LOW", "MEDIUM", "HIGH", "URGENT"]);
  });
});

describe("isTransitionAllowed", () => {
  it("allows OPEN → ASSIGNED", () => {
    expect(isTransitionAllowed("OPEN", "ASSIGNED")).toBe(true);
  });

  it("allows OPEN → CLOSED", () => {
    expect(isTransitionAllowed("OPEN", "CLOSED")).toBe(true);
  });

  it("allows OPEN → REJECTED", () => {
    expect(isTransitionAllowed("OPEN", "REJECTED")).toBe(true);
  });

  it("disallows OPEN → IN_PROGRESS (skip assign)", () => {
    expect(isTransitionAllowed("OPEN", "IN_PROGRESS")).toBe(false);
  });

  it("disallows OPEN → RESOLVED (skip all)", () => {
    expect(isTransitionAllowed("OPEN", "RESOLVED")).toBe(false);
  });

  it("allows ASSIGNED → IN_PROGRESS", () => {
    expect(isTransitionAllowed("ASSIGNED", "IN_PROGRESS")).toBe(true);
  });

  it("disallows RESOLVED → IN_PROGRESS (backwards)", () => {
    expect(isTransitionAllowed("RESOLVED", "IN_PROGRESS")).toBe(false);
  });

  it("disallows same status transition", () => {
    expect(isTransitionAllowed("OPEN", "OPEN")).toBe(false);
  });

  it("disallows transition from CLOSED (terminal)", () => {
    expect(isTransitionAllowed("CLOSED", "OPEN")).toBe(false);
    expect(isTransitionAllowed("CLOSED", "ASSIGNED")).toBe(false);
    expect(isTransitionAllowed("CLOSED", "IN_PROGRESS")).toBe(false);
    expect(isTransitionAllowed("CLOSED", "RESOLVED")).toBe(false);
  });

  it("disallows transition from REJECTED (terminal)", () => {
    expect(isTransitionAllowed("REJECTED", "OPEN")).toBe(false);
    expect(isTransitionAllowed("REJECTED", "CLOSED")).toBe(false);
  });
});

describe("nextStatuses", () => {
  it("returns allowed transitions from OPEN", () => {
    expect(nextStatuses("OPEN")).toEqual(["ASSIGNED", "CLOSED", "REJECTED"]);
  });

  it("returns empty array for CLOSED", () => {
    expect(nextStatuses("CLOSED")).toEqual([]);
  });

  it("returns empty array for REJECTED", () => {
    expect(nextStatuses("REJECTED")).toEqual([]);
  });
});

describe("progressIndex", () => {
  it("returns 0 for OPEN", () => {
    expect(progressIndex("OPEN")).toBe(0);
  });

  it("returns 3 for RESOLVED", () => {
    expect(progressIndex("RESOLVED")).toBe(3);
  });

  it("returns -1 for REJECTED", () => {
    expect(progressIndex("REJECTED")).toBe(-1);
  });
});
