import type { Metadata } from "next";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource-variable/inter";
import "./globals.css";
import { DEFAULT_LOCALE, directionOf } from "@/shared/config/locales";

export const metadata: Metadata = {
  title: {
    default: "Unfold — A museum of computation",
    template: "%s · Unfold",
  },
  description:
    "An interactive museum of computer science. See how computation works.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang={DEFAULT_LOCALE} dir={directionOf(DEFAULT_LOCALE)}>
      <body>{children}</body>
    </html>
  );
}
