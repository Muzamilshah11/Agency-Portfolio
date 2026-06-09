import { describe, it, expect } from "vitest";
import { cn, formatDate, generateSlug } from "@/lib/utils";

describe("cn", () => {
  it("joins class names", () => {
    expect(cn("a", "b")).toBe("a b");
  });

  it("merges tailwind conflicts (later wins)", () => {
    expect(cn("px-4", "px-2")).toBe("px-2");
  });

  it("handles empty inputs", () => {
    expect(cn()).toBe("");
  });

  it("filters falsy values", () => {
    expect(cn("a", false && "b", "c")).toBe("a c");
  });
});

describe("formatDate", () => {
  it("formats a date", () => {
    const d = new Date("2026-06-01");
    const result = formatDate(d);
    expect(result).toBe("June 1, 2026");
  });
});

describe("generateSlug", () => {
  it("lowercases and hyphenates", () => {
    expect(generateSlug("Hello World")).toBe("hello-world");
  });

  it("removes special characters", () => {
    expect(generateSlug("What's New?")).toBe("whats-new");
  });

  it("collapses multiple hyphens", () => {
    expect(generateSlug("a---b")).toBe("a-b");
  });

  it("trims whitespace", () => {
    expect(generateSlug(" --hello-- ")).toBe("-hello-");
  });

  it("handles empty string", () => {
    expect(generateSlug("")).toBe("");
  });
});
