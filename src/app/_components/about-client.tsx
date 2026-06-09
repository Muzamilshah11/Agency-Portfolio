"use client";

import { GraduationCap, Briefcase, Heart, Bot, Code2, Zap } from "lucide-react";
import { OWNER, AGENCY, EDUCATION, EXPERIENCE } from "@/data/owner";
import { SectionHeader } from "@/components/shared/section-header";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

function FadeInView({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, ease: "easeOut", delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function StatRow({ label, value }: { label: string; value: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  return (
    <motion.div
      ref={ref}
      className="flex items-center justify-between"
      initial={{ opacity: 0, x: -10 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.3 }}
    >
      <dt className="text-xs text-muted-foreground">{label}</dt>
      <motion.dd
        className="text-sm font-bold text-blue-400"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={isInView ? { opacity: 1, scale: 1 } : {}}
        transition={{ type: "spring", stiffness: 300, damping: 12, delay: 0.1 }}
      >
        {value}
      </motion.dd>
    </motion.div>
  );
}

export function AboutClient() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <SectionHeader
          eyebrow="About"
          title={`${AGENCY.name} — Digital Agency`}
          description="AI-powered solutions, built for modern businesses."
        />
      </motion.div>

      <motion.section
        className="mt-12 grid gap-8 lg:grid-cols-3"
        initial="hidden"
        animate="visible"
        variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } }}
      >
        <motion.div className="lg:col-span-2 space-y-4" variants={itemVariants}>
          <p className="text-lg leading-relaxed text-foreground">
            {AGENCY.name} is a digital agency founded by {OWNER.name}. We specialize in building AI
            chatbots, custom websites, workflow automation, and full-stack digital solutions — from
            portfolio and e-commerce sites to enterprise-grade web applications.
          </p>
          <p className="text-base leading-relaxed text-muted-foreground">
            Our approach combines cutting-edge AI with modern web development. Whether you need a
            stunning business website, an AI-powered customer support chatbot, or a complete automation
            pipeline, we deliver production-grade results — on time and on budget.
          </p>
          <motion.div
            className="mt-6 grid grid-cols-3 gap-4"
            variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
            initial="hidden"
            animate="visible"
          >
            {[
              { icon: Bot, label: "AI & Automation", desc: "Chatbots, RAG, agents" },
              { icon: Code2, label: "Web Development", desc: "Portfolio to e-commerce" },
              { icon: Zap, label: "Fast & Secure", desc: "95+ Lighthouse scores" },
            ].map(({ icon: Icon, label, desc }) => (
              <motion.div
                key={label}
                variants={{
                  hidden: { opacity: 0, y: 16, scale: 0.9 },
                  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.4 } },
                }}
                whileHover={{ y: -4, scale: 1.02, transition: { duration: 0.2 } }}
                className="rounded-xl border border-border bg-card/40 p-4 text-center"
              >
                <Icon className="mx-auto h-5 w-5 text-blue-400" />
                <p className="mt-2 text-xs font-semibold text-foreground">{label}</p>
                <p className="text-[10px] text-muted-foreground">{desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        <motion.aside variants={itemVariants} className="space-y-4">
          <motion.div
            className="rounded-2xl border border-border bg-card/40 p-5"
            whileHover={{ y: -3, transition: { duration: 0.2 } }}
          >
            <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Quick Stats</h2>
            <dl className="mt-4 space-y-3">
              {[
                { label: "Clients Served", value: "20+" },
                { label: "Projects Delivered", value: "40+" },
                { label: "Services", value: `${AGENCY.serviceCategories.reduce((acc, c) => acc + c.services.length, 0)}` },
              ].map(({ label, value }) => (
                <StatRow key={label} label={label} value={value} />
              ))}
            </dl>
          </motion.div>
        </motion.aside>
      </motion.section>

      <FadeInView className="mt-16 border-t border-border/60 pt-12">
        <motion.div
          className="flex items-center gap-4"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <motion.img
            src={OWNER.avatarUrl}
            alt={OWNER.name}
            className="h-16 w-16 rounded-xl object-cover shadow-lg shadow-blue-500/30"
            whileHover={{ scale: 1.05 }}
          />
          <div>
            <h2 className="text-xl font-bold text-foreground">About {OWNER.name}</h2>
            <p className="text-sm text-muted-foreground">Founder & Lead Developer</p>
          </div>
        </motion.div>

        <motion.div
          className="mt-6 grid gap-8 lg:grid-cols-3"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          <div className="lg:col-span-2 space-y-4">
            <p className="text-lg leading-relaxed text-foreground">{OWNER.bio}</p>
            <p className="text-base leading-relaxed text-muted-foreground">
              Based in {OWNER.location.city}, {OWNER.location.country}. Working with clients globally.
            </p>
          </div>
        </motion.div>
      </FadeInView>

      <FadeInView className="mt-16">
        <motion.div
          className="mb-6 flex items-center gap-2"
          initial={{ opacity: 0, x: -10 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          <Briefcase className="h-5 w-5 text-blue-400" />
          <h2 className="text-2xl font-bold text-foreground">Experience</h2>
        </motion.div>

        <ol className="relative space-y-6 border-l border-border pl-6 sm:pl-8">
          {EXPERIENCE.map((job, idx) => (
            <motion.li
              key={job.id}
              className="relative"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: idx * 0.12 }}
            >
              <motion.span
                className="absolute -left-[33px] flex h-6 w-6 items-center justify-center rounded-full border border-blue-500/30 bg-card"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 300, damping: 15, delay: idx * 0.12 + 0.1 }}
              >
                <span className="h-2 w-2 rounded-full bg-blue-400" />
              </motion.span>
              <motion.div
                className="rounded-2xl border border-border bg-card/40 p-5"
                whileHover={{ y: -3, transition: { duration: 0.2 } }}
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="text-base font-semibold text-foreground">{job.title}</h3>
                    <p className="text-sm text-muted-foreground">{job.company} &middot; {job.location}</p>
                  </div>
                  <span className="rounded-md border border-border bg-background/50 px-2 py-0.5 text-xs font-medium text-muted-foreground">
                    {formatDateRange(job.startDate, job.endDate)}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-foreground">{job.description}</p>
                {job.highlights.length > 0 ? (
                  <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
                    {job.highlights.map((h, i) => (
                      <motion.li
                        key={i}
                        className="flex gap-2"
                        initial={{ opacity: 0, x: -8 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 + i * 0.05 }}
                      >
                        <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-blue-400" />
                        <span>{h}</span>
                      </motion.li>
                    ))}
                  </ul>
                ) : null}
              </motion.div>
            </motion.li>
          ))}
        </ol>
      </FadeInView>

      <FadeInView className="mt-16">
        <motion.div
          className="mb-6 flex items-center gap-2"
          initial={{ opacity: 0, x: -10 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          <GraduationCap className="h-5 w-5 text-blue-400" />
          <h2 className="text-2xl font-bold text-foreground">Education</h2>
        </motion.div>
        <motion.div
          className="grid gap-4 sm:grid-cols-2"
          variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {EDUCATION.map((edu) => (
            <motion.div
              key={edu.id}
              variants={{
                hidden: { opacity: 0, y: 20, scale: 0.95 },
                visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.4, ease: "easeOut" } },
              }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="rounded-2xl border border-border bg-card/40 p-5"
            >
              <motion.span
                className="text-xs font-semibold uppercase tracking-wider text-blue-400"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                {edu.startYear} — {edu.endYear ?? "Present"}
              </motion.span>
              <h3 className="mt-2 text-base font-semibold text-foreground">{edu.degree}</h3>
              <p className="text-sm text-muted-foreground">{edu.institution} &middot; {edu.location}</p>
              {edu.description ? <p className="mt-3 text-sm text-foreground">{edu.description}</p> : null}
              {edu.highlights.length > 0 ? (
                <ul className="mt-3 space-y-1.5 text-xs text-muted-foreground">
                  {edu.highlights.map((h, i) => (
                    <motion.li
                      key={i}
                      className="flex gap-2"
                      initial={{ opacity: 0, x: -8 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + i * 0.05 }}
                    >
                      <Heart className="mt-0.5 h-3 w-3 flex-shrink-0 text-pink-400" />
                      <span>{h}</span>
                    </motion.li>
                  ))}
                </ul>
              ) : null}
            </motion.div>
          ))}
        </motion.div>
      </FadeInView>
    </div>
  );
}

function formatDateRange(start: string, end: string | null): string {
  const format = (d: string) => {
    if (d.length === 7) {
      const [year, month] = d.split("-");
      return new Date(Number(year), Number(month) - 1).toLocaleDateString("en-US", {
        month: "short",
        year: "numeric",
      });
    }
    return d;
  };
  return `${format(start)} — ${end ? format(end) : "Present"}`;
}
