import { messagesFor } from "../config/messages";

const t = messagesFor();
export const MODES = ["watch", "explore", "understand"] as const;
export type Mode = (typeof MODES)[number];

/** Accessible switch between ways of learning. A lesson styles it, or not. */
export function ModeTabs({
  mode,
  onChange,
  className,
}: {
  mode: Mode;
  onChange: (mode: Mode) => void;
  className?: string;
}) {
  return (
    <div className={className} role="group" aria-label={t.learningModes}>
      {MODES.map((value) => (
        <button key={value} aria-pressed={mode === value} onClick={() => onChange(value)}>
          {t[value]}
        </button>
      ))}
    </div>
  );
}
