"use client";

import Link from "next/link";
import { Bot, Zap, ShoppingCart, Building2, FileText, Code2, Smartphone, Shield, Sparkles, ArrowRight } from "lucide-react";
import { AGENCY } from "@/data/owner";
import { motion } from "framer-motion";
import { SectionHeader } from "@/components/shared/section-header";

const ICON_MAP: Record<string, typeof Bot> = {
  Bot, Zap, ShoppingCart, Building2, FileText, Code2, Smartphone, Shield, User: Smartphone,
};

const cardVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.4, ease: "easeOut" } },
};

export function ServicesClient() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <SectionHeader
          eyebrow="Services"
          title="What We Build"
          description="AI chatbots, automation, websites, e-commerce, and more — tailored to your business."
        />
      </motion.div>

      <div className="mt-12 space-y-16">
        {AGENCY.serviceCategories.map((category, catIdx) => (
          <motion.section
            key={category.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: catIdx * 0.12 }}
          >
            <motion.div
              className="mb-6"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: catIdx * 0.12 + 0.1 }}
            >
              <h2 className="text-2xl font-bold text-foreground">{category.name}</h2>
              <p className="mt-1 text-muted-foreground">{category.description}</p>
            </motion.div>

            <motion.div
              className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
              variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
            >
              {category.services.map((service) => {
                const Icon = ICON_MAP[service.icon] ?? Sparkles;
                return (
                  <motion.article
                    key={service.slug}
                    id={service.slug}
                    variants={cardVariants}
                    whileHover={{ y: -5, transition: { duration: 0.2 } }}
                    className="group flex flex-col gap-3 rounded-2xl border border-border bg-card/40 p-5 transition-all hover:border-border hover:bg-accent/50 hover:shadow-lg hover:shadow-blue-500/5"
                  >
                    <div className="flex items-start justify-between">
                      <span className="rounded-lg bg-muted p-2 text-blue-400"><Icon className="h-5 w-5" /></span>
                      <motion.span
                        className="text-xs font-semibold text-muted-foreground"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                      >
                        {String(service.order).padStart(2, "0")}
                      </motion.span>
                    </div>
                    <h3 className="text-lg font-semibold text-foreground">{service.title}</h3>
                    <p className="text-sm text-muted-foreground">{service.description}</p>
                    {service.features.length > 0 ? (
                      <ul className="mt-auto space-y-1 text-xs text-muted-foreground">
                        {service.features.map((f, fi) => (
                          <motion.li
                            key={f}
                            initial={{ opacity: 0, x: -8 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 + fi * 0.05 }}
                            className="flex items-center gap-1.5"
                          >
                            <span className="h-1 w-1 rounded-full bg-blue-400" /> {f}
                          </motion.li>
                        ))}
                      </ul>
                    ) : null}
                  </motion.article>
                );
              })}
            </motion.div>
          </motion.section>
        ))}
      </div>

      <motion.section
        className="mt-16 rounded-2xl border border-border bg-gradient-to-br from-slate-900/60 to-slate-950 p-8 text-center"
        initial={{ opacity: 0, y: 40, scale: 0.95 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <motion.h2
          className="text-2xl font-bold text-foreground"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
        >
          Ready to start your project?
        </motion.h2>
        <motion.p
          className="mx-auto mt-3 max-w-md text-sm text-muted-foreground"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.25 }}
        >
          Tell us about your goals. We&apos;ll reply within 24 hours with a tailored proposal.
        </motion.p>
        <motion.div
          className="mt-6 flex flex-wrap items-center justify-center gap-3"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.35 }}
        >
          <Link href="/get-quote">
            <motion.span className="btn-primary inline-flex items-center gap-1.5" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
              Get a free quote <ArrowRight className="h-4 w-4" />
            </motion.span>
          </Link>
          <Link href="/contact">
            <motion.span className="btn-ghost inline-flex items-center gap-1.5" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
              Send a message
            </motion.span>
          </Link>
        </motion.div>
      </motion.section>
    </div>
  );
}
