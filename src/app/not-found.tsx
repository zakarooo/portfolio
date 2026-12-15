import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { content } from "@/content";

const { notFoundPage } = content;

export default function NotFound() {
  return (
    <section className="bg-glow-hero relative flex min-h-[80vh] items-center overflow-hidden pb-20 pt-36">
      <div
        className="bg-blueprint absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,black,transparent)]"
        aria-hidden="true"
      />
      <div className="container-page relative text-center">
        <span className="eyebrow">{notFoundPage.eyebrow}</span>
        <p className="mt-4 font-serif text-[clamp(6rem,20vw,13rem)] italic leading-none text-cyan">404</p>
        <h1 className="mt-2 text-[clamp(2rem,4.5vw,3.6rem)] font-medium leading-tight tracking-[-0.05em] text-white">
          {notFoundPage.title}
        </h1>
        <p className="mx-auto mt-5 max-w-lg text-[1.0625rem] leading-relaxed text-mist">{notFoundPage.text}</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href={notFoundPage.primary.href} className="btn btn-primary">
            <ArrowLeft size={15} aria-hidden="true" />
            {notFoundPage.primary.label}
          </Link>
          <Link href={notFoundPage.secondary.href} className="btn btn-ghost">
            {notFoundPage.secondary.label}
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
