import type { Metadata } from "next";
import { Mail, Phone, MapPin, Github, Linkedin, Twitter, Youtube, MessageCircle, Clock } from "lucide-react";
import { OWNER } from "@/data/owner";
import { SectionHeader } from "@/components/shared/section-header";
import { ContactForm } from "@/components/portfolio/contact-form";
import { JsonLd } from "@/components/shared/json-ld";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch for project inquiries, partnerships, or just to say hi.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact",
    description: "Get in touch for project inquiries.",
    url: "/contact",
  },
};

const SOCIALS = [
  { name: "Email", href: OWNER.social.email, icon: Mail, handle: OWNER.email },
  { name: "GitHub", href: OWNER.social.github, icon: Github, handle: "@muzammil-shah" },
  { name: "LinkedIn", href: OWNER.social.linkedin, icon: Linkedin, handle: "Muzamil Shah" },
  { name: "Twitter / X", href: OWNER.social.twitter, icon: Twitter, handle: "@muzammil_shah" },
  { name: "YouTube", href: OWNER.social.youtube, icon: Youtube, handle: "@muzammil-shah" },
] as const;

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: "Contact",
          url: "/contact",
          mainEntity: {
            "@type": "Person",
            name: OWNER.name,
            email: OWNER.email,
            telephone: OWNER.phone,
          },
        }}
      />

      <SectionHeader
        eyebrow="Contact"
        title="Let's work together"
        description="For project inquiries, partnerships, speaking, or just to say hi."
      />

      <div className="mt-8 grid gap-8 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <div className="rounded-2xl border border-border bg-card/40 p-6 sm:p-8">
            <h2 className="text-base font-semibold text-foreground">Send a message</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Fill the form and I&apos;ll get back to you within 24 hours.
            </p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
        </div>

        <aside className="space-y-4 lg:col-span-2">
          <div className="rounded-2xl border border-border bg-card/40 p-5">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Direct
            </h2>
            <ul className="mt-3 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 flex-shrink-0 text-blue-400" />
                <a href={`mailto:${OWNER.email}`} className="text-foreground hover:text-blue-400">
                  {OWNER.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 flex-shrink-0 text-blue-400" />
                <span className="text-foreground">{OWNER.phone}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-blue-400" />
                <span className="text-foreground">
                  {OWNER.location.city}, {OWNER.location.country}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 flex-shrink-0 text-blue-400" />
                <span className="text-foreground">
                  Mon — Fri, 09:00 — 18:00 PKT
                </span>
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-border bg-card/40 p-5">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Social
            </h2>
            <ul className="mt-3 space-y-2.5 text-sm">
              {SOCIALS.map((s) => {
                const Icon = s.icon;
                return (
                  <li key={s.name}>
                    <a
                      href={s.href}
                      target={s.name === "Email" ? undefined : "_blank"}
                      rel={s.name === "Email" ? undefined : "noopener noreferrer"}
                      className="group flex items-center gap-2.5 text-foreground transition-colors hover:text-blue-400"
                    >
                      <Icon className="h-4 w-4 flex-shrink-0" />
                      <span className="flex-1">{s.name}</span>
                      <span className="text-xs text-muted-foreground group-hover:text-blue-400/80">
                        {s.handle}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="rounded-2xl border border-border bg-card/40 p-5">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              <MessageCircle className="mr-1 inline h-3 w-3" />
              Prefer chat?
            </h2>
            <p className="mt-2 text-sm text-foreground">
              Open the ExpertMind AI assistant at the bottom-right corner for an instant reply in Urdu or English.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
