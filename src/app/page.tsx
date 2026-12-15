import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  Download,
  Play,
} from "lucide-react";
import { LinkedinIcon } from "@/components/ui/BrandIcons";
import { content } from "@/content";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import ProjectCard from "@/components/ui/ProjectCard";
import StatusPill from "@/components/ui/StatusPill";
import CtaBand from "@/components/ui/CtaBand";

const { site, home, featuredProjects, methodPage } = content;

export const metadata: Metadata = {
  title: { absolute: site.seo.title },
  description: site.seo.description,
  alternates: { canonical: "/" },
};

function HomeHero() {
  const hero = site.hero;

  return (
    <section className="bg-glow-hero relative overflow-hidden border-b border-white/[0.07]">
      <div
        className="bg-blueprint absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_80%_70%_at_50%_40%,black,transparent)]"
        aria-hidden="true"
      />
      <div className="container-page relative grid items-center gap-14 pb-20 pt-32 md:pt-40 lg:min-h-[calc(100svh-4rem)] lg:grid-cols-12 lg:gap-8 lg:pb-24 lg:pt-36">
        <div className="lg:col-span-7">
          <span className="eyebrow animate-rise" style={{ "--d": "80ms" } as CSSProperties}>
            {hero.eyebrow}
          </span>

          <h1
            className="animate-rise mt-7 text-[clamp(4.1rem,11.5vw,8.7rem)] leading-[0.82] tracking-[-0.065em]"
            style={{ "--d": "160ms" } as CSSProperties}
          >
            <span className="block font-medium text-white">{hero.titleTop}</span>
            <span className="block pl-[0.02em] font-serif text-[1.03em] font-normal italic leading-[0.86] tracking-[-0.035em] text-cyan">
              {hero.titleBottom}
            </span>
          </h1>

          <div
            className="animate-rise mt-8 max-w-2xl border-l border-cyan/50 pl-5"
            style={{ "--d": "260ms" } as CSSProperties}
          >
            <p className="text-lg font-medium tracking-[-0.015em] text-white md:text-xl">
              {hero.role}
            </p>
            <p className="mt-4 text-[1.05rem] leading-relaxed text-white/80 md:text-lg">
              « {hero.quote} »
            </p>
          </div>

          <p
            className="animate-rise mt-5 max-w-xl text-[15px] leading-relaxed text-mist md:text-base"
            style={{ "--d": "340ms" } as CSSProperties}
          >
            {hero.intro}
          </p>

          <div
            className="animate-rise mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
            style={{ "--d": "420ms" } as CSSProperties}
          >
            <Link href={hero.primaryCta.href} className="btn btn-primary">
              {hero.primaryCta.label}
              <ArrowDown size={16} aria-hidden="true" />
            </Link>
            <a href={hero.secondaryCta.href} download className="btn btn-ghost">
              <Download size={16} aria-hidden="true" />
              {hero.secondaryCta.label}
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-2 py-3 text-sm font-medium text-mist transition-colors hover:text-white"
            >
              <LinkedinIcon size={15} aria-hidden="true" />
              LinkedIn
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          </div>

          <div
            className="animate-rise mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[10px] uppercase tracking-[0.16em] text-mist-dim"
            style={{ "--d": "500ms" } as CSSProperties}
          >
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan" aria-hidden="true" />
              Applications IA · Agents intelligents · Full-stack
            </span>
            <span className="hidden h-3 w-px bg-white/15 sm:block" aria-hidden="true" />
            <span>De l’idée à la production</span>
          </div>
        </div>

        <div className="relative lg:col-span-5">
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 hidden aspect-square w-[132%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.055] md:block"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 hidden aspect-square w-[164%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/[0.045] md:block"
            aria-hidden="true"
          />

          <div
            className="animate-rise relative mx-auto max-w-[480px] lg:max-w-none"
            style={{ "--d": "360ms" } as CSSProperties}
          >
            <div className="animate-float-soft card-dark relative overflow-hidden p-5 shadow-[0_40px_100px_-40px_rgba(0,0,0,0.9)] md:p-6">
              <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] pb-4">
                <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-mist">
                  <span className="flex gap-1.5" aria-hidden="true">
                    <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
                    <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan/80" />
                  </span>
                  {hero.system.file}
                </div>
                <span className="inline-flex items-center gap-2 rounded-full border border-mint/25 bg-mint/[0.07] px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.15em] text-mint">
                  <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-mint" aria-hidden="true" />
                  {hero.system.badge}
                </span>
              </div>

              <div className="relative mt-6 overflow-hidden rounded-xl border border-white/[0.08] bg-night/60 p-5 md:p-6">
                <div
                  className="absolute -right-10 -top-12 h-40 w-40 rounded-full bg-cyan/10 blur-3xl"
                  aria-hidden="true"
                />
                <span className="relative font-mono text-[9px] uppercase tracking-[0.2em] text-mist-dim">
                  Règle d’architecture
                </span>
                <p className="relative mt-3 font-serif text-[2rem] font-normal italic leading-[1.04] tracking-[-0.02em] text-white md:text-[2.25rem]">
                  {hero.system.principle}
                </p>
                <p className="relative mt-4 text-[13px] leading-relaxed text-mist">
                  {hero.system.principleNote}
                </p>
              </div>

              <ol className="mt-5 space-y-1">
                {hero.system.nodes.map((node) => (
                  <li
                    key={node.step}
                    className="group flex items-center gap-3 rounded-lg px-1 py-2.5 transition-colors hover:bg-white/[0.025] md:gap-4"
                  >
                    <span className="font-mono text-[10px] tracking-[0.1em] text-cyan">{node.step}</span>
                    <span className="w-[4.5rem] shrink-0 font-mono text-[10px] uppercase tracking-[0.15em] text-mist-dim">
                      {node.label}
                    </span>
                    <span className="flex-1 text-[13px] leading-snug text-white/90">{node.value}</span>
                    <ArrowRight
                      size={13}
                      className="shrink-0 text-mist-dim transition-transform group-hover:translate-x-0.5 group-hover:text-cyan"
                      aria-hidden="true"
                    />
                  </li>
                ))}
              </ol>

              <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/[0.08] pt-4 font-mono text-[10px] text-mist-dim">
                <span className="truncate">{hero.system.url}</span>
                <span className="inline-flex shrink-0 items-center gap-1.5 text-mist">
                  <Check size={11} className="text-mint" aria-hidden="true" />
                  Vérifié le 15.12.2026
                </span>
              </div>
            </div>

          </div>
        </div>
      </div>

      <div className="container-page relative border-t border-white/[0.07]">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 py-5 font-mono text-[10px] uppercase tracking-[0.17em] text-mist-dim">
          <span className="text-mist">Stack de prédilection</span>
          {home.stackLine.map((item, index) => (
            <span key={item} className="inline-flex items-center gap-6">
              {index > 0 ? <span className="hidden h-1 w-1 rounded-full bg-white/20 sm:block" aria-hidden="true" /> : null}
              <span>{item}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function PositioningSection() {
  const { positioning } = home;

  return (
    <section className="section-pad relative overflow-hidden">
      <div className="bg-glow-soft pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="container-page relative">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-6">
            <SectionHeading eyebrow={positioning.eyebrow} title={positioning.title} />
          </Reveal>
          <Reveal delay={120} className="lg:col-span-5 lg:col-start-8">
            <p className="text-xl font-medium leading-[1.45] tracking-[-0.02em] text-white md:text-[1.4rem]">
              {positioning.lead}
            </p>
            <div className="prose-editorial mt-5">
              {positioning.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="mt-16 grid border-t border-white/10 md:grid-cols-3 md:mt-20">
          {positioning.pillars.map((pillar, index) => (
            <Reveal
              key={pillar.number}
              delay={index * 100}
              className={`border-b border-white/10 py-8 md:border-b-0 md:py-9 ${
                index > 0 ? "md:border-l md:border-white/10 md:pl-8" : ""
              } ${index < positioning.pillars.length - 1 ? "md:pr-8" : ""}`}
            >
              <div className="flex items-baseline gap-4">
                <span className="font-serif text-2xl italic text-cyan">{pillar.number}</span>
                <h3 className="text-xl font-medium tracking-[-0.025em] text-white">{pillar.title}</h3>
              </div>
              <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-mist">{pillar.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProofBand() {
  const { proof } = home;

  return (
    <section className="paper-section section-pad relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.45] [background-image:linear-gradient(rgba(8,11,18,0.055)_1px,transparent_1px),linear-gradient(90deg,rgba(8,11,18,0.055)_1px,transparent_1px)] [background-size:56px_56px]"
        aria-hidden="true"
      />
      <div className="container-page relative">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <SectionHeading eyebrow={proof.eyebrow} title={proof.title} light />
          </Reveal>
          <Reveal delay={120}>
            <p className="max-w-sm text-sm leading-relaxed text-[#4d586c] md:text-right">{proof.note}</p>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-2 border-t border-ink/15 lg:grid-cols-4">
          {proof.metrics.map((metric, index) => (
            <Reveal
              key={metric.label}
              delay={index * 80}
              className={`border-b border-ink/15 py-7 lg:border-b-0 lg:py-9 ${
                index % 2 === 1 ? "border-l border-ink/15 pl-5 lg:pl-8" : ""
              } ${index >= 2 ? "lg:border-t-0" : ""} ${
                index === 2 ? "lg:border-l lg:border-ink/15 lg:pl-8" : ""
              } ${index === 1 ? "lg:pr-8" : ""} ${index === 3 ? "border-l border-ink/15 pl-5 lg:pr-0" : ""}`}
            >
              <p className="text-[clamp(2.7rem,5.2vw,4.4rem)] font-medium leading-none tracking-[-0.055em] text-ink">
                {metric.value}
              </p>
              <p className="mt-3 text-sm font-medium text-ink">{metric.label}</p>
              <p className="mt-2 max-w-[15rem] text-[13px] leading-relaxed text-[#586478]">{metric.note}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturedProjectsSection() {
  const [lead, ...rest] = featuredProjects;
  const { projects } = home;

  return (
    <section className="section-pad relative">
      <div className="container-page">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <SectionHeading eyebrow={projects.eyebrow} title={projects.title} intro={projects.intro} />
          </Reveal>
          <Reveal delay={120} className="shrink-0">
            <Link href="/projets" className="btn-link">
              {projects.cta}
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>

        {lead ? (
          <Reveal className="mt-14">
            <Link
              href={`/projets/${lead.slug}`}
              className="group grid overflow-hidden rounded-[1.6rem] border border-white/10 bg-panel transition-all duration-300 hover:border-cyan/35 hover:shadow-[0_30px_80px_-45px_rgba(99,227,241,0.35)] lg:grid-cols-12"
            >
              <div className="relative min-h-[280px] overflow-hidden border-b border-white/[0.07] lg:col-span-7 lg:min-h-[440px] lg:border-b-0 lg:border-r">
                {lead.visual.src ? (
                  <Image
                    src={lead.visual.src}
                    alt={lead.visual.alt ?? lead.name}
                    fill
                    priority
                    sizes="(min-width: 1024px) 720px, 100vw"
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                  />
                ) : null}
                <div className="absolute left-5 top-5">
                  <StatusPill status={lead.status} />
                </div>
              </div>
              <div className="flex flex-col p-7 md:p-9 lg:col-span-5 lg:p-10">
                <div className="flex items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.16em] text-mist-dim">
                  <span>{lead.category}</span>
                  <span>{lead.period}</span>
                </div>
                <h3 className="mt-4 text-[clamp(2.1rem,3.6vw,3rem)] font-medium leading-none tracking-[-0.045em] text-white transition-colors group-hover:text-cyan">
                  {lead.name}
                </h3>
                <p className="mt-5 text-[15px] leading-relaxed text-mist">{lead.summary}</p>

                <div className="mt-7 grid grid-cols-3 gap-4 border-y border-white/[0.08] py-5">
                  {lead.metrics.slice(0, 3).map((metric) => (
                    <div key={metric.label}>
                      <p className="text-xl font-medium tracking-[-0.03em] text-white md:text-2xl">
                        {metric.value}
                      </p>
                      <p className="mt-1 text-[11px] leading-snug text-mist-dim">{metric.label}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {lead.stack.slice(0, 5).map((tech) => (
                    <span key={tech} className="chip">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-auto flex items-center justify-between pt-7">
                  <span className="text-sm font-medium text-white transition-colors group-hover:text-cyan">
                    Lire l’étude de cas
                  </span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/12 text-white transition-all duration-300 group-hover:border-cyan group-hover:bg-cyan group-hover:text-ink">
                    <ArrowUpRight size={17} aria-hidden="true" />
                  </span>
                </div>
              </div>
            </Link>
          </Reveal>
        ) : null}

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {rest.map((project, index) => (
            <Reveal key={project.slug} delay={index * 100}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function AudiovisualTeaser() {
  const teaser = home.audiovisualTeaser;
  const { visual } = teaser;

  return (
    <section className="relative overflow-hidden border-y border-white/[0.07] bg-night-2">
      <div className="container-page grid items-center gap-14 py-20 md:py-28 lg:grid-cols-12 lg:gap-8">
        <Reveal className="order-2 lg:order-1 lg:col-span-5">
          <div className="relative mx-auto w-full max-w-[460px]">
            <div
              className="absolute -inset-4 rounded-[2rem] border border-white/[0.06]"
              aria-hidden="true"
            />
            <div className="relative overflow-hidden rounded-[1.6rem] border border-white/10 bg-[#070d1a] p-6 shadow-[0_40px_100px_-40px_rgba(0,0,0,0.95)] md:p-8">
              <div className="bg-blueprint absolute inset-0 opacity-70" aria-hidden="true" />
              <div
                className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-cyan/10 blur-3xl"
                aria-hidden="true"
              />
              <div className="relative flex items-center justify-between gap-3">
                <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-cyan">
                  {visual.code}
                </span>
                <span className="rounded-full border border-mint/25 bg-mint/[0.07] px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-mint">
                  {visual.badge}
                </span>
              </div>

              <div className="relative mt-16 md:mt-20">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-mist-dim">
                  {visual.overline}
                </span>
                <p className="mt-3 text-[clamp(2.4rem,5vw,3.6rem)] font-medium leading-[0.95] tracking-[-0.055em] text-white">
                  {visual.title}
                </p>
                <p className="mt-2 font-serif text-[clamp(1.7rem,3.4vw,2.4rem)] italic leading-[1.05] text-cyan">
                  {visual.accent}
                </p>
              </div>

              <div className="relative mt-10 grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10">
                {visual.stats.map((stat) => (
                  <div key={stat.label} className="bg-[#070d1a]/95 px-3 py-3.5">
                    <p className="text-xl font-medium leading-none tracking-[-0.035em] text-white md:text-2xl">
                      {stat.value}
                    </p>
                    <p className="mt-1.5 text-[10px] leading-snug text-mist-dim">{stat.label}</p>
                  </div>
                ))}
              </div>

              <div className="relative mt-5 flex items-center justify-between gap-3 border-t border-white/[0.08] pt-4 font-mono text-[9px] uppercase tracking-[0.16em] text-mist-dim">
                <span>Tournage · Réalisation · Prise de son</span>
                <span className="inline-flex items-center gap-2 text-white">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-cyan text-ink">
                    <Play size={11} fill="currentColor" aria-hidden="true" />
                  </span>
                  Vidéo
                </span>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={120} className="order-1 lg:order-2 lg:col-span-6 lg:col-start-7">
          <span className="eyebrow">{teaser.eyebrow}</span>
          <h2 className="mt-5 max-w-2xl text-[clamp(2rem,4.2vw,3.5rem)] font-medium leading-[1.04] tracking-[-0.045em] text-white">
            {teaser.title}
          </h2>
          <p className="mt-6 max-w-xl text-[1.0625rem] leading-relaxed text-mist">{teaser.text}</p>

          <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[10px] uppercase tracking-[0.16em] text-mist-dim">
            <span>Reportage terrain</span>
            <span className="text-white/20">/</span>
            <span>Habitat inclusif</span>
            <span className="text-white/20">/</span>
            <span>Chessy</span>
          </div>

          <div className="mt-8">
            <Link href="/audiovisuel" className="btn-link">
              {teaser.cta}
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function MethodTeaser() {
  const { methodTeaser } = home;

  return (
    <section className="section-pad relative overflow-hidden">
      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-5">
            <SectionHeading eyebrow={methodTeaser.eyebrow} title={methodTeaser.title} />
            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-mist">
              {methodPage.intro.paragraphs[0]}
            </p>
            <Link href="/methode" className="btn-link mt-8">
              {methodTeaser.cta}
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </Reveal>

          <div className="lg:col-span-6 lg:col-start-7">
            <div className="grid gap-px overflow-hidden rounded-[1.25rem] border border-white/10 bg-white/10 sm:grid-cols-2">
              {methodTeaser.steps.map((step, index) => (
                <Reveal
                  key={step.number}
                  delay={index * 80}
                  className="bg-panel p-6 transition-colors duration-300 hover:bg-panel-2 md:p-7"
                >
                  <span className="font-mono text-[10px] tracking-[0.16em] text-cyan">{step.number}</span>
                  <h3 className="mt-5 text-xl font-medium tracking-[-0.03em] text-white">{step.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-mist">{step.text}</p>
                </Reveal>
              ))}
            </div>
            <div className="mt-4 flex items-center justify-between gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.02] px-5 py-4">
              <p className="text-[13px] leading-relaxed text-mist">
                Développement assisté par agents, toujours encadré par des spécifications, des branches et des tests.
              </p>
              <span className="hidden shrink-0 font-mono text-[10px] uppercase tracking-[0.16em] text-cyan sm:block">
                OpenCode · AGENTS.md
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  const cta = home.contactCta;

  return (
    <>
      <HomeHero />
      <PositioningSection />
      <ProofBand />
      <FeaturedProjectsSection />
      <AudiovisualTeaser />
      <MethodTeaser />
      <CtaBand
        eyebrow={cta.eyebrow}
        title={cta.title}
        accent={cta.titleAccent}
        text={cta.text}
        primary={{ label: cta.primary, href: "/contact" }}
        secondary={{ label: cta.secondary, href: site.cvUrl }}
      />
    </>
  );
}
