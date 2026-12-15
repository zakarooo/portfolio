import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, ShieldCheck } from "lucide-react";
import { content } from "@/content";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import CtaBand from "@/components/ui/CtaBand";

const { methodPage } = content;

export const metadata: Metadata = {
  title: "Méthode — Conception et livraison de produits IA",
  description:
    "La méthode de travail de Basr Hicham en huit étapes : analyse du besoin, définition de la solution, architecture, développement assisté par agents IA, tests, sécurisation, déploiement et amélioration continue.",
  alternates: { canonical: "/methode" },
};

export default function MethodPage() {
  const { hero, intro, steps, governance, tools, cta } = methodPage;

  return (
    <>
      <PageHero
        eyebrow={hero.eyebrow}
        title={hero.title}
        accent={hero.titleAccent}
        intro={hero.intro}
        aside={
          <div className="card-dark p-6">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-mist-dim">
              Le parcours d’une livraison
            </span>
            <ol className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3">
              {intro.steps.map((step) => (
                <li key={step.number} className="flex items-center gap-2.5 text-[13px] text-white/85">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-cyan/25 bg-cyan/[0.06] font-mono text-[9px] text-cyan">
                    {step.number}
                  </span>
                  <span className="leading-snug">{step.title}</span>
                </li>
              ))}
            </ol>
          </div>
        }
      />

      <section className="section-pad relative overflow-hidden">
        <div className="bg-glow-soft pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="container-page relative grid gap-10 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-5">
            <SectionHeading eyebrow={intro.eyebrow} title={intro.title} />
          </Reveal>
          <Reveal delay={120} className="lg:col-span-6 lg:col-start-7">
            <div className="prose-editorial">
              {intro.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-8 flex items-start gap-3 rounded-2xl border border-cyan/20 bg-cyan/[0.045] p-5">
              <ShieldCheck size={18} className="mt-0.5 shrink-0 text-cyan" aria-hidden="true" />
              <p className="text-sm leading-relaxed text-white/85">
                Règle personnelle : aucun agent ne fusionne, ne déploie ni ne publie à ma place. Les opérations
                sensibles restent des décisions humaines explicites.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="paper-section section-pad relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(8,11,18,0.055)_1px,transparent_1px),linear-gradient(90deg,rgba(8,11,18,0.055)_1px,transparent_1px)] [background-size:56px_56px]"
          aria-hidden="true"
        />
        <div className="container-page relative">
          <Reveal>
            <SectionHeading
              eyebrow="Les huit étapes"
              title="De l’intuition au produit"
              accent="prouvé."
              light
            />
          </Reveal>

          <div className="mt-12 grid gap-5 lg:grid-cols-2">
            {steps.map((step, index) => (
              <Reveal key={step.number} delay={(index % 2) * 80}>
                <article className="card-paper flex h-full flex-col p-7 md:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <span className="font-serif text-[2.6rem] italic leading-none text-[#0a6c78]">
                      {step.number}
                    </span>
                    <span className="rounded-full border border-ink/10 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.15em] text-[#5a667a]">
                      Étape {Number(step.number)} / 8
                    </span>
                  </div>

                  <h3 className="mt-6 text-[1.55rem] font-medium leading-tight tracking-[-0.035em] text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-[#465267]">{step.intent}</p>

                  <div className="mt-6">
                    <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#6a7588]">
                      Livrables
                    </span>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {step.deliverables.map((deliverable) => (
                        <span key={deliverable} className="chip-paper">
                          <Check size={11} className="mr-1.5 text-[#0a6c78]" aria-hidden="true" />
                          {deliverable}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-auto pt-6">
                    <div className="border-t border-ink/10 pt-4">
                      <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#0a6c78]">
                        Preuve projet
                      </span>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#364154]">{step.evidence}</p>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad relative overflow-hidden border-b border-white/[0.07]">
        <div className="container-page">
          <Reveal>
            <SectionHeading eyebrow={governance.eyebrow} title={governance.title} />
          </Reveal>

          <div className="mt-12 grid gap-px overflow-hidden rounded-[1.25rem] border border-white/10 bg-white/10 md:grid-cols-2">
            {governance.rules.map((rule, index) => (
              <Reveal key={rule.number} delay={(index % 2) * 80} className="bg-panel p-7 md:p-8">
                <span className="font-mono text-[10px] tracking-[0.16em] text-cyan">{rule.number}</span>
                <h3 className="mt-5 text-[1.4rem] font-medium leading-tight tracking-[-0.03em] text-white">
                  {rule.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-mist">{rule.text}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={100}>
            <div className="mt-8 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 md:p-7">
              <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                <div>
                  <span className="eyebrow">{tools.eyebrow}</span>
                  <h3 className="mt-3 text-xl font-medium tracking-[-0.025em] text-white">{tools.title}</h3>
                </div>
                <div className="flex max-w-2xl flex-wrap gap-1.5 md:justify-end">
                  {tools.items.map((item) => (
                    <span key={item} className="chip">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="relative overflow-hidden bg-night-2 py-16 md:py-20">
        <div className="container-page">
          <Reveal className="flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-2xl text-[clamp(1.3rem,2.4vw,1.8rem)] font-medium leading-snug tracking-[-0.03em] text-white">
              Une méthode n’a de valeur que si elle produit des preuves. Les fiches projets montrent ce qu’elle a
              donné.
            </p>
            <Link href="/projets" className="btn btn-ghost shrink-0">
              Voir les fiches projets
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      <CtaBand
        title={cta.title}
        text={cta.text}
        primary={{ label: cta.primary.label, href: cta.primary.href }}
        secondary={{ label: cta.secondary.label, href: cta.secondary.href }}
      />
    </>
  );
}
