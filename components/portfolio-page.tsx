"use client";

import { motion } from "framer-motion";
import {
  ArrowDownToLine,
  ArrowUp,
  CheckCircle2,
  ExternalLink,
  Github,
  Mail,
  Send,
  TerminalSquare
} from "lucide-react";
import { FormEvent, useMemo, useState } from "react";
import { Section } from "@/components/section";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  aboutAreas,
  contactActions,
  experiences,
  interests,
  projects,
  siteConfig,
  skillGroups,
  timeline
} from "@/lib/site-data";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 }
};

export function PortfolioPage() {
  const [formStatus, setFormStatus] = useState("");
  const focusLine = useMemo(() => siteConfig.focus.join(" / "), []);
  const marqueeSkills = useMemo(
    () => skillGroups.flatMap((group) => group.items),
    []
  );

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    setFormStatus(`${name || "Your"} message is ready. Connect this form to your preferred mail endpoint on deployment.`);
    event.currentTarget.reset();
  }

  return (
    <main id="home">
      <section className="section-shell flex min-h-screen flex-col justify-center gap-12 pb-20 pt-28">
        <motion.div
          className="grid gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:items-center"
          initial="hidden"
          animate="visible"
          transition={{ staggerChildren: 0.12 }}
        >
          <div className="flex flex-col gap-7">
            <motion.p variants={fadeUp} className="text-sm font-medium uppercase tracking-[0.28em] text-emerald-300">
              {focusLine}
            </motion.p>
            <motion.div variants={fadeUp} className="space-y-5">
              <h1 className="text-balance text-5xl font-semibold tracking-tight text-zinc-50 sm:text-7xl lg:text-8xl">
                {siteConfig.displayName}
              </h1>
              <p className="max-w-2xl text-xl text-zinc-300 sm:text-2xl">{siteConfig.role}</p>
              <p className="max-w-2xl text-base leading-8 text-zinc-400 sm:text-lg">{siteConfig.description}</p>
            </motion.div>
            <motion.div variants={fadeUp} className="flex flex-col gap-3 sm:flex-row">
              <Button asChild>
                <a href="#projects">
                  <TerminalSquare className="h-4 w-4" />
                  View Projects
                </a>
              </Button>
              <Button asChild variant="secondary">
                <a href="/resumefinal2.pdf" download="Harshit-Deora-Resume.pdf">
                  <ArrowDownToLine className="h-4 w-4" />
                  Download Resume
                </a>
              </Button>
              <Button asChild variant="ghost">
                <a href="#contact">
                  <Mail className="h-4 w-4" />
                  Contact Me
                </a>
              </Button>
            </motion.div>
          </div>
          <motion.div
            variants={fadeUp}
            className="relative overflow-hidden rounded-lg border border-zinc-800 bg-zinc-950/65 p-5 shadow-2xl shadow-sky-950/20"
          >
            <div className="mb-5 flex items-center gap-2 border-b border-zinc-800 pb-4">
              <span className="h-3 w-3 rounded-full bg-red-400" />
              <span className="h-3 w-3 rounded-full bg-amber-300" />
              <span className="h-3 w-3 rounded-full bg-emerald-400" />
              <span className="ml-3 text-xs uppercase tracking-[0.24em] text-zinc-500">focus / stack</span>
            </div>
            <div className="rounded-xl border border-zinc-800 bg-black/35 p-4 shadow-[0_0_20px_rgba(56,189,248,0.04)] font-mono text-[13px] leading-6 text-zinc-200 sm:text-sm">
              <p className="m-0 text-sky-300">const focus = {'{'}</p>
              <p className="m-0 pl-3 text-zinc-200">builds: ['distributed systems', 'RAG pipelines', 'full-stack products'],</p>
              <p className="m-0 pl-3 text-zinc-200">style: ['reliable', 'observable', 'production-minded'],</p>
              <p className="m-0 pl-3 text-zinc-200">current: 'AI & Data Science @ IIT Jodhpur'</p>
              <p className="m-0 text-sky-300">{'};'}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {['LLM pipelines', 'Fast APIs', 'System design', 'Observability'].map((item) => (
                  <span key={item} className="rounded-full border border-zinc-800 bg-zinc-900/80 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-zinc-200 sm:text-[11px]">
                    {item}
                  </span>
                ))}
              </div>
            </div>
            <div className="mt-8 grid grid-cols-3 gap-3">
              {['Systems', 'Backend', 'AI'].map((item) => (
                <div
                  key={item}
                  className="flex min-h-11 items-center justify-center rounded-md border border-zinc-800 bg-black/35 px-2 py-2 text-center text-[11px] leading-tight text-zinc-300 sm:text-xs"
                >
                  {item}
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </section>

      <Section id="about" eyebrow="About" title="Engineering AI systems with product discipline.">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="rounded-lg border border-zinc-800 bg-zinc-950/55 p-6">
            <p className="text-lg leading-8 text-zinc-300">
              I am pursuing B.Tech in Artificial Intelligence and Data Science at IIT Jodhpur, where I focus on turning strong engineering fundamentals into production-ready software. My work sits at the intersection of full stack product development, backend systems, and applied AI, with an emphasis on clean interfaces, scalable architecture, and reliable execution.
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {aboutAreas.map((area) => {
                const Icon = area.icon;
                return (
                  <div key={area.label} className="flex items-center gap-3 rounded-md border border-zinc-800 bg-black/30 p-4">
                    <Icon className="h-5 w-5 text-sky-300" />
                    <span className="text-sm text-zinc-200">{area.label}</span>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="relative overflow-hidden rounded-lg border border-zinc-800 bg-zinc-950/55 p-6">
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(16,185,129,0.08),transparent_42%),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-size-[auto,56px_56px]" />
            <div className="relative flex items-center justify-between gap-4">
              <h3 className="text-lg font-semibold text-zinc-50">Timeline</h3>
              <span className="rounded-md border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs text-emerald-200">
                2024 - 2026
              </span>
            </div>
            <div className="relative mt-7 grid gap-5">
              <span className="absolute bottom-6 left-10.75 top-6 w-px bg-linear-to-b from-emerald-300/20 via-emerald-300/60 to-sky-300/20" />
              {timeline.map((item) => (
                <div key={item.year} className="relative grid grid-cols-[88px_1fr] gap-5">
                  <span className="relative z-10 flex h-11 items-center justify-center rounded-md border border-emerald-400/35 bg-emerald-400/10 text-sm font-semibold text-emerald-200 shadow-[0_0_24px_rgba(16,185,129,0.12)]">
                    {item.year}
                  </span>
                  <div className="rounded-md border border-zinc-800/80 bg-black/25 p-4">
                    <p className="font-medium text-zinc-100">{item.label}</p>
                    <p className="mt-2 text-sm leading-6 text-zinc-400">{item.detail}</p>
                  </div>
                </div>
              ))}
              <div className="rounded-md border border-sky-400/20 bg-sky-400/10 p-4 text-sm leading-6 text-sky-100">
                Direction: build deeper distributed systems and AI products that are usable, observable, and reliable.
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section id="experience" eyebrow="Experience" title="Research and production work with shipped outcomes.">
        <div className="grid gap-5 md:grid-cols-2">
          {experiences.map((experience) => {
            const Icon = experience.icon;
            return (
              <article key={experience.company} className="rounded-lg border border-zinc-800 bg-zinc-950/55 p-6">
                <div className="mb-5 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-2xl font-semibold text-zinc-50">{experience.company}</h3>
                    <p className="mt-1 text-zinc-400">{experience.role}</p>
                  </div>
                  <Icon className="h-6 w-6 text-sky-300" />
                </div>
                <ul className="grid gap-3">
                  {experience.highlights.map((highlight) => (
                    <li key={highlight} className="flex gap-3 text-sm text-zinc-300">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
                      {highlight}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap gap-2">
                  {experience.tech.map((tech) => (
                    <span key={tech} className="inline-flex h-7 items-center rounded-md bg-zinc-900 px-2.5 text-xs text-zinc-300">
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </Section>

      <Section id="projects" eyebrow="Featured Projects" title="Systems, AI platforms, and data-intensive applications.">
        <div className="grid gap-5">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <article key={project.title} className="rounded-lg border border-zinc-800 bg-zinc-950/60 p-6">
                <div className="grid gap-6 lg:grid-cols-[1fr_0.72fr]">
                  <div>
                    <div className="mb-5 flex flex-wrap items-center gap-3">
                      <span className="rounded-md border border-sky-400/30 bg-sky-400/10 px-3 py-1 text-xs font-semibold text-sky-200">
                        0{index + 1}
                      </span>
                      <span className="text-sm text-zinc-400">{project.category}</span>
                    </div>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="text-2xl font-semibold text-zinc-50">{project.title}</h3>
                        <p className="mt-1 text-lg text-zinc-300">{project.subtitle}</p>
                      </div>
                      <Icon className="h-7 w-7 shrink-0 text-emerald-300" />
                    </div>
                    <p className="mt-5 max-w-3xl leading-7 text-zinc-400">{project.description}</p>
                    <Button asChild className="mt-6" variant="secondary" size="sm">
                      <a href={project.href} target="_blank" rel="noreferrer">
                        <Github className="h-4 w-4" />
                        GitHub
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </Button>
                  </div>
                  <div className="grid gap-5">
                    <div>
                      <h4 className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-zinc-500">Highlights</h4>
                      <ul className="grid gap-2">
                        {project.highlights.map((highlight) => (
                          <li key={highlight} className="flex gap-3 text-sm text-zinc-300">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-300" />
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    </div>
                    {project.metrics.length ? (
                      <div className="grid gap-2 sm:grid-cols-2">
                        {project.metrics.map((metric) => (
                          <div key={metric} className="rounded-md border border-zinc-800 bg-black/30 p-3 text-sm text-zinc-200">
                            {metric}
                          </div>
                        ))}
                      </div>
                    ) : null}
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech) => (
                        <span key={tech} className="inline-flex h-7 items-center rounded-md bg-zinc-900 px-2.5 text-xs text-zinc-300">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </Section>

      <Section id="skills" eyebrow="Skills" title="A practical stack for building and operating intelligent software.">
        <div className="overflow-hidden rounded-lg border border-zinc-800 bg-zinc-950/55 py-3">
          <div className="skills-marquee flex w-max gap-3 text-base font-semibold text-zinc-200">
            {[...marqueeSkills, ...marqueeSkills].map((skill, index) => (
              <span
                key={`${skill}-${index}`}
                className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-black/35 px-5 py-3 shadow-[0_0_18px_rgba(56,189,248,0.04)]"
              >
                <span className="text-sky-300">✦</span>
                {skill}
              </span>
            ))}
          </div>
        </div>
      </Section>

      <Section id="education" eyebrow="Education" title="Academic foundation in AI and data science.">
        <div className="grid gap-5 md:grid-cols-[1fr_0.7fr]">
          <div className="rounded-lg border border-zinc-800 bg-zinc-950/55 p-6">
            <p className="text-sm uppercase tracking-[0.22em] text-sky-300">IIT Jodhpur</p>
            <h3 className="mt-3 text-3xl font-semibold text-zinc-50">B.Tech, Artificial Intelligence and Data Science</h3>
          </div>
          <div className="rounded-lg border border-emerald-400/30 bg-emerald-400/10 p-6">
            <p className="text-sm uppercase tracking-[0.22em] text-emerald-200">CGPA</p>
            <p className="mt-3 text-5xl font-semibold text-zinc-50">8.50</p>
          </div>
        </div>
      </Section>

      <Section id="interests" eyebrow="Interests" title="Problems I keep coming back to.">
        <div className="flex flex-wrap gap-3">
          {interests.map((interest) => (
            <span key={interest} className="rounded-md border border-zinc-800 bg-zinc-950/55 px-4 py-3 text-zinc-200">
              {interest}
            </span>
          ))}
        </div>
      </Section>

      <Section id="contact" eyebrow="Contact" title="Reach out for engineering, research, or product-building conversations.">
        <div className="grid gap-8 lg:grid-cols-[0.92fr_1.08fr]">
          <div className="rounded-lg border border-zinc-800 bg-zinc-950/55 p-6">
            <h3 className="text-xl font-semibold text-zinc-50">Profiles</h3>
            <div className="mt-6 grid gap-3">
              {contactActions.map((action) => {
                const Icon = action.icon;
                return (
                  <a
                    key={action.label}
                    href={action.href}
                    target={action.href.startsWith("http") ? "_blank" : undefined}
                    rel={action.href.startsWith("http") ? "noreferrer" : undefined}
                    className="flex items-center justify-between rounded-md border border-zinc-800 bg-black/25 p-4 text-zinc-200 transition hover:border-sky-400/60"
                  >
                    <span className="flex items-center gap-3">
                      <Icon className="h-5 w-5 text-sky-300" />
                      {action.label}
                    </span>
                    <ExternalLink className="h-4 w-4 text-zinc-500" />
                  </a>
                );
              })}
            </div>
          </div>
          <form onSubmit={handleSubmit} className="rounded-lg border border-zinc-800 bg-zinc-950/55 p-6">
            <div className="grid gap-5">
              <label className="grid gap-2 text-sm text-zinc-300">
                Name
                <Input name="name" required autoComplete="name" />
              </label>
              <label className="grid gap-2 text-sm text-zinc-300">
                Email
                <Input name="email" type="email" required autoComplete="email" />
              </label>
              <label className="grid gap-2 text-sm text-zinc-300">
                Message
                <Textarea name="message" required />
              </label>
              <Button type="submit" className="w-full sm:w-fit">
                <Send className="h-4 w-4" />
                Send Message
              </Button>
              {formStatus ? <p className="text-sm text-emerald-200">{formStatus}</p> : null}
            </div>
          </form>
        </div>
      </Section>

      <footer className="section-shell flex flex-col gap-5 border-t border-zinc-800 py-10 text-sm text-zinc-400 sm:flex-row sm:items-center sm:justify-between">
        <p>Crafted with Next.js, TypeScript, and curiosity.</p>
        <Button asChild variant="secondary" size="sm">
          <a href="#home">
            <ArrowUp className="h-4 w-4" />
            Back To Top
          </a>
        </Button>
      </footer>
    </main>
  );
}
