"use client";

import { useState } from "react";
import { Play } from "lucide-react";

interface DriveVideoProps {
  embedUrl: string;
  title: string;
  eyebrow: string;
  headline: string;
  accent: string;
  badge: string;
  meta: string;
}

/**
 * Façade « click-to-play » du lecteur Google Drive.
 * Aucun iframe tiers n'est chargé avant l'action explicite du visiteur.
 */
export default function DriveVideo({
  embedUrl,
  title,
  eyebrow,
  headline,
  accent,
  badge,
  meta,
}: DriveVideoProps) {
  const [started, setStarted] = useState(false);

  if (started) {
    return (
      <div className="relative aspect-video w-full bg-night">
        <iframe
          src={embedUrl}
          title={`Reportage — ${title}`}
          className="absolute inset-0 h-full w-full border-0"
          allow="autoplay; fullscreen"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    );
  }

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#070d1a] sm:aspect-video">
      <div className="bg-blueprint absolute inset-0 opacity-70" aria-hidden="true" />
      <div
        className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-cyan/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-24 left-1/4 h-56 w-56 rounded-full bg-electric/10 blur-3xl"
        aria-hidden="true"
      />

      <button
        type="button"
        onClick={() => setStarted(true)}
        className="group absolute inset-0 z-10 flex flex-col justify-between p-5 text-left md:p-8"
      >
        <span className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-cyan md:text-[10px]">
            {eyebrow}
          </span>
          <span className="rounded-full border border-mint/25 bg-mint/[0.07] px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-mint">
            {badge}
          </span>
        </span>

        <span className="block">
          <span className="block text-[clamp(1.7rem,4vw,3.1rem)] font-medium leading-[0.98] tracking-[-0.045em] text-white">
            {headline}
          </span>
          <span className="mt-1.5 block font-serif text-[clamp(1.25rem,2.8vw,2.1rem)] italic leading-[1.05] text-cyan">
            {accent}
          </span>
        </span>

        <span className="flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-cyan text-ink shadow-[0_0_30px_-6px_rgba(99,227,241,0.7)] transition-transform duration-300 group-hover:scale-110">
              <Play size={16} fill="currentColor" aria-hidden="true" />
            </span>
            <span className="flex flex-col">
              <span className="text-sm font-medium text-white">Lancer la vidéo</span>
              <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-mist-dim">
                {meta}
              </span>
            </span>
          </span>
          <span className="hidden font-mono text-[9px] uppercase tracking-[0.16em] text-mist-dim sm:block">
            Google Drive
          </span>
        </span>
      </button>
    </div>
  );
}
