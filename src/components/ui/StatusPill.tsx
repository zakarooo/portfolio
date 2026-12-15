import type { ProjectStatus } from "@/content/types";

const styles: Record<ProjectStatus, { dot: string; classes: string; label: string }> = {
  production: {
    dot: "bg-mint",
    classes: "border-mint/30 bg-night/85 text-mint",
    label: "En production",
  },
  demo: {
    dot: "bg-electric",
    classes: "border-electric/30 bg-night/85 text-electric",
    label: "Démonstrateur en ligne",
  },
  prototype: {
    dot: "bg-amber",
    classes: "border-amber/30 bg-night/85 text-amber",
    label: "Prototype",
  },
};

interface StatusPillProps {
  status: ProjectStatus;
  label?: string;
  className?: string;
}

export default function StatusPill({ status, label, className = "" }: StatusPillProps) {
  const style = styles[status];
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.13em] backdrop-blur-md ${style.classes} ${className}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} aria-hidden="true" />
      {label ?? style.label}
    </span>
  );
}
