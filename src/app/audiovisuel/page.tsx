import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Clapperboard, Film, Play, Volume2 } from "lucide-react";
import { content } from "@/content";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import CtaBand from "@/components/ui/CtaBand";

const { audiovisualPage } = content;

export const metadata: Metadata = {
  title: "Audiovisuel & création — Réalisation, image, production",
  description:
    "Volet audiovisuel de Basr Hicham : réalisateur et directeur de production avec Zak Prod depuis 2010. Film promotionnel Student Up, galerie d’images, savoir-faire en cadrage, lumière, montage et postproduction.",
  alternates: { canonical: "/audiovisuel" },
};

export default function AudiovisualPage() {
  const { film, gallery, crafts, bridge, archive } = audiovisualPage;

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
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            <Reveal className="lg:col-span-5">
              <div className="relative mx-auto w-full max-w-[340px]">
                <div
                  className="absolute -inset-6 rounded-[2rem] border border-white/[0.07]"
                  aria-hidden="true"
                />
                <div
                  className="absolute -inset-12 hidden rounded-[2.5rem] border border-dashed border-white/[0.05] md:block"
                  aria-hidden="true"
                />
                <div className="relative overflow-hidden rounded-[1.6rem] border border-white/15 bg-black p-1.5 shadow-[0_40px_100px_-40px_rgba(0,0,0,0.95)]">
                  <video
                    className="aspect-[9/16] w-full rounded-[1.2rem] bg-black object-cover"
                    controls
                    playsInline
                    preload="metadata"
                    poster={film.poster}
                    width={720}
                    height={1280}
                    aria-label="Film promotionnel vertical Student Up"
                  >
                    <source src={film.video} type="video/mp4" />
                    Votre navigateur ne prend pas en charge la lecture vidéo. Le film est disponible au format MP4.
                  </video>
                </div>
                <div className="mt-4 flex items-center justify-between px-1 font-mono text-[9px] uppercase tracking-[0.16em] text-mist-dim">
                  <span className="inline-flex items-center gap-1.5">
                    <Play size={11} aria-hidden="true" /> Lecture avec son
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Volume2 size={11} aria-hidden="true" /> 54 secondes
                  </span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={120} className="lg:col-span-6 lg:col-start-7">
              <span className="eyebrow">{film.eyebrow}</span>
              <h2 className="mt-5 max-w-2xl text-[clamp(2rem,4vw,3.35rem)] font-medium leading-[1.04] tracking-[-0.045em] text-white">
                {film.title}
              </h2>

              <dl className="mt-7 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-3">
                <div className="bg-panel p-4">
                  <dt className="font-mono text-[9px] uppercase tracking-[0.16em] text-mist-dim">Année</dt>
                  <dd className="mt-1.5 text-sm text-white">{film.year}</dd>
                </div>
                <div className="bg-panel p-4">
                  <dt className="font-mono text-[9px] uppercase tracking-[0.16em] text-mist-dim">Format</dt>
                  <dd className="mt-1.5 text-sm leading-snug text-white">{film.format}</dd>
                </div>
                <div className="col-span-2 bg-panel p-4 sm:col-span-1">
                  <dt className="font-mono text-[9px] uppercase tracking-[0.16em] text-mist-dim">Rôles</dt>
                  <dd className="mt-1.5 text-sm leading-snug text-white">{film.roles}</dd>
                </div>
              </dl>

              <div className="prose-editorial mt-7 max-w-2xl">
                <p>{film.description}</p>
                <p>{film.context}</p>
              </div>

              <p className="mt-6 border-l border-white/15 pl-4 text-xs leading-relaxed text-mist-dim">
                {film.credit}
              </p>

              <Link href={film.cta.href} className="btn btn-ghost mt-8">
                {film.cta.label}
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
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
                eyebrow={audiovisualPage.galleryTitle.eyebrow}
                title={audiovisualPage.galleryTitle.title}
                light
              />
            </Reveal>
            <Reveal delay={100}>
              <p className="max-w-sm text-sm leading-relaxed text-[#4c586c] md:text-right">
                {audiovisualPage.galleryTitle.note}
              </p>
            </Reveal>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-5 lg:gap-x-5">
            {gallery.map((item, index) => (
              <Reveal key={item.src} delay={index * 70}>
                <figure className="group">
                  <div className="relative aspect-[9/16] overflow-hidden rounded-[1.1rem] border border-ink/10 bg-night shadow-[0_24px_45px_-30px_rgba(8,11,18,0.65)]">
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      sizes="(min-width: 1024px) 220px, (min-width: 640px) 30vw, 45vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <figcaption className="mt-3 text-[12px] leading-snug text-[#465267]">{item.caption}</figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad relative overflow-hidden border-b border-white/[0.07]">
        <div className="bg-glow-soft pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="container-page relative">
          <Reveal>
            <SectionHeading
              eyebrow={audiovisualPage.craftsTitle.eyebrow}
              title={audiovisualPage.craftsTitle.title}
            />
          </Reveal>

          <div className="mt-12 grid gap-px overflow-hidden rounded-[1.25rem] border border-white/10 bg-white/10 md:grid-cols-2 lg:grid-cols-3">
            {crafts.map((craft, index) => (
              <Reveal key={craft.number} delay={(index % 3) * 80} className="bg-panel p-7 md:p-8">
                <div className="flex items-center justify-between gap-4">
                  <span className="font-serif text-2xl italic text-cyan">{craft.number}</span>
                  <Film size={16} className="text-mist-dim" aria-hidden="true" />
                </div>
                <h3 className="mt-6 text-[1.35rem] font-medium leading-tight tracking-[-0.03em] text-white">
                  {craft.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-mist">{craft.text}</p>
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
        text="Un film, une interface ou un agent IA réussissent lorsqu’ils rendent l’essentiel évident. Parlons de votre prochain projet."
        primary={{ label: "Me contacter", href: "/contact" }}
        secondary={{ label: "Voir les projets", href: "/projets" }}
      />
    </>
  );
}
