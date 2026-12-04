export function ExperimentMark({ number, color }: { number: string; color: string }) {
  const variant = ((Number(number) - 1) % 4) + 1;
  const theme =
    color === "#f2947c"
      ? "ai"
      : color === "#82b99a"
        ? "bis"
        : color === "#9eafd2"
          ? "oom"
          : color === "#d9a441"
            ? "cn"
            : "default";
  return (
    <span className={`experiment-mark mark-${variant} mark-theme-${theme}`} aria-hidden="true">
      <i />
      <b />
      <em />
    </span>
  );
}
