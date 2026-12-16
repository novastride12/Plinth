import type { ReactNode } from "react";

const labels = {
  key: "Key idea",
  redflag: "Red flag",
  bengaluru: "Bengaluru",
  taxtip: "Tax tip",
};

export function Callout({ variant, children }: { variant: keyof typeof labels; children: ReactNode }) {
  return (
    <aside className="lesson-callout" data-variant={variant} aria-label={labels[variant]}>
      <strong>{labels[variant]}</strong>
      {children}
    </aside>
  );
}
