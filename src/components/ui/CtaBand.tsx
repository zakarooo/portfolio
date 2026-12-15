import { ArrowRight, ArrowUpRight, Download } from "lucide-react";
import Reveal from "./Reveal";
import SmartLink from "./SmartLink";

interface CtaLink {
  label: string;
  href: string;
}

interface CtaBandProps {
  eyebrow?: string;
  title: string;
  accent?: string;
  text: string;
  primary: CtaLink;
  secondary?: CtaLink;
}

export default function CtaBand({ eyebrow, title, accent, text, primary, secondary }: CtaBandProps) {
  return (
    <section className="relative overflow-hidden border-t border-white/[0.07] bg-night py-20 md:py-28">
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_60%_90%_at_50%_120%,rgba(99,227,241,0.14),transparent_70%)]"
        aria-hidden="true"
      />
      <div className="bg-blueprint absolute inset-0 opacity-40 [mask-image:linear-gradient(to_top,black,transparent_85%)]" aria-hidden="true" />
      <div className="container-page relative">
        <Reveal className="mx-auto max-w-4xl text-center">
          {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
          <h2 className="mt-5 text-[clamp(2.25rem,5vw,4.25rem)] font-medium leading-[0.98] tracking-[-0.05em] text-white">
            {title}
            {accent ? (
              <>
                {" "}
                <span className="font-serif text-[1.12em] font-normal italic text-cyan">{accent}</span>
              </>
            ) : null}
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-[1.0625rem] leading-relaxed text-mist">{text}</p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <SmartLink href={primary.href} className="btn btn-primary w-full sm:w-auto">
              {primary.label}
              <ArrowRight size={16} aria-hidden="true" />
            </SmartLink>
            {secondary ? (
              <SmartLink href={secondary.href} className="btn btn-ghost w-full sm:w-auto" download={secondary.href.endsWith(".pdf")}>
                {secondary.href.endsWith(".pdf") ? (
                  <Download size={16} aria-hidden="true" />
                ) : (
                  <ArrowUpRight size={16} aria-hidden="true" />
                )}
                {secondary.label}
              </SmartLink>
            ) : null}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
