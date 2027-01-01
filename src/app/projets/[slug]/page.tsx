import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ExternalLink,
  FileText,
  Info,
} from "lucide-react";
import { content } from "@/content";
import type { ProjectLink } from "@/content/types";
import Reveal from "@/components/ui/Reveal";
import StatusPill from "@/components/ui/StatusPill";
import ProjectBlueprint from "@/components/ui/ProjectBlueprint";
import ArchitectureFlow from "@/components/ui/ArchitectureFlow";
import CtaBand from "@/components/ui/CtaBand";
import { GithubIcon } from "@/components/ui/BrandIcons";

const { projects, projectsPage } = content;
const labels = projectsPage.detail;

interface ProjectPageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export function generateMetadata({ params }: ProjectPageProps): Metadata {
  const project = projects.find((item) => item.slug === params.slug);
  if (!project) return { title: "Projet introuvable" };

  const description = project.seoDescription ?? project.summary;
  return {
    title: `${project.name} — ${project.category}`,
    description,
    alternates: { canonical: `/projets/${project.slug}` },
    openGraph: {
      title: `${project.name} — ${project.category} | Basr Hicham`,
      description,
      url: `/projets/${project.slug}`,
      images: project.visual.src ? [{ url: project.visual.src, alt: project.visual.alt }] : undefined,
    },
  };
}

function linkIcon(kind: ProjectLink["kind"]) {
  if (kind === "code") return <GithubIcon size={15} aria-hidden="true" />;
  if (kind === "case-study") return <FileText size={15} aria-hidden="true" />;
  return <ExternalLink size={15} aria-hidden="true" />;
}

function SectionTitle({ number, title }: { number: string; title: string }) {
  return (
    <div className="flex items-baseline gap-4">
      <span className="font-mono text-[11px] tracking-[0.14em] text-cyan">{number}</span>
      <h2 className="text-[clamp(1.7rem,3vw,2.25rem)] font-medium leading-tight tracking-[-0.04em] text-white">
        {title}
      </h2>
    </div>
  );
}

const summaryLinks = [
  { id: "contexte", label: labels.context },
  { id: "solution", label: labels.solution },
  { id: "architecture", label: labels.architecture },
  { id: "defis", label: labels.challenges },
  { id: "resultats", label: labels.results },
  { id: "limites", label: labels.limits },
];

