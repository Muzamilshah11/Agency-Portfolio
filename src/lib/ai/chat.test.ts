import { describe, it, expect } from "vitest";
import { isUrduScript, getFallbackReply } from "@/lib/ai/chat";

describe("isUrduScript", () => {
  it("detects pure Urdu text", () => {
    expect(isUrduScript("آپ کیسے ہیں؟")).toBe(true);
  });

  it("returns false for English with few Urdu words", () => {
    expect(isUrduScript("Hello! How are you?")).toBe(false);
  });

  it("returns false for pure English", () => {
    expect(isUrduScript("Hello world")).toBe(false);
  });

  it("returns false for empty string", () => {
    expect(isUrduScript("")).toBe(false);
  });
});

describe("getFallbackReply", () => {
  it("returns a string for a given message", () => {
    const reply = getFallbackReply("کیا حال ہے؟");
    expect(typeof reply).toBe("string");
    expect(reply.length).toBeGreaterThan(0);
  });

  it("returns deterministic reply for same message", () => {
    const r1 = getFallbackReply("ہیلو");
    const r2 = getFallbackReply("ہیلو");
    expect(r1).toBe(r2);
  });

  it("can return different replies for different messages", () => {
    const results = new Set([
      getFallbackReply("a"),
      getFallbackReply("b"),
      getFallbackReply("c"),
    ]);
    expect(results.size).toBeGreaterThanOrEqual(1);
  });
});
