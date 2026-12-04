import type { CSSProperties } from "react";

export function ExperimentMark({ number, color }: { number: string; color: string }) {
  const variant = (Number(number) - 1) % 4 + 1;
  return <span className={`experiment-mark mark-${variant}`} style={{ "--mark-color": color } as CSSProperties} aria-hidden="true"><i/><b/><em/></span>;
}
