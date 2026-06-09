import { NextResponse } from "next/server";
import { renderToBuffer, Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer";
import { OWNER } from "@/data/owner";
import { prisma } from "@/lib/prisma";

const styles = StyleSheet.create({
  page: {
    paddingTop: 36,
    paddingBottom: 48,
    paddingHorizontal: 48,
    fontSize: 10,
    fontFamily: "Helvetica",
    color: "#0f172a",
    lineHeight: 1.4,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 24,
    borderBottom: 2,
    borderBottomColor: "#1e293b",
    paddingBottom: 12,
  },
  brand: {
    fontSize: 18,
    fontWeight: 700,
    color: "#0f172a",
  },
  tagline: { fontSize: 9, color: "#64748b", marginTop: 2 },
  meta: { textAlign: "right" },
  metaLabel: { fontSize: 8, color: "#94a3b8", textTransform: "uppercase" },
  metaValue: { fontSize: 11, fontWeight: 700, color: "#0f172a", marginTop: 2 },
  section: { marginBottom: 14 },
  sectionTitle: {
    fontSize: 11,
    fontWeight: 700,
    color: "#1e3a8a",
    marginBottom: 4,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  paragraph: { fontSize: 10, marginBottom: 3, color: "#1e293b" },
  muted: { fontSize: 9, color: "#64748b" },
  row: { flexDirection: "row", justifyContent: "space-between", marginBottom: 2 },
  bullet: { flexDirection: "row", marginBottom: 2 },
  bulletDot: { width: 8 },
  divider: {
    borderBottom: 1,
    borderBottomColor: "#e2e8f0",
    marginVertical: 10,
  },
  footer: {
    position: "absolute",
    bottom: 24,
    left: 48,
    right: 48,
    fontSize: 8,
    color: "#94a3b8",
    textAlign: "center",
    borderTop: 1,
    borderTopColor: "#e2e8f0",
    paddingTop: 8,
  },
});

type Lead = {
  id: string;
  name: string;
  email: string;
  company: string | null;
  serviceInterest: string | null;
  proposal: string | null;
  createdAt: Date;
};

const FALLBACK_PROPOSAL =
  "A full proposal will be generated once the Gemini API key is configured. In the meantime, this quotation outlines the engagement scope, deliverables, and indicative pricing.";

function ProposalDocument({ lead, proposalBody }: { lead: Lead; proposalBody: string }) {
  return (
    <Document
      title={`Quotation ${lead.id}`}
      author={OWNER.name}
      subject="Project Quotation"
    >
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <View>
            <Text style={styles.brand}>{OWNER.name}</Text>
            <Text style={styles.tagline}>{OWNER.title}</Text>
            <Text style={styles.muted}>{OWNER.email}</Text>
          </View>
          <View style={styles.meta}>
            <Text style={styles.metaLabel}>Quotation</Text>
            <Text style={styles.metaValue}>#{lead.id.slice(0, 8).toUpperCase()}</Text>
            <Text style={[styles.metaLabel, { marginTop: 6 }]}>Date</Text>
            <Text style={styles.metaValue}>
              {lead.createdAt.toISOString().split("T")[0]}
            </Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Prepared for</Text>
          <Text style={styles.paragraph}>{lead.name}</Text>
          <Text style={styles.muted}>{lead.email}</Text>
          {lead.company ? <Text style={styles.muted}>{lead.company}</Text> : null}
          {lead.serviceInterest ? (
            <Text style={styles.muted}>Service: {lead.serviceInterest}</Text>
          ) : null}
        </View>

        <View style={styles.divider} />

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Proposal</Text>
          {proposalBody
            .split("\n")
            .filter((line) => line.trim().length > 0)
            .map((line, i) => {
              const trimmed = line.trim();
              if (trimmed.startsWith("## ")) {
                return (
                  <Text key={i} style={[styles.sectionTitle, { marginTop: 8 }]}>
                    {trimmed.replace(/^##\s*/, "")}
                  </Text>
                );
              }
              if (trimmed.startsWith("# ")) {
                return (
                  <Text
                    key={i}
                    style={{
                      fontSize: 13,
                      fontWeight: 700,
                      color: "#0f172a",
                      marginTop: 10,
                      marginBottom: 4,
                    }}
                  >
                    {trimmed.replace(/^#\s*/, "")}
                  </Text>
                );
              }
              if (/^[-*]\s/.test(trimmed) || /^\d+\.\s/.test(trimmed)) {
                return (
                  <View key={i} style={styles.bullet}>
                    <Text style={styles.bulletDot}>•</Text>
                    <Text style={styles.paragraph}>
                      {trimmed.replace(/^[-*\d.)\s]+/, "")}
                    </Text>
                  </View>
                );
              }
              return (
                <Text key={i} style={styles.paragraph}>
                  {trimmed}
                </Text>
              );
            })}
        </View>

        <View style={styles.divider} />

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Engagement terms</Text>
          <View style={styles.row}>
            <Text style={styles.muted}>Currency</Text>
            <Text style={styles.paragraph}>USD</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.muted}>Validity</Text>
            <Text style={styles.paragraph}>14 days from issue date</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.muted}>Payment terms</Text>
            <Text style={styles.paragraph}>50% upfront, 50% on delivery</Text>
          </View>
        </View>

        <Text style={styles.footer}>
          {OWNER.name} · {OWNER.email} · {OWNER.location.city}, {OWNER.location.country}
        </Text>
      </Page>
    </Document>
  );
}

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;

  let lead: Lead | null = null;
  try {
    const dbLead = await prisma.lead.findUnique({
      where: { id },
      select: {
        id: true,
        name: true,
        email: true,
        company: true,
        serviceInterest: true,
        proposal: true,
        createdAt: true,
      },
    });
    if (dbLead) {
      lead = {
        ...dbLead,
        createdAt:
          dbLead.createdAt instanceof Date ? dbLead.createdAt : new Date(dbLead.createdAt),
      };
    }
  } catch (error) {
    console.warn(
      "[proposals/download] Prisma unavailable, generating placeholder",
      error instanceof Error ? error.message : "unknown",
    );
  }

  if (!lead) {
    lead = {
      id,
      name: "Valued Client",
      email: "client@example.com",
      company: null,
      serviceInterest: null,
      proposal: null,
      createdAt: new Date(),
    };
  }

  const proposalBody = lead.proposal ?? FALLBACK_PROPOSAL;

  try {
    const buffer = await renderToBuffer(
      <ProposalDocument lead={lead} proposalBody={proposalBody} />,
    );
    const body = new Uint8Array(buffer);
    return new NextResponse(body, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="Quotation-${lead.id.slice(0, 8).toUpperCase()}.pdf"`,
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    console.error("[proposals/download] PDF render failed", error);
    return NextResponse.json(
      { error: "Failed to render quotation PDF" },
      { status: 500 },
    );
  }
}
