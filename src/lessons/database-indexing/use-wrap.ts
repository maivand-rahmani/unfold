"use client";
import { useEffect, useState } from "react";

/** Table pages per row on a phone, or undefined where one row fits. */
export function useWrap() {
  const [wrap, setWrap] = useState<number>();
  useEffect(() => {
    const narrow = window.matchMedia("(max-width: 740px)");
    const apply = () => setWrap(narrow.matches ? 4 : undefined);
    apply();
    narrow.addEventListener("change", apply);
    return () => narrow.removeEventListener("change", apply);
  }, []);
  return wrap;
}
