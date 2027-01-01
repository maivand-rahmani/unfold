"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { messagesFor } from "../config/messages";
import { askToReturn, lastPlace } from "../lib/place";

const t = messagesFor();
const names: Record<string, string> = {
  "/": t.home,
  "/atlas": t.atlas,
  "/journeys": t.journeys,
  "/library": t.library,
  "/search": t.search,
};

/** The way out of an exhibition, back to where the visitor came in. */
export function ReturnLink({ className }: { className?: string }) {
  const [from, setFrom] = useState<string>();
  useEffect(() => setFrom(lastPlace()?.href), []);
  const name = from && names[from.split("?")[0]];
  return (
    <Link
      className={className}
      href={name ? from : "/library"}
      scroll={!name}
      onClick={name ? askToReturn : undefined}
    >
      <span aria-hidden="true">← </span>
      {name ?? t.unfoldLibrary}
    </Link>
  );
}
