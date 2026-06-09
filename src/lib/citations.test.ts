import { describe, it, expect } from "vitest";
import { formatApa, formatIeee } from "@/lib/citations";

describe("formatApa", () => {
  it("formats simple citation", () => {
    const result = formatApa({
      authors: ["Smith, J."],
      year: 2024,
      title: "A study of AI",
      journal: "AI Journal",
      doi: "10.1234/ai.2024",
      url: null,
    });
    expect(result).toContain("Smith, J. (2024).");
    expect(result).toContain("A study of AI.");
    expect(result).toContain("*AI Journal*.");
    expect(result).toContain("https://doi.org/10.1234/ai.2024");
  });

  it("uses Anonymous for empty authors", () => {
    const result = formatApa({
      authors: [],
      year: 2020,
      title: "Untitled",
      journal: null,
      doi: null,
      url: null,
    });
    expect(result).toMatch(/^Anonymous/);
  });

  it("adds period to title if missing", () => {
    const result = formatApa({
      authors: ["Author, A."],
      year: 2020,
      title: "No period",
      journal: null,
      doi: null,
      url: null,
    });
    expect(result).toContain("No period.");
  });

  it("handles two authors with ampersand", () => {
    const result = formatApa({
      authors: ["A, B.", "C, D."],
      year: 2020,
      title: "Two authors",
      journal: null,
      doi: null,
      url: null,
    });
    expect(result).toContain("A, B. & C, D.");
  });

  it("handles many authors with ellipsis", () => {
    const authors = ["A1", "A2", "A3", "A4", "A5", "A6", "A7", "A8"];
    const result = formatApa({
      authors,
      year: 2020,
      title: "Many authors",
      journal: null,
      doi: null,
      url: null,
    });
    expect(result).toContain("…");
  });

  it("uses URL when DOI is null", () => {
    const result = formatApa({
      authors: ["Author, A."],
      year: 2020,
      title: "Web source",
      journal: null,
      doi: null,
      url: "https://example.com",
    });
    expect(result).toContain("https://example.com");
  });
});

describe("formatIeee", () => {
  it("formats simple citation", () => {
    const result = formatIeee({
      authors: ["J. Smith"],
      year: 2024,
      title: "AI Research",
      journal: "IEEE Trans",
      doi: "10.1234/ieee.2024",
      url: null,
    });
    expect(result).toContain("J. Smith,");
    expect(result).toContain('"AI Research,"');
    expect(result).toContain("*IEEE Trans*,");
    expect(result).toContain("2024.");
    expect(result).toContain("doi: 10.1234/ieee.2024.");
  });

  it("uses Anonymous for empty authors", () => {
    const result = formatIeee({
      authors: [],
      year: 2020,
      title: "No author",
      journal: null,
      doi: null,
      url: null,
    });
    expect(result).toMatch(/^Anonymous/);
  });

  it("uses et al. for more than 3 authors", () => {
    const result = formatIeee({
      authors: ["A", "B", "C", "D"],
      year: 2020,
      title: "Many",
      journal: null,
      doi: null,
      url: null,
    });
    expect(result).toMatch(/et al\./);
  });

  it("uses URL when DOI is null", () => {
    const result = formatIeee({
      authors: ["A. Author"],
      year: 2020,
      title: "Online",
      journal: null,
      doi: null,
      url: "https://example.com",
    });
    expect(result).toContain("[Online]. Available: https://example.com");
  });
});
