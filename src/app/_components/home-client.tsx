"use client";

import Link from "next/link";
import { ArrowRight, Bot, Zap, Sparkles, Cpu, ShoppingCart, Building2, Smartphone, Code2, MessageCircle, FileText, Shield, Folder } from "lucide-react";
import { AGENCY, STATS, PROJECTS } from "@/data/owner";
import { REPOS_BY_CATEGORY, type Repo } from "@/data/repos";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ParticleBg } from "@/components/shared/particle-bg";
import { AnimatedCounter } from "@/components/shared/animated-counter";
import { useTypewriter } from "@/hooks/use-typewriter";

const featuredProjects = PROJECTS.filter((p) => p.featured).slice(0, 3);

const categoryIcons: Record<string, typeof Bot> = {
  Bot, Zap, User: Smartphone, ShoppingCart, Building2, FileText, Code2, Smartphone, Shield,
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.4, ease: "easeOut" } },
};

function FadeInSection({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function BentoCard({
  title, subtitle, icon: Icon, gradient, className = "",
}: {
  title: string; subtitle: string; icon: React.ComponentType<{ className?: string }>;
  gradient: string; className?: string;
}) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 20, scale: 0.9 },
        visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: "easeOut" } },
      }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className={`group relative overflow-hidden rounded-2xl border border-border bg-card/40 p-4 sm:p-5 ${className}`}
    >
      <div
        className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-50 transition-opacity group-hover:opacity-80`}
        aria-hidden="true"
      />
      <div className="relative">
        <Icon className="h-5 w-5 text-blue-400" />
        <p className="mt-3 text-sm font-semibold text-foreground">{title}</p>
        <p className="text-xs text-muted-foreground">{subtitle}</p>
      </div>
    </motion.div>
  );
}

function BentoGrid() {
  return (
    <motion.div
      className="grid grid-cols-2 gap-3 sm:gap-4"
      variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
      initial="hidden"
      animate="visible"
    >
      <BentoCard title="AI Chatbots" subtitle="Custom, intelligent assistants" icon={Bot} gradient="from-blue-500/20 to-cyan-500/10" className="col-span-2" />
      <BentoCard title="Web Dev" subtitle="Portfolio to e-commerce" icon={Code2} gradient="from-purple-500/20 to-pink-500/10" />
      <BentoCard title="Automation" subtitle="Workflow & process" icon={Zap} gradient="from-amber-500/20 to-orange-500/10" />
      <BentoCard title="40+ Shipped" subtitle="Projects delivered" icon={Sparkles} gradient="from-emerald-500/20 to-teal-500/10" className="col-span-2" />
    </motion.div>
  );
}

export function HomeClient() {
  const { displayed, cursor } = useTypewriter({
    text: AGENCY.tagline,
    speed: 50,
    delay: 600,
  });

  return (
    <>
      <ParticleBg />
      <div className="relative">
        <section className="relative overflow-hidden">
          <div className="hero-orb hero-orb--1" aria-hidden="true" />
          <div className="hero-orb hero-orb--2" aria-hidden="true" />
          <div className="hero-orb hero-orb--3" aria-hidden="true" />

          <div className="gradient-mesh relative mx-auto max-w-7xl px-4 pb-16 pt-16 sm:px-6 sm:pt-20 lg:px-8 lg:pt-24">
            <div className="grid items-start gap-8 lg:grid-cols-12">
              <motion.div
                className="lg:col-span-7 relative z-10"
                initial="hidden"
                animate="visible"
                variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.2 } } }}
              >
                <motion.span
                  variants={itemVariants}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card/50 px-3 py-1 text-xs font-medium text-muted-foreground"
                >
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
                  </span>
                  Open for new projects
                </motion.span>

                <motion.h1
                  variants={itemVariants}
                  className="mt-6 text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl"
                >
                  {AGENCY.name}
                  <br />
                  <span className="text-gradient">
                    {displayed}
                    <span className={`inline-block w-[3px] h-[0.9em] ml-1 rounded-full bg-blue-400 align-middle transition-opacity ${cursor ? "opacity-100" : "opacity-0"}`} />
                  </span>
                </motion.h1>

                <motion.p variants={itemVariants} className="mt-4 text-lg text-blue-400/80 sm:text-xl">
                  {AGENCY.description}
                </motion.p>

                <motion.div variants={itemVariants} className="mt-8 flex flex-wrap items-center gap-3">
                  <Link href="/services">
                    <motion.span className="btn-primary inline-flex items-center gap-1.5" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                      Our Services <ArrowRight className="h-4 w-4" />
                    </motion.span>
                  </Link>
                  <Link href="/contact">
                    <motion.span className="btn-ghost inline-flex items-center gap-1.5" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                      <MessageCircle className="h-4 w-4" /> Get a free quote
                    </motion.span>
                  </Link>
                </motion.div>

                <motion.dl variants={itemVariants} className="mt-12 grid grid-cols-3 gap-4 border-t border-border/60 pt-8 sm:max-w-md">
                  <StatWithCounter label="Clients" value={STATS.clientsServed} />
                  <StatWithCounter label="Projects" value={STATS.projectsShipped} />
                  <StatWithCounter label="Services" value={AGENCY.serviceCategories.reduce((acc, cat) => acc + cat.services.length, 0)} />
                </motion.dl>
              </motion.div>

              <motion.div
                className="lg:col-span-5 relative z-10"
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, ease: "easeOut", delay: 0.3 }}
              >
                <BentoGrid />
              </motion.div>
            </div>
          </div>
        </section>

        <FadeInSection>
          <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
            <motion.div
              className="mb-10"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-2xl font-bold text-foreground">Our Services</h2>
              <p className="mt-2 text-muted-foreground">From AI chatbots to e-commerce platforms — we build digital solutions that drive results.</p>
            </motion.div>

            <div className="space-y-12">
              {AGENCY.serviceCategories.map((category, catIdx) => (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: catIdx * 0.15 }}
                >
                  <div className="mb-6">
                    <h3 className="text-lg font-semibold text-foreground">{category.name}</h3>
                    <p className="text-sm text-muted-foreground">{category.description}</p>
                  </div>
                  <motion.div
                    className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
                    variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                  >
                    {category.services.map((service) => {
                      const Icon = categoryIcons[service.icon as keyof typeof categoryIcons] ?? Sparkles;
                      return (
                        <motion.div key={service.slug} variants={cardVariants}>
                          <Link
                            href={`/services#${service.slug}`}
                            className="group flex h-full flex-col gap-3 rounded-2xl border border-border bg-card/40 p-5 transition-all hover:border-border hover:bg-accent/50 hover:shadow-lg hover:shadow-blue-500/5"
                          >
                            <div className="flex items-start justify-between">
                              <span className="rounded-lg bg-muted p-2 text-blue-400"><Icon className="h-4 w-4" /></span>
                              <ArrowRight className="h-4 w-4 text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:text-blue-400" />
                            </div>
                            <h3 className="text-base font-semibold text-foreground">{service.title}</h3>
                            <p className="line-clamp-2 text-sm text-muted-foreground">{service.description}</p>
                            <div className="mt-auto flex flex-wrap gap-1.5">
                              {service.features.slice(0, 3).map((f) => (
                                <span key={f} className="rounded-md border border-border bg-background/50 px-2 py-0.5 text-[10px] font-medium text-muted-foreground">{f}</span>
                              ))}
                            </div>
                          </Link>
                        </motion.div>
                      );
                    })}
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </section>
        </FadeInSection>

        <FadeInSection>
          <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
            <motion.div
              className="mb-6 flex items-end justify-between"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div>
                <h2 className="text-xl font-semibold text-foreground">Featured Work</h2>
                <p className="mt-1 text-sm text-muted-foreground">Selected projects from our portfolio.</p>
              </div>
              <Link href="/projects" className="group inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-blue-400">
                All projects <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </motion.div>

            <motion.div
              className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
              variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
            >
              {featuredProjects.map((project) => (
                <motion.div key={project.id} variants={cardVariants}>
                  <Link
                    href={`/projects#${project.slug}`}
                    className="group flex h-full flex-col gap-3 rounded-2xl border border-border bg-card/40 p-5 transition-all hover:border-border hover:bg-accent/50 hover:shadow-lg hover:shadow-blue-500/5"
                  >
                    <div className="flex items-start justify-between">
                      <span className="rounded-lg bg-muted p-2 text-blue-400"><Cpu className="h-4 w-4" /></span>
                      <ArrowRight className="h-4 w-4 text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:text-blue-400" />
                    </div>
                    <h3 className="text-base font-semibold text-foreground">{project.title}</h3>
                    <p className="line-clamp-2 text-sm text-muted-foreground">{project.description}</p>
                    <div className="mt-auto flex flex-wrap gap-1.5">
                      {project.technologies.slice(0, 3).map((t) => (
                        <span key={t} className="rounded-md border border-border bg-background/50 px-2 py-0.5 text-[10px] font-medium text-muted-foreground">{t}</span>
                      ))}
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </section>
        </FadeInSection>

        <FadeInSection>
          <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
            <motion.div
              className="mb-6 flex items-end justify-between"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div>
                <h2 className="text-xl font-semibold text-foreground">Repository Index</h2>
                <p className="mt-1 text-sm text-muted-foreground">Every project, package, and experiment — organized by category.</p>
              </div>
              <Link href="/repos" className="group inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-blue-400">
                Browse all <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </motion.div>

            <div className="grid gap-4 sm:grid-cols-3">
              {(Object.entries(REPOS_BY_CATEGORY) as [string, { title: string; description: string; repos: Repo[] }][]).map(([key, category], idx) => (
                <motion.div
                  key={key}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                >
                  <Link
                    href={`/repos#${key}`}
                    className="group flex h-full flex-col gap-3 rounded-2xl border border-border bg-card/40 p-5 transition-all hover:border-border hover:bg-accent/50 hover:shadow-lg hover:shadow-blue-500/5"
                  >
                    <div className="flex items-start justify-between">
                      <span className="rounded-lg bg-muted p-2 text-blue-400"><Folder className="h-4 w-4" /></span>
                      <span className="rounded-full border border-border bg-background/50 px-2 py-0.5 text-xs font-medium text-muted-foreground">
                        {category.repos.length}
                      </span>
                    </div>
                    <h3 className="text-base font-semibold text-foreground">{category.title}</h3>
                    <p className="line-clamp-2 text-sm text-muted-foreground">{category.description}</p>
                    <div className="mt-auto flex flex-wrap gap-1.5">
                      {category.repos.slice(0, 3).map((r: Repo) => (
                        <span key={r.name} className="rounded-md border border-border bg-background/50 px-2 py-0.5 text-[10px] font-medium text-muted-foreground">{r.name}</span>
                      ))}
                      {category.repos.length > 3 && (
                        <span className="rounded-md border border-border bg-background/50 px-2 py-0.5 text-[10px] font-medium text-muted-foreground">+{category.repos.length - 3}</span>
                      )}
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </section>
        </FadeInSection>
      </div>
    </>
  );
}

function StatWithCounter({ label, value }: { label: string; value: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 16 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      <dt className="text-xs uppercase tracking-wider text-muted-foreground">{label}</dt>
      <dd className="mt-1 text-2xl font-bold text-foreground">
        <AnimatedCounter target={value} suffix="+" />
      </dd>
    </motion.div>
  );
}
