import type { Metadata } from "next";
import { ArrowRight, BadgeCheck, Download, MapPin } from "lucide-react";
import { content } from "@/content";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import CtaBand from "@/components/ui/CtaBand";
import SmartLink from "@/components/ui/SmartLink";

const { site, about } = content;

export const metadata: Metadata = {
  title: "À propos — De l’image au système intelligent",
  description:
    "Parcours de Basr Hicham : logiciels de gestion, infographie, réalisation audiovisuelle avec Zak Prod, puis conception de produits IA et full-stack. Formation, expériences, disponibilité et CV.",
  alternates: { canonical: "/a-propos" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow={about.hero.eyebrow}
        title={about.hero.title}
        accent={about.hero.titleAccent}
        intro={about.hero.intro}
        aside={
          <div className="card-dark p-6">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-mist-dim">
              Profil en un regard
            </span>
            <dl className="mt-5 space-y-4 text-sm">
              <div className="flex items-start justify-between gap-4 border-b border-white/[0.07] pb-4">
                <dt className="text-mist">Rôle</dt>
                <dd className="text-right font-medium text-white">AI Product Builder</dd>
              </div>
              <div className="flex items-start justify-between gap-4 border-b border-white/[0.07] pb-4">
                <dt className="text-mist">Localisation</dt>
                <dd className="text-right text-white">{site.location}</dd>
              </div>
              <div className="flex items-start justify-between gap-4 border-b border-white/[0.07] pb-4">
                <dt className="text-mist">Disponibilité</dt>
                <dd className="text-right text-white">Février 2027</dd>
              </div>
              <div className="flex items-start justify-between gap-4">
                <dt className="text-mist">Langues</dt>
                <dd className="text-right text-white">FR natif · EN B1</dd>
              </div>
            </dl>
            <a href={site.cvUrl} download className="btn btn-primary mt-6 w-full">
              <Download size={15} aria-hidden="true" />
              Télécharger le CV
            </a>
          </div>
        }
      />

      <section className="section-pad relative overflow-hidden">
        <div className="bg-glow-soft pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="container-page relative grid gap-10 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <span className="eyebrow">{about.story.eyebrow}</span>
              <h2 className="mt-5 max-w-lg text-[clamp(2rem,4vw,3.25rem)] font-medium leading-[1.06] tracking-[-0.045em] text-white">
                {about.story.title}
              </h2>
              <div className="mt-8 hidden rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5 lg:block">
                <p className="font-serif text-2xl italic leading-snug text-white/90">
                  « Le cadrage m’a appris à choisir ce qui compte. La production, à tenir la promesse. »
                </p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={120} className="lg:col-span-6 lg:col-start-7">
            <div className="prose-editorial">
              {about.story.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-9 flex flex-wrap gap-2">
              {["Logiciels de gestion", "Image & production", "Produits IA", "Full-stack"].map((item) => (
                <span key={item} className="chip">
                  {item}
                </span>
              ))}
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
              eyebrow="Trois convictions"
              title="Ce qui guide chaque décision technique."
              light
            />
          </Reveal>
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {about.principles.map((principle, index) => (
              <Reveal key={principle.number} delay={index * 90}>
                <article className="card-paper flex h-full flex-col p-7 md:p-8">
                  <span className="font-serif text-3xl italic text-[#0a6c78]">{principle.number}</span>
                  <h3 className="mt-6 text-[1.35rem] font-medium leading-tight tracking-[-0.03em] text-ink">
                    {principle.title}
                  </h3>
                  <p className="mt-4 text-[15px] leading-relaxed text-[#465267]">{principle.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad relative overflow-hidden border-b border-white/[0.07]">
        <div className="container-page">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
            <Reveal className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <SectionHeading
                  eyebrow={about.timelineTitle.eyebrow}
                  title={about.timelineTitle.title}
                />
                <p className="mt-5 max-w-sm text-sm leading-relaxed text-mist">
                  {about.timelineTitle.note}
                </p>
              </div>
            </Reveal>

            <div className="lg:col-span-7 lg:col-start-6">
              <div className="relative">
                <span
                  className="absolute bottom-4 left-[7px] top-2 w-px bg-gradient-to-b from-cyan/60 via-white/15 to-transparent"
                  aria-hidden="true"
                />
                <ol>
                  {about.timeline.map((item, index) => (
                    <li
                      key={`${item.period}-${item.title}`}
                      className="relative pb-10 pl-9 last:pb-0"
                    >
                      <Reveal delay={index * 70}>
                        <span
                          className={`absolute left-0 top-1.5 flex h-[15px] w-[15px] items-center justify-center rounded-full border ${
                            item.current
                              ? "border-cyan bg-cyan/20"
                              : "border-white/25 bg-night"
                          }`}
                          aria-hidden="true"
                        >
                          <span
                            className={`h-[5px] w-[5px] rounded-full ${item.current ? "bg-cyan" : "bg-white/35"}`}
                          />
                        </span>
                        <p className="font-mono text-[10px] uppercase tracking-[0.17em] text-cyan">
                          {item.period}
                        </p>
                        <h3 className="mt-2 text-xl font-medium leading-snug tracking-[-0.025em] text-white md:text-[1.35rem]">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-white/70">{item.organisation}</p>
                        <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-mist">
                          {item.description}
                        </p>
                      </Reveal>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad relative overflow-hidden">
        <div className="bg-glow-soft pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="container-page relative grid gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="card-dark h-full p-7 md:p-9">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-cyan/25 bg-cyan/[0.07] text-cyan">
                  <MapPin size={15} aria-hidden="true" />
                </span>
                <h2 className="text-xl font-medium tracking-[-0.025em] text-white">{about.facts.title}</h2>
              </div>
              <dl className="mt-7 space-y-5">
                {about.facts.items.map((item) => (
                  <div key={item.label} className="border-b border-white/[0.07] pb-5 last:border-b-0 last:pb-0">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-mist-dim">
                      {item.label}
                    </dt>
                    <dd className="mt-1.5 text-[15px] leading-relaxed text-white">{item.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-7 flex flex-wrap gap-3">
                <SmartLink href={site.linkedin} className="btn btn-ghost">
                  LinkedIn
                  <ArrowRight size={14} aria-hidden="true" />
                </SmartLink>
                <SmartLink href={site.github} className="btn btn-ghost">
                  GitHub
                  <ArrowRight size={14} aria-hidden="true" />
                </SmartLink>
              </div>
            </div>
          </Reveal>

          <div className="grid gap-6 lg:col-span-7">
            <Reveal delay={90}>
              <div className="card-dark p-7 md:p-9">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-cyan/25 bg-cyan/[0.07] text-cyan">
                    <BadgeCheck size={15} aria-hidden="true" />
                  </span>
                  <h2 className="text-xl font-medium tracking-[-0.025em] text-white">
                    {about.facts.certificationsTitle}
                  </h2>
                </div>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {about.facts.certifications.map((certification) => (
                    <li
                      key={certification}
                      className="rounded-xl border border-white/[0.08] bg-white/[0.02] px-4 py-3 text-sm leading-snug text-white/85"
                    >
                      {certification}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-xs leading-relaxed text-mist-dim">
                  Certifications déclarées au CV v5 (décembre 2026), sans date d’obtention reportée.
                </p>
              </div>
            </Reveal>

            <Reveal delay={160}>
              <div className="card-dark p-7 md:p-9">
                <span className="eyebrow">{about.targets.eyebrow}</span>
                <h2 className="mt-4 max-w-lg text-[1.7rem] font-medium leading-tight tracking-[-0.035em] text-white">
                  {about.targets.title}
                </h2>
                <div className="mt-6 flex flex-wrap gap-2">
                  {about.targets.roles.map((role) => (
                    <span key={role} className="chip">
                      {role}
                    </span>
                  ))}
                </div>
                <a href={site.cvUrl} download className="btn btn-primary mt-7">
                  <Download size={15} aria-hidden="true" />
                  CV complet — AI Product Builder
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand
        title={about.cta.title}
        text={about.cta.text}
        primary={{ label: about.cta.primary.label, href: about.cta.primary.href }}
        secondary={{ label: about.cta.secondary.label, href: about.cta.secondary.href }}
      />
    </>
  );
}
