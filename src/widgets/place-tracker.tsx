"use client";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { keepPlace, lastPlace, takeReturn } from "@/shared/lib/place";

/** Notes the current museum page, and restores the scroll on the way back. */
export function PlaceTracker() {
  const path = usePathname();
  const query = useSearchParams().toString();

  useEffect(() => {
    const href = query ? `${path}?${query}` : path;
    const back = takeReturn() ? lastPlace() : null;
    if (back) requestAnimationFrame(() => window.scrollTo(0, back.scroll));
    keepPlace({ href, scroll: back?.scroll ?? window.scrollY });
    // Saved on the way out, before the next page moves the scroll.
    const leaving = () => keepPlace({ href, scroll: window.scrollY });
    window.addEventListener("click", leaving, true);
    window.addEventListener("keydown", leaving, true);
    return () => {
      window.removeEventListener("click", leaving, true);
      window.removeEventListener("keydown", leaving, true);
    };
  }, [path, query]);

  return null;
}
