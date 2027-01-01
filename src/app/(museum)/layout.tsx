import Link from "next/link";
import { Suspense } from "react";
import { messagesFor } from "@/shared/config/messages";
import { PlaceTracker } from "@/widgets/place-tracker";
import { MuseumNav, Wordmark } from "@/widgets/museum-nav";
export default function MuseumLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <a className="skip" href="#main">
        {messagesFor().skipToContent}
      </a>
      <Suspense>
        <PlaceTracker />
      </Suspense>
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
