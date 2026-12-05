import {
  BookOpen,
  Calculator,
  ClipboardCheck,
  GraduationCap,
  Lightbulb,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { teachingAreas, teachingNote } from "../data/teaching";
import { SectionHeading } from "./SectionHeading";

const icons: LucideIcon[] = [
  BookOpen,
  Calculator,
  Lightbulb,
  ClipboardCheck,
  GraduationCap,
];

export function Teaching() {
  return (
    <section className="section" id="teaching" aria-labelledby="teaching-title">
      <div className="container">
        <SectionHeading
          id="teaching-title"
          eyebrow="Teaching & academic engagement"
          title={
            <>
              Supporting students through <em>clear economics.</em>
            </>
          }
          intro="Teaching areas reflected in documented research, with unconfirmed details deliberately left open."
        />

        <div className="teaching__grid">
          {teachingAreas.map((area, index) => {
            const Icon = icons[index] ?? BookOpen;
            return (
              <article className="teaching-card" key={area.title}>
                <div className="teaching-card__top">
                  <span className="teaching-card__number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <Icon aria-hidden="true" size={21} strokeWidth={1.5} />
                </div>
                <h3>{area.title}</h3>
                <p>{area.description}</p>
                <span className="tag tag--outline">{area.basis}</span>
              </article>
            );
          })}
        </div>

        <div className="teaching__callout">
          <div>
            <h3>Teaching record</h3>
            <p>{teachingNote}</p>
          </div>
          <a className="text-link" href="#contact">
            Request teaching details
          </a>
        </div>
      </div>
    </section>
  );
}
