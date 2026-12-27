import type { Metadata } from "next";
import { content } from "@/content";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import StatusPill from "@/components/ui/StatusPill";
import ProjectsExplorer from "@/components/projects/ProjectsExplorer";
import CtaBand from "@/components/ui/CtaBand";

const { projectsPage, projects, site } = content;

export const metadata: Metadata = {
  title: "Projets & réalisations — IA, SaaS, data, MCP",
  description:
    "Projets de Basr Hicham : Student Up, DroitSéjour, Météo Orpin, ECU Master Lab, Immobilier Éco-Report, Smart Bien Maroc, MIHOB et Vision Field Control. Fiches détaillées, architectures, résultats vérifiables et limites.",
  alternates: { canonical: "/projets" },
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow={projectsPage.hero.eyebrow}
        title={projectsPage.hero.title}
        accent={projectsPage.hero.titleAccent}
        intro={projectsPage.hero.intro}
      >
        <div className="mt-8 flex flex-wrap gap-2">
          <StatusPill
            status="production"
            label={`${projects.filter((project) => project.status === "production").length} en production`}
          />
          <StatusPill
            status="demo"
            label={`${projects.filter((project) => project.status === "demo").length} démonstrateurs en ligne`}
          />
          <StatusPill
            status="prototype"
            label={`${projects.filter((project) => project.status === "prototype").length} prototypes`}
          />
        </div>
      </PageHero>

      <section className="section-pad relative overflow-hidden">
        <div className="bg-glow-soft pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="container-page relative">
          <ProjectsExplorer projects={projects} labels={projectsPage.filters} />

          <Reveal className="mt-14">
            <div className="grid gap-px overflow-hidden rounded-[1.25rem] border border-white/10 bg-white/10 md:grid-cols-3">
              {projectsPage.legend.items.map((item) => (
                <div key={item.status} className="bg-panel p-6">
                  <StatusPill status={item.status} />
                  <p className="mt-4 text-sm leading-relaxed text-mist">{item.description}</p>
                </div>
              ))}
            </div>
            <p className="mt-5 max-w-3xl text-xs leading-relaxed text-mist-dim">
              Une application en ligne n’est pas nécessairement un produit commercialisé. Les statuts reflètent les
              preuves disponibles lors de l’audit du 15 décembre 2026. Les sources et les limites sont détaillées
              dans chaque fiche.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="paper-section relative overflow-hidden border-y border-ink/10">
        <div className="container-page py-14 md:py-20">
          <Reveal className="grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="max-w-3xl text-[clamp(1.6rem,3.2vw,2.5rem)] font-medium leading-[1.15] tracking-[-0.04em] text-ink">
                {projectsPage.closing.title}
              </p>
            </div>
            <div className="lg:col-span-4">
              <p className="text-sm leading-relaxed text-[#4c586c]">{projectsPage.closing.text}</p>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand
        eyebrow="Un projet en tête ?"
        title="Discutons de ce qui doit"
        accent="être prouvé."
        text={site.footer.tagline}
        primary={{ label: "Me contacter", href: "/contact" }}
        secondary={{ label: "Voir mes compétences", href: "/competences" }}
      />
    </>
  );
}
