import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Camera,
  Code2,
  Database,
  GraduationCap,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import { content } from "@/content";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import CtaBand from "@/components/ui/CtaBand";

const { skillsPage, skillGroups } = content;

export const metadata: Metadata = {
  title: "Compétences — IA, Full-Stack, données, audiovisuel",
  description:
    "Compétences de Basr Hicham en IA et agents (Mastra, RAG, MCP), développement full-stack (Next.js, TypeScript, FastAPI), PostgreSQL/PostGIS, qualité, sécurité, audiovisuel et conception pédagogique.",
  alternates: { canonical: "/competences" },
};

const icons = {
  bot: Bot,
  code: Code2,
  database: Database,
  workflow: Workflow,
  shield: ShieldCheck,
  camera: Camera,
  teaching: GraduationCap,
} as const;

export default function SkillsPage() {
  return (
    <>
      <PageHero
        eyebrow={skillsPage.hero.eyebrow}
        title={skillsPage.hero.title}
        accent={skillsPage.hero.titleAccent}
        intro={skillsPage.hero.intro}
        aside={
          <div className="card-dark p-6">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-mist-dim">
              Lecture de cette page
            </span>
            <p className="mt-4 font-serif text-[1.75rem] font-normal italic leading-[1.1] text-white">
              « Pas de pourcentage. Des outils, des exemples, des projets. »
            </p>
            <p className="mt-4 text-[13px] leading-relaxed text-mist">{skillsPage.note}</p>
          </div>
        }
      />

      <section className="paper-section section-pad relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(8,11,18,0.055)_1px,transparent_1px),linear-gradient(90deg,rgba(8,11,18,0.055)_1px,transparent_1px)] [background-size:56px_56px]"
          aria-hidden="true"
        />
        <div className="container-page relative">
          <div className="grid gap-5 lg:grid-cols-2">
            {skillGroups.map((group, index) => {
              const Icon = icons[group.icon];
              const wide = index === 0;

              return (
                <Reveal
                  key={group.id}
                  delay={(index % 2) * 80}
                  className={wide ? "lg:col-span-2" : ""}
                >
                  <article className="card-paper group flex h-full flex-col p-6 transition-colors duration-300 hover:border-ink/25 md:p-8">
                    <div className={wide ? "grid gap-8 lg:grid-cols-12" : ""}>
                      <div className={wide ? "lg:col-span-5" : ""}>
                        <div className="flex items-center justify-between gap-4">
                          <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-ink/10 bg-ink text-paper">
                            <Icon size={19} aria-hidden="true" />
                          </span>
                          <span className="font-serif text-2xl italic text-[#0a6c78]">{group.number}</span>
                        </div>
                        <h2
                          className={`mt-6 font-medium leading-[1.08] tracking-[-0.035em] text-ink ${
                            wide ? "text-[clamp(1.7rem,3vw,2.35rem)]" : "text-[1.5rem]"
                          }`}
                        >
                          {group.title}
                        </h2>
                        <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-[#4a566a]">
                          {group.intro}
                        </p>
                      </div>

                      <div className={wide ? "lg:col-span-7" : "flex flex-1 flex-col"}>
                        <div className="flex flex-wrap gap-1.5">
                          {group.skills.map((skill) => (
                            <span key={skill} className="chip-paper">
                              {skill}
                            </span>
                          ))}
                        </div>

                        <div className={`${wide ? "mt-7" : "mt-6"} border-t border-ink/10 pt-5`}>
                          <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#6a7588]">
                            Appliqué dans
                          </span>
                          <ul className={`mt-3 grid gap-2 ${wide ? "md:grid-cols-3" : ""}`}>
                            {group.examples.map((example) => (
                              <li key={example.href + example.label}>
                                <Link
                                  href={example.href}
                                  className="group/link inline-flex items-start gap-1.5 text-[13px] font-medium leading-snug text-ink transition-colors hover:text-[#0a6c78]"
                                >
                                  <span className="link-underline">{example.label}</span>
                                  <ArrowUpRight
                                    size={13}
                                    className="mt-0.5 shrink-0 opacity-50 transition-all group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 group-hover/link:opacity-100"
                                    aria-hidden="true"
                                  />
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={100}>
            <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-ink/10 bg-[#e7e2d6]/70 px-6 py-5 sm:flex-row sm:items-center">
              <p className="max-w-2xl text-sm leading-relaxed text-[#3f4a5d]">
                Chaque compétence listée renvoie à un projet documenté. Les fiches projets précisent le niveau de
                validation, les résultats vérifiables et les limites connues.
              </p>
              <Link href="/projets" className="btn btn-dark shrink-0">
                Voir les projets
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-pad relative overflow-hidden border-b border-white/[0.07]">
        <div className="bg-glow-soft pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="container-page relative">
          <Reveal>
            <SectionHeading
              eyebrow="Stack transverse"
              title={skillsPage.stackTitle}
              intro={skillsPage.stackSubtitle}
            />
          </Reveal>

          <div className="mt-12 grid gap-px overflow-hidden rounded-[1.25rem] border border-white/10 bg-white/10 md:grid-cols-2 xl:grid-cols-4">
            {skillsPage.stack.map((group, index) => (
              <Reveal key={group.title} delay={index * 90} className="bg-panel p-7 md:p-8">
                <span className="font-mono text-[10px] tracking-[0.16em] text-cyan">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-lg font-medium tracking-[-0.025em] text-white">{group.title}</h3>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span key={item} className="chip">
                      {item}
                    </span>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={120}>
            <p className="mt-6 max-w-3xl text-xs leading-relaxed text-mist-dim">
              Outils mobilisés dans les projets décrits. La maîtrise d’un outil est démontrée par son usage
              documenté, pas par un score auto-déclaré.
            </p>
          </Reveal>
        </div>
      </section>

      <CtaBand
        eyebrow="Compétences en action"
        title="La meilleure preuve reste"
        accent="le produit livré."
        text="Explorez les fiches projets : contexte, architecture, arbitrages, résultats vérifiables et limites de chaque réalisation."
        primary={{ label: "Voir les 7 projets", href: "/projets" }}
        secondary={{ label: "Parlons de votre besoin", href: "/contact" }}
      />
    </>
  );
}
