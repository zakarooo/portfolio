import type { ReactNode } from "react";

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  accent?: string;
  intro?: string;
  light?: boolean;
  center?: boolean;
  className?: string;
  children?: ReactNode;
}

export default function SectionHeading({
  eyebrow,
  title,
  accent,
  intro,
  light = false,
  center = false,
  className = "",
  children,
}: SectionHeadingProps) {
  return (
    <div className={`${center ? "mx-auto text-center" : ""} ${className}`}>
      {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
      <h2
        className={`mt-5 max-w-4xl text-[clamp(2rem,4.2vw,3.5rem)] font-medium leading-[1.04] tracking-[-0.045em] ${
          center ? "mx-auto" : ""
        } ${light ? "text-ink" : "text-white"}`}
      >
        {title}
        {accent ? (
          <>
            {" "}
            <span className="font-serif text-[1.12em] font-normal italic tracking-[-0.025em] text-cyan">
              {accent}
            </span>
          </>
        ) : null}
      </h2>
      {intro ? (
        <p
          className={`mt-6 max-w-2xl text-[1.0625rem] leading-relaxed ${
            center ? "mx-auto" : ""
          } ${light ? "text-[#3c475b]" : "text-mist"}`}
        >
          {intro}
        </p>
      ) : null}
      {children}
    </div>
  );
}
