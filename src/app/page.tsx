import type { Metadata } from "next";
import { OWNER, AGENCY } from "@/data/owner";
import { SITE_CONFIG } from "@/lib/constants";
import { JsonLd } from "@/components/shared/json-ld";
import { HomeClient } from "@/app/_components/home-client";

export const metadata: Metadata = {
  title: `${AGENCY.name} — ${AGENCY.tagline}`,
  description: AGENCY.description,
  alternates: { canonical: "/" },
  openGraph: {
    title: `${AGENCY.name} — Digital Agency by ${OWNER.name}`,
    description: AGENCY.description,
    url: "/",
    type: "website",
  },
};

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Organization",
          name: AGENCY.name,
          description: AGENCY.description,
          url: SITE_CONFIG.url,
          email: AGENCY.email,
          founder: {
            "@type": "Person",
            name: OWNER.name,
            jobTitle: OWNER.title,
          },
          knowsAbout: [
            "AI Chatbots",
            "Web Development",
            "E-Commerce",
            "Automation",
            "Artificial Intelligence",
            "Machine Learning",
          ],
        }}
      />
      <HomeClient />
    </>
  );
}
