import Link from "next/link";
import { Github, Linkedin, Mail, Brain } from "lucide-react";
import { FOOTER_LINKS, SITE_CONFIG } from "@/lib/constants";

const socialIcons: Record<string, typeof Github> = {
  github: Github,
  linkedin: Linkedin,
  email: Mail,
};

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-24 border-t border-border/60 bg-background">
      <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-blue-500/40 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 shadow-lg shadow-blue-500/30">
                <Brain className="h-4 w-4 text-white" />
              </span>
              <span className="text-base font-semibold text-foreground">
                {SITE_CONFIG.name}
                <span className="text-blue-400">.</span>
              </span>
            </Link>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
              {SITE_CONFIG.tagline}
            </p>

            <div className="mt-6 flex items-center gap-2">
              {Object.entries(SITE_CONFIG.social).map(([key, href]) => {
                const Icon = socialIcons[key as keyof typeof socialIcons];
                if (!Icon) return null;
                const isMail = key === "email";
                return (
                  <a
                    key={key}
                    href={href}
                    target={isMail ? undefined : "_blank"}
                    rel={isMail ? undefined : "noopener noreferrer"}
                    aria-label={`${SITE_CONFIG.owner} on ${key}`}
                    className="rounded-xl p-2 text-muted-foreground transition-all hover:bg-accent hover:text-blue-400"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          <FooterColumn title="Portfolio" links={FOOTER_LINKS.portfolio} />
          <FooterColumn title="Services" links={FOOTER_LINKS.services} />
          <FooterColumn title="Platform" links={FOOTER_LINKS.platform} />
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border/60 pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>
            &copy; {year} {SITE_CONFIG.owner}. All rights reserved.
          </p>
          <p className="flex items-center gap-1.5">
            Built with
            <span className="text-blue-400">Next.js</span>
            <span aria-hidden="true">&middot;</span>
            <span className="text-blue-400">TypeScript</span>
            <span aria-hidden="true">&middot;</span>
            <span className="text-blue-400">Prisma</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: ReadonlyArray<{ href: string; label: string }>;
}) {
  return (
    <div>
      <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground">
        {title}
      </h3>
      <ul className="mt-3 space-y-2">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              className="text-sm text-muted-foreground transition-colors hover:text-blue-400"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
