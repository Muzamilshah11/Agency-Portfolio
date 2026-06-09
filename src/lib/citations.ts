export function formatApa(p: {
  authors: string[];
  year: number;
  title: string;
  journal: string | null;
  doi: string | null;
  url: string | null;
}): string {
  const authorList = formatAuthorsApa(p.authors);
  const titleItalic = p.title.endsWith(".") ? p.title : `${p.title}.`;
  const journal = p.journal ? ` *${p.journal}*.` : "";
  const doi = p.doi ? ` https://doi.org/${p.doi}` : p.url ? ` ${p.url}` : "";
  return `${authorList} (${p.year}). ${titleItalic}${journal}${doi}`;
}

export function formatIeee(p: {
  authors: string[];
  year: number;
  title: string;
  journal: string | null;
  doi: string | null;
  url: string | null;
}): string {
  const authorList = formatAuthorsIeee(p.authors);
  const title = `"${p.title},"`;
  const journal = p.journal ? ` *${p.journal}*,` : "";
  const year = ` ${p.year}`;
  const doi = p.doi ? ` doi: ${p.doi}.` : p.url ? ` [Online]. Available: ${p.url}` : "";
  return `${authorList}, ${title}${journal}${year}.${doi}`;
}

function formatAuthorsApa(authors: string[]): string {
  if (authors.length === 0) return "Anonymous";
  if (authors.length === 1) return authors[0];
  if (authors.length === 2) return `${authors[0]} & ${authors[1]}`;
  if (authors.length <= 6) {
    return `${authors.slice(0, -1).join(", ")}, & ${authors[authors.length - 1]}`;
  }
  return `${authors.slice(0, 6).join(", ")}, … ${authors[authors.length - 1]}`;
}

function formatAuthorsIeee(authors: string[]): string {
  if (authors.length === 0) return "Anonymous";
  if (authors.length > 3) {
    return `${authors[0]} et al.`;
  }
  return authors.join(", ");
}
