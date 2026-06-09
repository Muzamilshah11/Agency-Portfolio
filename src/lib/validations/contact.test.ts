import { describe, it, expect } from "vitest";
import {
  contactMessageSchema,
  leadSchema,
  ticketSchema,
} from "@/lib/validations/contact";

describe("contactMessageSchema", () => {
  it("accepts valid input", () => {
    const result = contactMessageSchema.safeParse({
      name: "John Doe",
      email: "john@example.com",
      subject: "Hello",
      message: "This is a test message.",
    });
    expect(result.success).toBe(true);
  });

  it("rejects missing name", () => {
    const result = contactMessageSchema.safeParse({
      name: "",
      email: "john@example.com",
      subject: "Hello",
      message: "Message",
    });
    expect(result.success).toBe(false);
  });

  it("rejects invalid email", () => {
    const result = contactMessageSchema.safeParse({
      name: "John",
      email: "not-an-email",
      subject: "Hello",
      message: "Message",
    });
    expect(result.success).toBe(false);
  });

  it("rejects short message", () => {
    const result = contactMessageSchema.safeParse({
      name: "John",
      email: "john@example.com",
      subject: "Hello",
      message: "Hi",
    });
    expect(result.success).toBe(false);
  });

  it("accepts missing subject (optional)", () => {
    const result = contactMessageSchema.safeParse({
      name: "John",
      email: "john@example.com",
      message: "A valid message here",
    });
    expect(result.success).toBe(true);
  });
});

describe("leadSchema", () => {
  it("accepts valid lead", () => {
    const result = leadSchema.safeParse({
      name: "Jane Doe",
      email: "jane@example.com",
      company: "Acme Inc",
      serviceInterest: "web-development",
      message: "We need a new website.",
    });
    expect(result.success).toBe(true);
  });

  it("accepts minimal lead", () => {
    const result = leadSchema.safeParse({
      name: "Jane",
      email: "jane@example.com",
    });
    expect(result.success).toBe(true);
  });

  it("rejects missing name", () => {
    const result = leadSchema.safeParse({
      email: "jane@example.com",
    });
    expect(result.success).toBe(false);
  });

  it("rejects invalid email", () => {
    const result = leadSchema.safeParse({
      name: "Jane",
      email: "not-email",
    });
    expect(result.success).toBe(false);
  });
});

describe("ticketSchema", () => {
  it("accepts valid ticket", () => {
    const result = ticketSchema.safeParse({
      title: "Cannot log in",
      description: "I am unable to log in to my account for the past 2 hours.",
      submitterName: "John Doe",
      submitterEmail: "john@example.com",
      departmentId: "support",
    });
    expect(result.success).toBe(true);
  });

  it("accepts ticket with phone", () => {
    const result = ticketSchema.safeParse({
      title: "Bug report",
      description: "Found a critical bug in the payment flow.",
      submitterName: "Jane Doe",
      submitterEmail: "jane@example.com",
      submitterPhone: "03001234567",
      departmentId: "technical",
    });
    expect(result.success).toBe(true);
  });

  it("rejects short title", () => {
    const result = ticketSchema.safeParse({
      title: "Hi",
      description: "A valid description for the ticket.",
      submitterName: "John",
      submitterEmail: "john@example.com",
      departmentId: "support",
    });
    expect(result.success).toBe(false);
  });

  it("rejects missing department", () => {
    const result = ticketSchema.safeParse({
      title: "Issue",
      description: "A valid description for the ticket.",
      submitterName: "John",
      submitterEmail: "john@example.com",
      departmentId: "",
    });
    expect(result.success).toBe(false);
  });
});
