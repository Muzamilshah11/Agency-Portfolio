import type { Metadata } from "next";
import { AGENCY } from "@/data/owner";
import { JsonLd } from "@/components/shared/json-ld";
import { ServicesClient } from "@/app/_components/services-client";

export const metadata: Metadata = {
  title: "Services",
  description: "AI chatbots, web development, e-commerce, automation, and custom digital solutions by ExpertMind OS.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Services — ExpertMind OS",
    description: "From AI chatbots to e-commerce platforms — we build digital solutions that drive results.",
    url: "/services",
  },
};

export default function ServicesPage() {
  const allServices = AGENCY.serviceCategories.flatMap((c) => c.services) as Array<{ title: string; description: string }>;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "ExpertMind OS Services",
          description: AGENCY.description,
          provider: {
            "@type": "Organization",
            name: AGENCY.name,
            founder: { "@type": "Person", name: AGENCY.founder },
          },
          itemListElement: allServices.map((s, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: {
              "@type": "Service",
              name: s.title,
              description: s.description,
            },
          })),
        }}
      />
      <ServicesClient />
    </>
  );
}
