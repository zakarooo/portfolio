import Link from "next/link";
import type { ReactNode } from "react";

export function isExternalHref(href: string) {
  return href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:");
}

interface SmartLinkProps {
  href: string;
  className?: string;
  children: ReactNode;
  download?: boolean;
  ariaLabel?: string;
}

/** Lien interne Next.js ou lien externe sécurisé. */
export default function SmartLink({ href, className, children, download, ariaLabel }: SmartLinkProps) {
  if (isExternalHref(href) || download) {
    const external = href.startsWith("http");
    return (
      <a
        href={href}
        className={className}
        aria-label={ariaLabel}
        download={download || undefined}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={className} aria-label={ariaLabel}>
      {children}
    </Link>
  );
}
