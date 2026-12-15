import type { Metadata } from "next";
import {
  ArrowUpRight,
  CalendarClock,
  Download,
  Languages,
  Mail,
  MapPin,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { content } from "@/content";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import ContactForm from "@/components/contact/ContactForm";

const { site, contactPage } = content;

export const metadata: Metadata = {
  title: "Contact — Parlons de votre prochain produit",
  description:
    "Contacter Basr Hicham, AI Product Builder à Paris : e-mail, LinkedIn, GitHub, formulaire de contact et téléchargement du CV. Disponible à partir de février 2027.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const channels = [
    {
      icon: Mail,
      label: contactPage.emailLabel,
      value: site.email,
      href: `mailto:${site.email}`,
      external: false,
    },
    {
      icon: LinkedinIcon,
      label: contactPage.linkedinLabel,
      value: "linkedin.com/in/basr-hicham",
      href: site.linkedin,
      external: true,
    },
    {
      icon: GithubIcon,
      label: contactPage.githubLabel,
      value: "github.com/zakarooo",
      href: site.github,
      external: true,
    },
  ];

  const facts = [
    { icon: MapPin, label: contactPage.locationLabel, value: site.location },
    { icon: MapPin, label: contactPage.mobilityLabel, value: site.mobility },
    { icon: CalendarClock, label: contactPage.availabilityLabel, value: site.availability },
    { icon: Languages, label: contactPage.languagesLabel, value: site.languages },
  ];

  return (
    <>
      <PageHero
        eyebrow={contactPage.eyebrow}
        title={contactPage.title}
        accent={contactPage.titleAccent}
        intro={contactPage.intro}
      />

      <section className="section-pad relative overflow-hidden">
        <div className="bg-glow-soft pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="container-page relative grid gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-5">
            <span className="eyebrow">{contactPage.directTitle}</span>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-mist">{contactPage.directNote}</p>

            <div className="mt-7 space-y-3">
              {channels.map((channel) => {
                const Icon = channel.icon;
                return (
                  <a
                    key={channel.label}
                    href={channel.href}
                    target={channel.external ? "_blank" : undefined}
                    rel={channel.external ? "noopener noreferrer" : undefined}
                    className="group card-dark flex items-center gap-4 p-4 transition-colors hover:border-cyan/30 md:p-5"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan/20 bg-cyan/[0.06] text-cyan">
                      <Icon size={18} aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-mono text-[9px] uppercase tracking-[0.17em] text-mist-dim">
                        {channel.label}
                      </span>
                      <span className="mt-1 block truncate text-[15px] font-medium text-white">
                        {channel.value}
                      </span>
                    </span>
                    <ArrowUpRight
                      size={16}
                      className="shrink-0 text-mist-dim transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan"
                      aria-hidden="true"
                    />
                  </a>
                );
              })}
            </div>

            <dl className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2">
              {facts.map((fact) => {
                const Icon = fact.icon;
                return (
                  <div key={fact.label} className="bg-panel p-5">
                    <dt className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-mist-dim">
                      <Icon size={12} className="text-cyan" aria-hidden="true" />
                      {fact.label}
                    </dt>
                    <dd className="mt-2 text-sm font-medium leading-snug text-white">{fact.value}</dd>
                  </div>
                );
              })}
            </dl>

            <div className="mt-6 rounded-2xl border border-white/10 bg-panel p-5 md:p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-[9px] uppercase tracking-[0.17em] text-mist-dim">
                    {contactPage.cvLabel}
                  </span>
                  <p className="mt-2 text-sm font-medium text-white">Basr Hicham — AI Product Builder</p>
                  <p className="mt-1 text-xs text-mist">{contactPage.cvNote}</p>
                </div>
                <a
                  href={site.cvUrl}
                  download
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:border-cyan hover:bg-cyan hover:text-ink"
                  aria-label="Télécharger le CV au format PDF"
                >
                  <Download size={17} aria-hidden="true" />
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-7">
            <div className="mb-6">
              <h2 className="text-[clamp(1.7rem,3vw,2.3rem)] font-medium leading-tight tracking-[-0.04em] text-white">
                {contactPage.formTitle}
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-mist">{contactPage.formNote}</p>
            </div>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
