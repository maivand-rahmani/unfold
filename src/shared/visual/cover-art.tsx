import type { ReactNode, SVGProps } from "react";

export const mono = "ui-monospace, SFMono-Regular, Menlo, monospace";
export const count = (length: number) => Array.from({ length }, (_, index) => index);

export function Art({
  ground,
  children,
  ...props
}: SVGProps<SVGSVGElement> & { ground: string; children: ReactNode }) {
  return (
    <svg aria-hidden="true" preserveAspectRatio="xMidYMid slice" {...props}>
      <rect width="100%" height="100%" fill={ground} />
      {children}
    </svg>
  );
}
