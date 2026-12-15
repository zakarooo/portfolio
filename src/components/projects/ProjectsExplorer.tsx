"use client";

import { useMemo, useState } from "react";
import type { Project, ProjectStatus } from "@/content/types";
import ProjectCard from "@/components/ui/ProjectCard";

type FilterKey = "all" | ProjectStatus;

interface ProjectsExplorerProps {
  projects: Project[];
  labels: {
    all: string;
    production: string;
    demo: string;
    prototype: string;
  };
}

const filterOrder: FilterKey[] = ["all", "production", "demo", "prototype"];

export default function ProjectsExplorer({ projects, labels }: ProjectsExplorerProps) {
  const [active, setActive] = useState<FilterKey>("all");

  const counts = useMemo(() => {
    return {
      all: projects.length,
      production: projects.filter((project) => project.status === "production").length,
      demo: projects.filter((project) => project.status === "demo").length,
      prototype: projects.filter((project) => project.status === "prototype").length,
    } satisfies Record<FilterKey, number>;
  }, [projects]);

  const filtered = active === "all" ? projects : projects.filter((project) => project.status === active);

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filtrer les projets par statut">
        {filterOrder.map((key) => {
          const selected = active === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => setActive(key)}
              aria-pressed={selected}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[13px] font-medium transition-colors ${
                selected
                  ? "border-cyan bg-cyan text-ink"
                  : "border-white/12 bg-white/[0.02] text-mist hover:border-white/25 hover:text-white"
              }`}
            >
              {labels[key]}
              <span
                className={`font-mono text-[10px] ${selected ? "text-ink/65" : "text-mist-dim"}`}
              >
                {String(counts[key]).padStart(2, "0")}
              </span>
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        {filtered.length} projet{filtered.length > 1 ? "s" : ""} affiché{filtered.length > 1 ? "s" : ""}.
      </p>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {filtered.map((project, index) => (
          <ProjectCard key={project.slug} project={project} priority={index < 2 && active === "all"} />
        ))}
      </div>
    </div>
  );
}
