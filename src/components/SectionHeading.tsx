import type { ReactNode } from "react";

type SectionHeadingProps = {
  id: string;
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  light?: boolean;
  align?: "left" | "center";
};

export function SectionHeading({
  id,
  eyebrow,
  title,
  intro,
  light = false,
  align = "left",
}: SectionHeadingProps) {
  return (
    <div
      className={`section-heading${light ? " section-heading--light" : ""}${
        align === "center" ? " section-heading--center" : ""
      }`}
    >
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id}>{title}</h2>
      {intro ? <p className="section-heading__intro">{intro}</p> : null}
    </div>
  );
}
