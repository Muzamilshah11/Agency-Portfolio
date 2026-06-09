import type { Metadata } from "next";
import { Download, Mail, Phone, MapPin, Github, Linkedin, Globe } from "lucide-react";
import { OWNER, EDUCATION, EXPERIENCE, SKILLS } from "@/data/owner";
import { SectionHeader } from "@/components/shared/section-header";
import { JsonLd } from "@/components/shared/json-ld";

export const metadata: Metadata = {
  title: "Resume",
  description: `Resume of ${OWNER.name} — ${OWNER.title}. Education, experience, and skills.`,
  alternates: { canonical: "/resume" },
  openGraph: {
    title: `Resume — ${OWNER.name}`,
    description: `Resume of ${OWNER.name}.`,
    url: "/resume",
  },
};

export default function ResumePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Person",
          name: OWNER.name,
          jobTitle: OWNER.title,
          email: OWNER.email,
          telephone: OWNER.phone,
          address: {
            "@type": "PostalAddress",
            addressLocality: OWNER.location.city,
            addressCountry: OWNER.location.countryCode,
          },
          alumniOf: EDUCATION.map((e) => ({
            "@type": "EducationalOrganization",
            name: e.institution,
          })),
          hasOccupation: {
            "@type": "Occupation",
            name: OWNER.title,
            skills: Object.values(SKILLS).flat().join(", "),
          },
        }}
      />

      <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-center gap-4">
          <img
            src={OWNER.avatarUrl}
            alt={OWNER.name}
            className="h-16 w-16 rounded-xl object-cover shadow-lg shadow-blue-500/30"
          />
          <SectionHeader
            eyebrow="Resume"
            title={OWNER.name}
            description={OWNER.title}
            className="mb-0"
          />
        </div>
        <a
          href={OWNER.resumeUrl}
          download
          className="btn-primary"
        >
          <Download className="h-4 w-4" />
          Download PDF
        </a>
      </div>

      <div className="mb-8 flex flex-wrap items-center gap-3 rounded-2xl border border-border bg-card/40 px-4 py-3 text-sm text-foreground">
        <a href={`mailto:${OWNER.email}`} className="flex items-center gap-1.5 hover:text-blue-400">
          <Mail className="h-3.5 w-3.5" /> {OWNER.email}
        </a>
        <span className="text-slate-700">|</span>
        <span className="flex items-center gap-1.5">
          <Phone className="h-3.5 w-3.5" /> {OWNER.phone}
        </span>
        <span className="text-slate-700">|</span>
        <span className="flex items-center gap-1.5">
          <MapPin className="h-3.5 w-3.5" /> {OWNER.location.city}, {OWNER.location.country}
        </span>
        <span className="text-slate-700">|</span>
        <a href={OWNER.social.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-blue-400">
          <Github className="h-3.5 w-3.5" /> GitHub
        </a>
        <span className="text-slate-700">|</span>
        <a href={OWNER.social.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-blue-400">
          <Linkedin className="h-3.5 w-3.5" /> LinkedIn
        </a>
      </div>

      <Section title="Summary">
        <p className="text-base leading-relaxed text-foreground">{OWNER.bio}</p>
      </Section>

      <Section title="Experience">
        <div className="space-y-5">
          {EXPERIENCE.map((job) => (
            <article key={job.id}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-base font-semibold text-foreground">{job.title}</h3>
                <span className="text-xs font-medium text-muted-foreground">
                  {job.startDate} — {job.endDate ?? "Present"}
                </span>
              </div>
              <p className="text-sm font-medium text-blue-400">
                {job.company} &middot; {job.location}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-foreground">{job.description}</p>
              {job.highlights.length > 0 ? (
                <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                  {job.highlights.map((h, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-blue-400" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </article>
          ))}
        </div>
      </Section>

      <Section title="Education">
        <div className="space-y-4">
          {EDUCATION.map((edu) => (
            <article key={edu.id}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-base font-semibold text-foreground">{edu.degree}</h3>
                <span className="text-xs font-medium text-muted-foreground">
                  {edu.startYear} — {edu.endYear ?? "Present"}
                </span>
              </div>
              <p className="text-sm font-medium text-blue-400">{edu.institution}</p>
              {edu.description ? (
                <p className="mt-1 text-sm text-muted-foreground">{edu.description}</p>
              ) : null}
            </article>
          ))}
        </div>
      </Section>

      <Section title="Skills">
        <div className="space-y-3 text-sm">
          {Object.entries(SKILLS).map(([category, skills]) => (
            <div key={category} className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                {category}:
              </span>
              <span className="text-foreground">{skills.join(" · ")}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Languages">
        <div className="flex flex-wrap gap-2">
          {OWNER && (
            <span className="rounded-md border border-border bg-card/50 px-2.5 py-1 text-xs text-foreground">
              <Globe className="mr-1 inline h-3 w-3" /> English — Native
            </span>
          )}
          {EDUCATION.length > 0 && (
            <span className="rounded-md border border-border bg-card/50 px-2.5 py-1 text-xs text-foreground">
              <Globe className="mr-1 inline h-3 w-3" /> Urdu — Native
            </span>
          )}
        </div>
      </Section>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10 border-t border-border/60 pt-6">
      <h2 className="text-sm font-semibold uppercase tracking-wider text-blue-400">
        {title}
      </h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}
