import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { content } from "@/content";

const { site } = content;

function isExternal(href: string) {
  return href.startsWith("http");
}

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/[0.08] bg-night">
      <div className="container-page py-14 md:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="relative block h-12 w-9 shrink-0">
                <span className="block h-full w-full overflow-hidden rounded-[10px] border border-white/20 bg-white/[0.03]">
                  <Image
                    src="/images/logo/hicham-basr-portrait.webp"
                    alt="Portrait de Hicham Basr"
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
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-white">
                  Basr Hicham
                </span>
                <span className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-mist">
                  AI Product Builder
                </span>
              </span>
            </Link>
            <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-mist">{site.footer.tagline}</p>
            <a
              href={`mailto:${site.email}`}
              className="link-underline mt-6 inline-block text-[15px] font-medium text-white"
            >
              {site.email}
            </a>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-2 lg:col-span-5 lg:col-start-7">
            {site.footer.columns.map((column) => (
              <div key={column.title}>
                <h2 className="font-mono text-[10px] uppercase tracking-[0.2em] text-mist-dim">
                  {column.title}
                </h2>
                <ul className="mt-5 space-y-3">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      {isExternal(link.href) ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex items-center gap-1.5 text-sm text-mist transition-colors hover:text-white"
                        >
                          {link.label}
                          <ArrowUpRight
                            size={13}
                            className="opacity-50 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                            aria-hidden="true"
                          />
                        </a>
                      ) : (
                        <Link href={link.href} className="text-sm text-mist transition-colors hover:text-white">
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-5 border-t border-white/[0.08] pt-7 text-xs leading-relaxed text-mist-dim md:flex-row md:items-start md:justify-between">
          <p className="max-w-xl">{site.footer.legal}</p>
          <div className="flex shrink-0 flex-col gap-1.5 md:items-end">
            <p>© {year} Basr Hicham. Tous droits réservés.</p>
            <p>{site.footer.builtWith}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
