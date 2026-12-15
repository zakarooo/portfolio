import type { ReactNode } from "react";
import Reveal from "./Reveal";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  accent?: string;
  intro?: string;
  children?: ReactNode;
  aside?: ReactNode;
}

export default function PageHero({ eyebrow, title, accent, intro, children, aside }: PageHeroProps) {
  return (
    <section className="bg-glow-hero relative overflow-hidden border-b border-white/[0.07] pb-16 pt-36 md:pb-24 md:pt-44">
      <div className="bg-blueprint absolute inset-0 opacity-50 [mask-image:linear-gradient(to_bottom,black,transparent_88%)]" aria-hidden="true" />
      <div className="container-page relative">
        <div className={`grid gap-10 ${aside ? "lg:grid-cols-12 lg:items-end" : ""}`}>
          <div className={aside ? "lg:col-span-8" : "max-w-4xl"}>
            <Reveal>
              <span className="eyebrow">{eyebrow}</span>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="mt-6 text-[clamp(2.65rem,6.4vw,5.4rem)] font-medium leading-[0.95] tracking-[-0.055em] text-white">
                <span className="block">{title}</span>
                {accent ? (
                  <span className="mt-1 block font-serif text-[1.1em] font-normal italic leading-[0.95] tracking-[-0.03em] text-cyan">
                    {accent}
                  </span>
                ) : null}
              </h1>
            </Reveal>
            {intro ? (
              <Reveal delay={160}>
                <p className="mt-7 max-w-2xl text-[1.0625rem] leading-[1.75] text-mist md:text-lg">
                  {intro}
                </p>
              </Reveal>
            ) : null}
            {children ? <Reveal delay={220}>{children}</Reveal> : null}
          </div>
          {aside ? (
            <Reveal delay={220} className="lg:col-span-4">
              {aside}
            </Reveal>
          ) : null}
        </div>
      </div>
    </section>
  );
}
