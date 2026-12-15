import type { ProjectVisual } from "@/content/types";

interface ProjectBlueprintProps {
  blueprint: NonNullable<ProjectVisual["blueprint"]>;
  compact?: boolean;
}

export default function ProjectBlueprint({ blueprint, compact = false }: ProjectBlueprintProps) {
  if (compact) {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#070d1a] p-6">
        <div className="bg-blueprint absolute inset-0 opacity-70" aria-hidden="true" />
        <div
          className="absolute -right-16 -top-20 h-56 w-56 rounded-full bg-electric/10 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-cyan">
            {blueprint.code}
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-mist-dim">
            Schéma de principe
          </span>
        </div>
        <div className="relative">
          <p className="max-w-[16rem] text-[1.45rem] font-medium leading-[1.12] tracking-[-0.035em] text-white">
            {blueprint.title}
          </p>
          <p className="mt-2.5 max-w-[18rem] font-mono text-[10px] leading-relaxed text-mist">
            {blueprint.subtitle}
          </p>
        </div>
        <div className="relative grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-white/10 bg-white/10">
          {blueprint.cells.map((cell) => (
            <div key={cell.label} className="bg-[#070d1a]/95 px-3 py-2.5">
              <span className="block font-mono text-[8px] uppercase tracking-[0.16em] text-mist-dim">
                {cell.label}
              </span>
              <span className="mt-1 block truncate text-[11px] text-white/90">{cell.value}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[1.25rem] border border-white/10 bg-[#070d1a] md:aspect-[16/8]">
      <div className="bg-blueprint absolute inset-0 opacity-80" aria-hidden="true" />
      <div
        className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-electric/10 blur-3xl"
        aria-hidden="true"
      />
      <div className="absolute inset-0 flex flex-col justify-between p-6 md:p-10">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-cyan">
            {blueprint.code}
          </span>
          <span className="rounded-full border border-white/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-mist">
            Schéma de principe · non contractuel
          </span>
        </div>

        <div className="max-w-2xl">
          <p className="text-[clamp(1.7rem,4vw,3.2rem)] font-medium leading-[1.02] tracking-[-0.045em] text-white">
            {blueprint.title}
          </p>
          <p className="mt-4 font-mono text-[11px] leading-relaxed tracking-[0.02em] text-mist md:text-xs">
            {blueprint.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 md:grid-cols-4">
          {blueprint.cells.map((cell) => (
            <div key={cell.label} className="bg-[#070d1a]/95 px-4 py-3.5 md:px-5 md:py-4">
              <span className="block font-mono text-[9px] uppercase tracking-[0.17em] text-mist-dim">
                {cell.label}
              </span>
              <span className="mt-1.5 block text-xs leading-snug text-white/90 md:text-[13px]">
                {cell.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
