import type { ReactNode } from "react";

export function PhaseRollCallout({
  label = "In PhaseRoll",
  children,
}: {
  label?: string;
  children: ReactNode;
}) {
  return (
    <section className="pr-callout">
      <p className="pr-callout__label">
        <span className="pr-callout__dot" aria-hidden="true" />
        {label}
      </p>
      {children}
    </section>
  );
}

export function PhaseRollMark({ children = "PhaseRoll" }: { children?: ReactNode }) {
  return <span className="pr-mark">{children}</span>;
}
