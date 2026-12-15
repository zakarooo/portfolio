import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/content/types";
import ProjectBlueprint from "./ProjectBlueprint";
import StatusPill from "./StatusPill";

interface ProjectCardProps {
  project: Project;
  priority?: boolean;
  className?: string;
}

export default function ProjectCard({ project, priority = false, className = "" }: ProjectCardProps) {
  const { visual } = project;

  return (
    <Link
      href={`/projets/${project.slug}`}
      className={`group flex h-full flex-col overflow-hidden rounded-[1.4rem] border border-white/10 bg-panel transition-all duration-300 hover:-translate-y-1 hover:border-cyan/35 hover:shadow-[0_24px_60px_-32px_rgba(99,227,241,0.3)] ${className}`}
    >
      <div className="relative aspect-[16/10] overflow-hidden border-b border-white/[0.07] bg-night-2">
        {visual.src ? (
          <Image
            src={visual.src}
            alt={visual.alt ?? project.name}
            fill
            priority={priority}
            sizes="(min-width: 1024px) 640px, (min-width: 768px) 50vw, 100vw"
            className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.025]"
          />
        ) : visual.blueprint ? (
          <ProjectBlueprint blueprint={visual.blueprint} compact />
        ) : null}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-night/30 via-transparent to-transparent" />
        <div className="absolute left-4 top-4">
          <StatusPill status={project.status} />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6 md:p-7">
        <div className="flex items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.16em] text-mist-dim">
          <span>{project.category}</span>
          <span>{project.year}</span>
        </div>

        <h3 className="mt-3 text-[1.65rem] font-medium leading-tight tracking-[-0.035em] text-white transition-colors group-hover:text-cyan">
          {project.name}
        </h3>

        <p className="mt-3 text-[15px] leading-relaxed text-mist">{project.summary}</p>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.stack.slice(0, 4).map((tech) => (
            <span key={tech} className="chip">
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-auto flex items-center justify-between gap-4 pt-7">
          <span className="text-sm font-medium text-white transition-colors group-hover:text-cyan">
            Voir la fiche
          </span>
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/12 text-white transition-all duration-300 group-hover:border-cyan group-hover:bg-cyan group-hover:text-ink">
            <ArrowUpRight size={16} aria-hidden="true" />
          </span>
        </div>
      </div>
    </Link>
  );
}
