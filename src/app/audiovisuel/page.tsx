import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Clapperboard,
  ExternalLink,
  Film,
} from "lucide-react";
import { content } from "@/content";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import CtaBand from "@/components/ui/CtaBand";
import DriveVideo from "@/components/audiovisual/DriveVideo";

const { audiovisualPage } = content;

export const metadata: Metadata = {
  title: "Audiovisuel & création — Réalisation, image, production",
  description:
    "Volet audiovisuel de Basr Hicham : réalisateur et directeur de production avec Zak Prod depuis 2010. Reportage terrain à la résidence Le Métropolis (Chessy) sur l’habitat inclusif, tourné et réalisé en 1h30 chrono.",
  alternates: { canonical: "/audiovisuel" },
};

export default function AudiovisualPage() {
  const {
    reportage,
    chaptersTitle,
    chapters,
    performanceTitle,
    performance,
    technicalTitle,
    technical,
    bridge,
    archive,
  } = audiovisualPage;

  const facts = [
    { label: "Format", value: reportage.format, wide: true },
    { label: "Lieu", value: reportage.location, wide: false },
    { label: "Contrainte terrain", value: reportage.constraint, wide: false },
    { label: "Rôles", value: reportage.roles, wide: true },
  ];

  return (
    <>
      <PageHero
        eyebrow={audiovisualPage.hero.eyebrow}
        title={audiovisualPage.hero.title}
        accent={audiovisualPage.hero.titleAccent}
        intro={audiovisualPage.hero.intro}
        aside={
          <div className="card-dark p-6">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-cyan/25 bg-cyan/[0.07] text-cyan">
                <Clapperboard size={17} aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-medium text-white">Zak Prod</p>
                <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-mist-dim">
                  Depuis mai 2010
                </p>
              </div>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-mist">
              Réalisateur audiovisuel, monteur et directeur de production. Tournage, montage,
              postproduction et coordination des étapes de production.
            </p>
            <Link href="/a-propos" className="btn-link mt-5">
              Voir le parcours complet
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        }
      />

      <section className="relative overflow-hidden border-b border-white/[0.07] bg-night-2">
        <div className="container-page py-20 md:py-28">
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-10">
            <Reveal className="lg:col-span-7">
              <div className="relative">
                <div
                  className="absolute -inset-5 hidden rounded-[2rem] border border-white/[0.06] xl:block"
                  aria-hidden="true"
                />
                <div className="relative overflow-hidden rounded-[1.4rem] border border-white/12 bg-black shadow-[0_40px_100px_-40px_rgba(0,0,0,0.95)]">
                  <div className="flex h-10 items-center gap-3 border-b border-white/[0.07] bg-panel-2 px-4">
                    <span className="flex gap-1.5" aria-hidden="true">
                      <span className="h-2 w-2 rounded-full bg-white/15" />
                      <span className="h-2 w-2 rounded-full bg-white/15" />
                      <span className="h-2 w-2 rounded-full bg-cyan/60" />
                    </span>
                    <span className="mx-auto flex h-6 max-w-[70%] items-center gap-2 truncate rounded-md border border-white/[0.06] bg-night/60 px-3 font-mono text-[10px] text-mist-dim">
                      <ExternalLink size={10} aria-hidden="true" />
                      Google Drive · Reportage Le Métropolis
                    </span>
                    <span className="w-8" aria-hidden="true" />
                  </div>
                  <DriveVideo
                    embedUrl={reportage.embedUrl}
                    title={reportage.title}
                    eyebrow="Reportage terrain · Chessy"
                    headline="Le Métropolis"
                    accent="L’habitat inclusif à Chessy."
                    badge="1h30 chrono"
                    meta="3 interviews · 11 logements PMR"
                  />
                </div>

                <p className="mt-3 max-w-2xl text-xs leading-relaxed text-mist-dim">
                  {reportage.playerNote}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-4">
                  <a
                    href={reportage.cta.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    {reportage.cta.label}
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                  <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-mist-dim">
                    <Film size={13} aria-hidden="true" />
                    Tournage & réalisation terrain
                  </span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={120} className="lg:col-span-5">
              <span className="eyebrow">{reportage.eyebrow}</span>
              <h2 className="mt-5 max-w-xl text-[clamp(2rem,3.8vw,3.15rem)] font-medium leading-[1.04] tracking-[-0.045em] text-white">
                {reportage.title}
              </h2>

              <dl className="mt-7 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10">
                {facts.map((fact) => (
                  <div
                    key={fact.label}
                    className={`bg-panel p-4 ${fact.wide ? "col-span-2" : ""}`}
                  >
                    <dt className="font-mono text-[9px] uppercase tracking-[0.16em] text-mist-dim">
                      {fact.label}
                    </dt>
                    <dd className="mt-1.5 text-sm leading-snug text-white">{fact.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="prose-editorial mt-7 max-w-2xl">
                {reportage.description.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-6 rounded-2xl border border-cyan/20 bg-cyan/[0.045] p-5">
                <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-cyan">
                  Parti pris de réalisation
                </span>
                <p className="mt-2 text-sm leading-relaxed text-white/85">{reportage.context}</p>
              </div>

              <p className="mt-5 border-l border-white/15 pl-4 text-xs leading-relaxed text-mist-dim">
                {reportage.credit}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="paper-section section-pad relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(8,11,18,0.055)_1px,transparent_1px),linear-gradient(90deg,rgba(8,11,18,0.055)_1px,transparent_1px)] [background-size:56px_56px]"
          aria-hidden="true"
        />
        <div className="container-page relative">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <Reveal>
              <SectionHeading
                eyebrow={chaptersTitle.eyebrow}
                title={chaptersTitle.title}
                light
              />
            </Reveal>
            <Reveal delay={100}>
              <p className="max-w-sm text-sm leading-relaxed text-[#4c586c] md:text-right">
                {chaptersTitle.note}
              </p>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-5 lg:grid-cols-2">
            {chapters.map((chapter, index) => (
              <Reveal key={chapter.number} delay={(index % 2) * 80}>
                <article className="card-paper flex h-full flex-col p-7 md:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <span className="font-serif text-[2.6rem] italic leading-none text-[#0a6c78]">
                      {chapter.number}
                    </span>
                    <span className="rounded-full border border-ink/10 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.15em] text-[#5a667a]">
                      Chapitre {Number(chapter.number)} / 4
                    </span>
                  </div>
                  <h3 className="mt-6 text-[1.5rem] font-medium leading-tight tracking-[-0.035em] text-ink">
                    {chapter.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-[#465267]">{chapter.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad relative overflow-hidden border-b border-white/[0.07]">
        <div className="bg-glow-soft pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="container-page relative">
          <Reveal>
            <SectionHeading eyebrow={performanceTitle.eyebrow} title={performanceTitle.title} />
          </Reveal>

          <div className="mt-10 grid gap-px overflow-hidden rounded-[1.25rem] border border-white/10 bg-white/10 md:grid-cols-3">
            {performance.map((item, index) => (
              <Reveal key={item.number} delay={index * 80} className="bg-panel p-7 md:p-8">
                <div className="flex items-center justify-between gap-4">
                  <span className="font-serif text-2xl italic text-cyan">{item.number}</span>
                  <Clapperboard size={16} className="text-mist-dim" aria-hidden="true" />
                </div>
                <h3 className="mt-6 text-[1.35rem] font-medium leading-tight tracking-[-0.03em] text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-mist">{item.text}</p>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-16 md:mt-20">
            <SectionHeading eyebrow={technicalTitle.eyebrow} title={technicalTitle.title} />
          </Reveal>

          <div className="mt-10 grid gap-px overflow-hidden rounded-[1.25rem] border border-white/10 bg-white/10 md:grid-cols-3">
            {technical.map((item, index) => (
              <Reveal key={item.number} delay={index * 80} className="bg-panel p-7 md:p-8">
                <div className="flex items-center justify-between gap-4">
                  <span className="font-serif text-2xl italic text-cyan">{item.number}</span>
                  <Film size={16} className="text-mist-dim" aria-hidden="true" />
                </div>
                <h3 className="mt-6 text-[1.35rem] font-medium leading-tight tracking-[-0.03em] text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-mist">{item.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <Reveal className="lg:col-span-4">
              <span className="eyebrow">{bridge.eyebrow}</span>
              <h2 className="mt-5 text-[clamp(2rem,4vw,3.15rem)] font-medium leading-[1.05] tracking-[-0.045em] text-white">
                {bridge.title}
              </h2>
            </Reveal>
            <div className="lg:col-span-7 lg:col-start-6">
              <div className="border-t border-white/10">
                {bridge.rows.map((row, index) => (
                  <Reveal
                    key={row.from}
                    delay={index * 70}
                    className="grid gap-3 border-b border-white/10 py-6 sm:grid-cols-12 sm:items-start sm:gap-6"
                  >
                    <div className="flex items-center gap-3 sm:col-span-4">
                      <span className="font-serif text-xl italic text-cyan">{row.from}</span>
                      <ArrowRight size={14} className="text-mist-dim" aria-hidden="true" />
                      <span className="text-sm font-medium text-white">{row.to}</span>
                    </div>
                    <p className="text-[15px] leading-relaxed text-mist sm:col-span-8">{row.text}</p>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-t border-white/[0.07] bg-night-2 py-16 md:py-20">
        <div className="container-page">
          <Reveal className="card-dark flex flex-col gap-7 p-7 md:flex-row md:items-center md:justify-between md:p-10">
            <div className="max-w-2xl">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-cyan">
                {archive.title}
              </span>
              <p className="mt-4 text-[15px] leading-relaxed text-mist">{archive.text}</p>
              <p className="mt-3 text-xs leading-relaxed text-mist-dim">{archive.note}</p>
            </div>
            <Link href={archive.cta.href} className="btn btn-primary shrink-0">
              {archive.cta.label}
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      <CtaBand
        eyebrow="Image & produit"
        title="Le récit au service"
        accent="de l’usage."
        text="Un reportage, une interface ou un agent IA réussissent lorsqu’ils rendent l’essentiel évident. Parlons de votre prochain projet."
        primary={{ label: "Me contacter", href: "/contact" }}
        secondary={{ label: "Voir les projets", href: "/projets" }}
      />
    </>
  );
}
