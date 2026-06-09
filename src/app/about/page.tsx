import type { Metadata } from "next";
import { OWNER, AGENCY } from "@/data/owner";
import { JsonLd } from "@/components/shared/json-ld";
import { AboutClient } from "@/app/_components/about-client";

export const metadata: Metadata = {
  title: "About",
  description: `ExpertMind OS — a digital agency by ${OWNER.name}. We build AI chatbots, websites, and automation solutions.`,
  alternates: { canonical: "/about" },
  openGraph: {
    title: `About ${AGENCY.name}`,
    description: `Digital agency by ${OWNER.name}. AI chatbots, web development, and automation.`,
    url: "/about",
  },
};

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: `About ${AGENCY.name}`,
          description: AGENCY.description,
          url: "/about",
          mainEntity: [
            {
              "@type": "Organization",
              name: AGENCY.name,
              founder: { "@type": "Person", name: OWNER.name },
            },
            {
              "@type": "Person",
              name: OWNER.name,
              jobTitle: OWNER.title,
            },
          ],
        }}
      />
      <AboutClient />
    </>
  );
}
