"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";

const nav = [
  { label: "Accueil", href: "/" },
  { label: "À propos", href: "/a-propos" },
  { label: "Compétences", href: "/competences" },
  { label: "Projets", href: "/projets" },
  { label: "Audiovisuel", href: "/audiovisuel" },
  { label: "Méthode", href: "/methode" },
];

const contact = { label: "Contact", href: "/contact" };

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-white/[0.07] bg-night/85 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="container-page">
          <div
            className={`flex items-center justify-between transition-all duration-300 ${
              scrolled ? "h-16" : "h-20"
            }`}
          >
            <Link href="/" className="group flex shrink-0 items-center gap-3">
              <span className="relative block h-11 w-[33px] shrink-0">
                <span className="block h-full w-full overflow-hidden rounded-[9px] border border-white/20 bg-white/[0.03] transition-colors group-hover:border-cyan/60">
                  <Image
                    src="/images/logo/hicham-basr-portrait.webp"
                    alt="Hicham Basr — AI Product Builder"
                    width={90}
                    height={120}
                    priority
                    className="h-full w-full object-cover"
                  />
                </span>
                <span
                  className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full border border-night bg-cyan"
                  aria-hidden="true"
                />
              </span>
              <span className="hidden flex-col leading-none sm:flex">
                <span className="text-[11px] font-semibold uppercase tracking-[0.19em] text-white">
                  Basr Hicham
                </span>
                <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.16em] text-mist">
                  AI Product Builder
                </span>
              </span>
            </Link>

            <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Navigation principale">
              {nav.map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative rounded-full px-3.5 py-2 text-[13px] transition-colors ${
                      active ? "text-white" : "text-mist hover:text-white"
                    }`}
                  >
                    {item.label}
                    {active ? (
                      <span className="absolute inset-x-3.5 -bottom-0.5 h-px bg-cyan" aria-hidden="true" />
                    ) : null}
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-2">
              <Link
                href={contact.href}
                className={`hidden items-center gap-2 rounded-full border px-4 py-2 text-[13px] font-medium transition-colors sm:inline-flex ${
                  isActive(pathname, contact.href)
                    ? "border-cyan bg-cyan text-ink"
                    : "border-white/15 text-white hover:border-cyan/50 hover:bg-cyan/[0.06]"
                }`}
              >
                {contact.label}
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
              <button
                type="button"
                onClick={() => setOpen(true)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:border-cyan/50 xl:hidden"
                aria-label="Ouvrir le menu"
                aria-expanded={open}
                aria-controls="mobile-menu"
              >
                <Menu size={18} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        className={`fixed inset-0 z-[70] flex flex-col bg-night transition-all duration-300 xl:hidden ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!open}
      >
        <div className="container-page flex h-20 shrink-0 items-center justify-between border-b border-white/[0.07]">
          <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
            <span className="relative block h-11 w-[33px] shrink-0">
              <span className="block h-full w-full overflow-hidden rounded-[9px] border border-white/20 bg-white/[0.03]">
                <Image
                  src="/images/logo/hicham-basr-portrait.webp"
                  alt="Hicham Basr — AI Product Builder"
                  width={90}
                  height={120}
                  className="h-full w-full object-cover"
                />
              </span>
              <span
                className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full border border-night bg-cyan"
                aria-hidden="true"
              />
            </span>
            <span className="flex flex-col leading-none">
              <span className="text-[11px] font-semibold uppercase tracking-[0.19em] text-white">
                Basr Hicham
              </span>
              <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.16em] text-mist">
                AI Product Builder
              </span>
            </span>
          </Link>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:border-cyan/50"
            aria-label="Fermer le menu"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <nav className="container-page flex flex-1 flex-col justify-center gap-1 py-8" aria-label="Navigation mobile">
          {[...nav, contact].map((item, index) => {
            const active = isActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="group flex items-baseline gap-4 border-b border-white/[0.06] py-4"
                tabIndex={open ? 0 : -1}
              >
                <span className="font-mono text-[10px] text-mist-dim">0{index + 1}</span>
                <span
                  className={`text-[1.9rem] font-medium leading-none tracking-[-0.035em] transition-colors sm:text-[2.4rem] ${
                    active ? "text-cyan" : "text-white group-hover:text-cyan"
                  }`}
                >
                  {item.label}
                </span>
              </Link>
            );
          })}
        </nav>

        <div className="container-page flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] py-5 font-mono text-[10px] uppercase tracking-[0.15em] text-mist">
          <a href="mailto:basrhicham@gmail.com" className="hover:text-cyan" tabIndex={open ? 0 : -1}>
            basrhicham@gmail.com
          </a>
          <a
            href="https://www.linkedin.com/in/basr-hicham-8a2501170/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-cyan"
            tabIndex={open ? 0 : -1}
          >
            LinkedIn ↗
          </a>
        </div>
      </div>
    </>
  );
}
