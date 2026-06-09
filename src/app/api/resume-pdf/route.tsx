import { NextResponse } from "next/server";
import { renderToBuffer, Document, Page, Text, View, Image, StyleSheet } from "@react-pdf/renderer";
import { OWNER, EDUCATION, EXPERIENCE, SKILLS } from "@/data/owner";
import path from "path";

export const dynamic = "force-dynamic";

const styles = StyleSheet.create({
  page: {
    padding: 36,
    fontSize: 9,
    fontFamily: "Helvetica",
    color: "#1f2937",
    lineHeight: 1.4,
  },
  headerRow: {
    flexDirection: "row",
    gap: 16,
    borderBottom: "1pt solid #d1d5db",
    paddingBottom: 12,
    marginBottom: 14,
  },
  headerContent: {
    flex: 1,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 8,
    objectFit: "cover",
  },
  name: { fontSize: 22, fontWeight: 700, color: "#0f172a" },
  title: { fontSize: 11, color: "#475569", marginTop: 3 },
  contactRow: { flexDirection: "row", flexWrap: "wrap", marginTop: 6, gap: 4 },
  contactItem: { fontSize: 8, color: "#475569", marginRight: 8 },
  section: { marginBottom: 12 },
  sectionTitle: {
    fontSize: 10,
    fontWeight: 700,
    color: "#1e40af",
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: 6,
    borderBottom: "0.5pt solid #e5e7eb",
    paddingBottom: 2,
  },
  expHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "baseline",
    marginBottom: 2,
  },
  expTitle: { fontSize: 10, fontWeight: 700, color: "#0f172a" },
  expDates: { fontSize: 8, color: "#64748b" },
  expCompany: { fontSize: 9, color: "#1e40af", marginBottom: 3 },
  expDescription: { fontSize: 8.5, color: "#334155", marginBottom: 3 },
  bullet: { flexDirection: "row", marginBottom: 2 },
  bulletPoint: { width: 8, color: "#3b82f6" },
  bulletText: { flex: 1, fontSize: 8.5, color: "#334155" },
  skillRow: { flexDirection: "row", flexWrap: "wrap", marginBottom: 3 },
  skillLabel: { fontSize: 9, fontWeight: 700, color: "#475569" },
  skillValue: { fontSize: 8.5, color: "#334155" },
});

function ResumeDocument() {
  return (
    <Document
      title={`${OWNER.name} — Resume`}
      author={OWNER.name}
      subject="Resume"
      creator="ExpertMind OS"
      producer="ExpertMind OS"
    >
      <Page size="A4" style={styles.page}>
        <View style={styles.headerRow}>
          <Image
            style={styles.avatar}
            src={path.join(process.cwd(), "public", "images", "avatar.jpg")}
          />
          <View style={styles.headerContent}>
            <Text style={styles.name}>{OWNER.name}</Text>
            <Text style={styles.title}>{OWNER.title}</Text>
            <View style={styles.contactRow}>
              <Text style={styles.contactItem}>{OWNER.email}</Text>
              <Text style={styles.contactItem}>{OWNER.phone}</Text>
              <Text style={styles.contactItem}>
                {OWNER.location.city}, {OWNER.location.country}
              </Text>
              <Text style={styles.contactItem}>{OWNER.social.github.replace("https://", "")}</Text>
              <Text style={styles.contactItem}>{OWNER.social.linkedin.replace("https://", "")}</Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Summary</Text>
          <Text style={styles.expDescription}>{OWNER.bio}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Experience</Text>
          {EXPERIENCE.map((job) => (
            <View key={job.id} style={{ marginBottom: 8 }}>
              <View style={styles.expHeader}>
                <Text style={styles.expTitle}>{job.title}</Text>
                <Text style={styles.expDates}>
                  {job.startDate} — {job.endDate ?? "Present"}
                </Text>
              </View>
              <Text style={styles.expCompany}>
                {job.company} · {job.location}
              </Text>
              <Text style={styles.expDescription}>{job.description}</Text>
              {job.highlights.map((h, i) => (
                <View key={i} style={styles.bullet}>
                  <Text style={styles.bulletPoint}>•</Text>
                  <Text style={styles.bulletText}>{h}</Text>
                </View>
              ))}
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Education</Text>
          {EDUCATION.map((edu) => (
            <View key={edu.id} style={{ marginBottom: 6 }}>
              <View style={styles.expHeader}>
                <Text style={styles.expTitle}>{edu.degree}</Text>
                <Text style={styles.expDates}>
                  {edu.startYear} — {edu.endYear ?? "Present"}
                </Text>
              </View>
              <Text style={styles.expCompany}>
                {edu.institution} · {edu.location}
              </Text>
              {edu.description ? (
                <Text style={styles.expDescription}>{edu.description}</Text>
              ) : null}
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Skills</Text>
          {Object.entries(SKILLS).map(([category, skills]) => (
            <View key={category} style={styles.skillRow}>
              <Text style={styles.skillLabel}>
                {category.charAt(0).toUpperCase() + category.slice(1)}:{"  "}
              </Text>
              <Text style={styles.skillValue}>{skills.join(" · ")}</Text>
            </View>
          ))}
        </View>
      </Page>
    </Document>
  );
}

export async function GET() {
  try {
    const buffer = await renderToBuffer(<ResumeDocument />);
    const body = new Uint8Array(buffer);
    return new NextResponse(body, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${OWNER.name.replace(/\s+/g, "-")}-Resume.pdf"`,
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    console.error("[resume-pdf] render failed", error);
    return NextResponse.json(
      { success: false, message: "Failed to generate PDF" },
      { status: 500 },
    );
  }
}
