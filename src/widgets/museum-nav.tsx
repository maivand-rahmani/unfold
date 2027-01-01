"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { messagesFor } from "@/shared/config/messages";

const t = messagesFor();

export function Wordmark() {
  return (
    <Link className="wordmark" href="/" aria-label="Unfold home">
      <span className="fold-mark" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      unfold<span className="logo-period">.</span>
    </Link>
  );
}

export function MuseumNav() {
  const path = usePathname();
  return (
    <header className="museum-header">
      <Wordmark />
      <nav aria-label="Museum">
        {[
          [t.atlas, "/atlas"],
          [t.journeys, "/journeys"],
          [t.library, "/library"],
        ].map(([label, href]) => (
          <Link
            key={href}
            href={href}
            aria-current={path === href ? "page" : undefined}
          >
            {label}
          </Link>
        ))}
      </nav>
      <Link
        href="/search"
        className="search-link"
        aria-current={path === "/search" ? "page" : undefined}
      >
        <span className="search-icon" aria-hidden="true" />
        {t.search}
      </Link>
    </header>
  );
}
