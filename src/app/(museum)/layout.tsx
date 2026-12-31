import Link from "next/link";
import { MuseumNav, Wordmark } from "@/widgets/museum-nav";
export default function MuseumLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <MuseumNav />
      <main id="main">{children}</main>
      <footer className="museum-footer">
        <Wordmark />
        <span>A museum of computation</span>
        <Link href="/library">Collection 01 ↗</Link>
      </footer>
    </>
  );
}