export default function ProjectDetailPage({ params }: ProjectPageProps) {
  const index = projects.findIndex((item) => item.slug === params.slug);
  if (index === -1) notFound();

  const project = projects[index];
  const nextProject = projects[(index + 1) % projects.length];
  const { visual } = project;
  const displayUrl = project.links.find((link) => link.kind === "live")?.href?.replace(/^https?:\/\//, "").replace(/\/$/, "");

  return (
    <>
      <article>
        <header className="bg-glow-hero relative overflow-hidden border-b border-white/[0.07] pb-14 pt-32 md:pb-20 md:pt-40">
          <div
            className="bg-blueprint absolute inset-0 opacity-45 [mask-image:linear-gradient(to_bottom,black,transparent_92%)]"
            aria-hidden="true"
          />
          <div className="container-page relative">
            <Link
              href="/projets"
              className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-mist transition-colors hover:text-cyan"
            >
              <ArrowLeft size={13} aria-hidden="true" />
              {labels.breadcrumb}
            </Link>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <StatusPill status={project.status} />
              <span className="font-mono text-[10px] uppercase tracking-[0.17em] text-mist-dim">
                {project.category}
              </span>
              <span className="h-1 w-1 rounded-full bg-white/25" aria-hidden="true" />
              <span className="font-mono text-[10px] uppercase tracking-[0.17em] text-mist-dim">
                {project.period}
              </span>
            </div>

            <h1 className="mt-6 max-w-5xl text-[clamp(2.8rem,7vw,6rem)] font-medium leading-[0.92] tracking-[-0.06em] text-white">
              {project.name}
            </h1>
            <p className="mt-6 max-w-3xl font-serif text-[clamp(1.5rem,2.8vw,2.2rem)] font-normal italic leading-[1.15] text-cyan">
              {project.tagline}
            </p>
            <p className="mt-6 max-w-3xl text-[1.0625rem] leading-relaxed text-mist md:text-lg">
              {project.summary}
            </p>

            {project.links.length > 0 ? (
              <div className="mt-8 flex flex-wrap gap-3">
                {project.links.map((link, linkIndex) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`btn ${linkIndex === 0 && link.kind === "live" ? "btn-primary" : "btn-ghost"}`}
                  >
                    {linkIcon(link.kind)}
                    {link.label}
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                ))}
              </div>
            ) : null}

            <Reveal className="mt-12">
              {visual.src ? (
                <figure>
                  <div className="overflow-hidden rounded-[1.4rem] border border-white/12 bg-panel shadow-[0_40px_100px_-45px_rgba(0,0,0,0.9)]">
                    <div className="flex h-10 items-center gap-3 border-b border-white/[0.07] bg-panel-2 px-4">
                      <span className="flex gap-1.5" aria-hidden="true">
                        <span className="h-2 w-2 rounded-full bg-white/15" />
                        <span className="h-2 w-2 rounded-full bg-white/15" />
                        <span className="h-2 w-2 rounded-full bg-cyan/60" />
                      </span>
                      <span className="mx-auto flex h-6 max-w-[70%] items-center truncate rounded-md border border-white/[0.06] bg-night/60 px-3 font-mono text-[10px] text-mist-dim">
                        {displayUrl ?? project.name}
                      </span>
                      <span className="w-8" aria-hidden="true" />
                    </div>
                    <div className="relative aspect-[16/10] w-full">
                      <Image
                        src={visual.src}
                        alt={visual.alt ?? project.name}
                        fill
                        priority
                        quality={86}
                        sizes="(min-width: 1240px) 1144px, 100vw"
                        className="object-cover object-top"
                      />
                    </div>
                  </div>
                  {visual.caption ? (
                    <figcaption className="mt-3 text-xs leading-relaxed text-mist-dim">
                      {visual.caption}
                    </figcaption>
                  ) : null}
                  {visual.disclaimer ? (
                    <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber/20 bg-amber/[0.05] px-4 py-3 text-[13px] leading-relaxed text-amber/90">
                      <Info size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
                      <p>{visual.disclaimer}</p>
                    </div>
                  ) : null}
                </figure>
              ) : visual.blueprint ? (
                <figure>
                  <ProjectBlueprint blueprint={visual.blueprint} />
                  {visual.caption ? (
                    <figcaption className="mt-3 text-xs leading-relaxed text-mist-dim">
                      {visual.caption}
                    </figcaption>
                  ) : null}
                </figure>
              ) : null}
            </Reveal>
          </div>
        </header>

        <div className="section-pad relative">
          <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-12">
            <aside className="order-1 lg:order-2 lg:col-span-4">
              <div className="space-y-4 lg:sticky lg:top-28">
                <div className="card-dark p-6">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-mist-dim">
                    Fiche projet
                  </span>
                  <dl className="mt-5 space-y-5">
                    <div>
                      <dt className="font-mono text-[9px] uppercase tracking-[0.16em] text-mist-dim">
                        {labels.maturity}
                      </dt>
                      <dd className="mt-2">
                        <StatusPill status={project.status} />
                        <p className="mt-2.5 text-[13px] leading-relaxed text-white/85">{project.maturity}</p>
                      </dd>
                    </div>
                    <div className="border-t border-white/[0.07] pt-5">
                      <dt className="font-mono text-[9px] uppercase tracking-[0.16em] text-mist-dim">
                        {labels.role}
                      </dt>
                      <dd className="mt-2 text-[13px] leading-relaxed text-white/85">{project.role}</dd>
                    </div>
                    <div className="border-t border-white/[0.07] pt-5">
                      <dt className="font-mono text-[9px] uppercase tracking-[0.16em] text-mist-dim">
                        {labels.period}
                      </dt>
                      <dd className="mt-2 text-[13px] text-white/85">{project.period}</dd>
                    </div>
                    <div className="border-t border-white/[0.07] pt-5">
                      <dt className="font-mono text-[9px] uppercase tracking-[0.16em] text-mist-dim">
                        {labels.stack}
                      </dt>
                      <dd className="mt-3 flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                          <span key={tech} className="chip">
                            {tech}
                          </span>
                        ))}
                      </dd>
                    </div>
                    <div className="border-t border-white/[0.07] pt-5">
                      <dt className="font-mono text-[9px] uppercase tracking-[0.16em] text-mist-dim">
                        {labels.links}
                      </dt>
                      <dd className="mt-3 space-y-2.5">
                        {project.links.length > 0 ? (
                          project.links.map((link) => (
                            <a
                              key={link.href}
                              href={link.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="group flex items-start gap-2 text-[13px] font-medium leading-snug text-white transition-colors hover:text-cyan"
                            >
                              <span className="mt-0.5 shrink-0 text-cyan">{linkIcon(link.kind)}</span>
                              <span className="link-underline">{link.label}</span>
                            </a>
                          ))
                        ) : (
                          <span className="text-[13px] leading-relaxed text-mist">{labels.noLinks}</span>
                        )}
                      </dd>
                    </div>
                  </dl>
                </div>

                <nav className="card-dark hidden p-5 lg:block" aria-label="Sommaire de la fiche">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-mist-dim">
                    {labels.summary}
                  </span>
                  <ul className="mt-4 space-y-1">
                    {summaryLinks.map((item, itemIndex) => (
                      <li key={item.id}>
                        <a
                          href={`#${item.id}`}
                          className="flex items-center gap-3 rounded-lg px-2 py-2 text-[13px] text-mist transition-colors hover:bg-white/[0.035] hover:text-white"
                        >
                          <span className="font-mono text-[9px] tracking-[0.1em] text-cyan">
                            {String(itemIndex + 1).padStart(2, "0")}
                          </span>
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>
            </aside>

            <div className="order-2 space-y-16 lg:order-1 lg:col-span-8 lg:space-y-20">
              <section id="contexte" className="scroll-mt-28">
                <SectionTitle number="01" title={labels.context} />
                <div className="prose-editorial mt-6 max-w-3xl">
                  {project.context.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </section>

              <section id="solution" className="scroll-mt-28 border-t border-white/[0.08] pt-10">
                <SectionTitle number="02" title={labels.solution} />
                <div className="mt-6 max-w-3xl rounded-r-xl border-l-2 border-cyan bg-cyan/[0.045] px-5 py-4">
                  <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-cyan">
                    Objectif
                  </span>
                  <p className="mt-2 text-[15px] leading-relaxed text-white/90">{project.objective}</p>
                </div>
                <div className="prose-editorial mt-6 max-w-3xl">
                  {project.solution.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>

                <h3 className="mt-10 font-mono text-[10px] uppercase tracking-[0.18em] text-mist-dim">
                  {labels.features}
                </h3>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {project.features.map((feature, featureIndex) => (
                    <div key={feature.title} className="card-dark p-5 md:p-6">
                      <span className="font-mono text-[10px] tracking-[0.12em] text-cyan">
                        {String(featureIndex + 1).padStart(2, "0")}
                      </span>
                      <h4 className="mt-3 text-base font-medium tracking-[-0.02em] text-white">
                        {feature.title}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-mist">{feature.description}</p>
                    </div>
                  ))}
                </div>
              </section>

              <section id="architecture" className="scroll-mt-28 border-t border-white/[0.08] pt-10">
                <SectionTitle number="03" title={labels.architecture} />
                <p className="prose-editorial mt-6 max-w-3xl text-[1.0625rem] leading-[1.8] text-[#c8d0de]">
                  {project.architectureIntro}
                </p>
                <div className="mt-7">
                  <ArchitectureFlow layers={project.architecture} />
                </div>
              </section>

              <section id="defis" className="scroll-mt-28 border-t border-white/[0.08] pt-10">
                <SectionTitle number="04" title={labels.challenges} />
                <div className="mt-7 space-y-4">
                  {project.challenges.map((item, challengeIndex) => (
                    <div key={item.challenge} className="card-dark p-6 md:p-7">
                      <div className="flex items-start gap-4">
                        <span className="mt-0.5 font-mono text-[10px] tracking-[0.12em] text-cyan">
                          {String(challengeIndex + 1).padStart(2, "0")}
                        </span>
                        <div>
                          <h3 className="text-base font-medium leading-snug tracking-[-0.02em] text-white md:text-lg">
                            {item.challenge}
                          </h3>
                          <div className="mt-3 flex items-start gap-3 border-t border-white/[0.07] pt-3">
                            <ArrowRight size={14} className="mt-1 shrink-0 text-cyan" aria-hidden="true" />
                            <p className="text-[15px] leading-relaxed text-mist">{item.response}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section id="resultats" className="scroll-mt-28 border-t border-white/[0.08] pt-10">
                <SectionTitle number="05" title={labels.results} />
                <div className="mt-7 grid grid-cols-2 gap-px overflow-hidden rounded-[1.25rem] border border-white/10 bg-white/10 lg:grid-cols-4">
                  {project.metrics.map((metric) => (
                    <div key={metric.label} className="bg-panel p-5 md:p-6">
                      <p className="text-[clamp(1.7rem,3vw,2.4rem)] font-medium leading-none tracking-[-0.045em] text-white">
                        {metric.value}
                      </p>
                      <p className="mt-3 text-sm font-medium leading-snug text-white/90">{metric.label}</p>
                      <p className="mt-2 text-xs leading-relaxed text-mist-dim">{metric.note}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-5 flex items-start gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5">
                  <Check size={16} className="mt-0.5 shrink-0 text-mint" aria-hidden="true" />
                  <div>
                    <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-mist-dim">
                      {labels.sourceNote}
                    </span>
                    <p className="mt-1.5 text-sm leading-relaxed text-white/80">{project.verification}</p>
                  </div>
                </div>
              </section>

              <section id="limites" className="scroll-mt-28 border-t border-white/[0.08] pt-10">
                <SectionTitle number="06" title={labels.limits} />
                <div className="mt-7 rounded-[1.25rem] border border-amber/20 bg-amber/[0.035] p-6 md:p-7">
                  <div className="flex items-center gap-2.5 text-amber">
                    <AlertTriangle size={16} aria-hidden="true" />
                    <span className="font-mono text-[10px] uppercase tracking-[0.17em]">
                      Ce qui n’est pas revendiqué
                    </span>
                  </div>
                  <ul className="mt-5 space-y-3.5">
                    {project.limits.map((limit) => (
                      <li key={limit} className="flex items-start gap-3 text-[15px] leading-relaxed text-white/80">
                        <span className="mt-[0.6rem] h-1 w-1 shrink-0 rounded-full bg-amber" aria-hidden="true" />
                        <span>{limit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {project.disclaimer ? (
                  <div className="mt-4 rounded-2xl border border-white/12 bg-panel p-5">
                    <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-mist-dim">
                      {labels.disclaimer}
                    </span>
                    <p className="mt-2 text-sm leading-relaxed text-white/85">{project.disclaimer}</p>
                  </div>
                ) : null}
              </section>
            </div>
          </div>
        </div>

        <div className="border-t border-white/[0.07]">
          <div className="container-page py-12 md:py-16">
            <Link
              href={`/projets/${nextProject.slug}`}
              className="group flex flex-col gap-5 rounded-[1.4rem] border border-white/10 bg-panel p-7 transition-colors hover:border-cyan/35 md:flex-row md:items-center md:justify-between md:p-9"
            >
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-mist-dim">
                  {labels.next}
                </span>
                <p className="mt-3 text-[clamp(1.8rem,3.5vw,2.75rem)] font-medium leading-none tracking-[-0.045em] text-white transition-colors group-hover:text-cyan">
                  {nextProject.name}
                </p>
                <p className="mt-2.5 text-sm text-mist">
                  {nextProject.category} · {nextProject.period}
                </p>
              </div>
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/15 text-white transition-all group-hover:border-cyan group-hover:bg-cyan group-hover:text-ink">
                <ArrowRight size={19} aria-hidden="true" />
              </span>
            </Link>
          </div>
        </div>
      </article>

      <CtaBand
        eyebrow="Et votre produit ?"
        title={labels.ctaTitle}
        text={labels.ctaText}
        primary={{ label: labels.ctaButton, href: "/contact" }}
        secondary={{ label: labels.allProjects, href: "/projets" }}
      />
    </>
  );
}
