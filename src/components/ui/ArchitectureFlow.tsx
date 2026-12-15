import type { ProjectLayer } from "@/content/types";

interface ArchitectureFlowProps {
  layers: ProjectLayer[];
}

export default function ArchitectureFlow({ layers }: ArchitectureFlowProps) {
  return (
    <div className="overflow-hidden rounded-[1.25rem] border border-white/10 bg-panel">
      {layers.map((layer, index) => (
        <div
          key={`${layer.label}-${index}`}
          className="grid gap-4 border-b border-white/[0.07] p-5 last:border-b-0 md:grid-cols-12 md:gap-6 md:p-6"
        >
          <div className="flex items-center gap-3 md:col-span-3 md:items-start">
            <span className="mt-0.5 font-mono text-[10px] tracking-[0.12em] text-cyan">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div>
              <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-mist-dim">
                {layer.label}
              </span>
              <h4 className="mt-1.5 text-sm font-medium leading-snug text-white">{layer.title}</h4>
            </div>
          </div>
          <div className="flex flex-wrap content-start gap-1.5 md:col-span-9 md:pt-0.5">
            {layer.items.map((item) => (
              <span key={item} className="chip">
                {item}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
