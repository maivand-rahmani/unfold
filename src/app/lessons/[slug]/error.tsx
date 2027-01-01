"use client";
import { messagesFor } from "@/shared/config/messages";
import { ReturnLink } from "@/shared/ui/return-link";

/** One broken exhibition never takes the museum down with it. */
export default function Broken({ reset }: { reset: () => void }) {
  const t = messagesFor();
  return (
    <main style={{ padding: "2rem" }}>
      <p role="alert">{t.broken}</p>
      <p>
        <button onClick={reset}>{t.retry}</button> <ReturnLink />
      </p>
    </main>
  );
}
