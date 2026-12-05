import {
  ArrowUpRight,
  Calculator,
  ClipboardCheck,
  Laptop,
  Lightbulb,
  LineChart,
  TrendingUp,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { publications } from "../data/publications";
import {
  researchInterests,
  researchNote,
} from "../data/researchInterests";
import { SectionHeading } from "./SectionHeading";

const icons: Record<string, LucideIcon> = {
  "economics-education": LineChart,
  "instructional-strategies": Lightbulb,
  "measurement-assessment": ClipboardCheck,
  "mathematical-economics": Calculator,
  "educational-technology": Laptop,
  "human-capital": Users,
  "education-income": TrendingUp,
};

export function ResearchInterests() {
  return (
    <section
      className="section section--cream"
      id="research"
      aria-labelledby="research-title"
    >
      <div className="container">
        <SectionHeading
          id="research-title"
          eyebrow="Research interests"
          title={
            <>
              Seven themes across economics, teaching and <em>assessment.</em>
            </>
          }
          intro="Research interests drawn from the subjects of documented publications and a publicly listed postgraduate research topic."
        />

        <div className="interests">
          {researchInterests.map((interest, index) => {
            const Icon = icons[interest.id] ?? LineChart;
            const related = interest.relatedPublicationIds
              .map((id) => publications.find((publication) => publication.id === id))
              .filter((publication) => Boolean(publication));

            return (
              <article
                key={interest.id}
                className={`interest${index === 0 ? " interest--feature" : ""}`}
              >
                <div className="interest__top">
                  <span className="interest__number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <Icon aria-hidden="true" size={22} strokeWidth={1.5} />
                </div>
                <h3>{interest.title}</h3>
                <p>{interest.description}</p>
                <p className="interest__context">{interest.context}</p>

                <div className="interest__links">
                  {related.map((publication) =>
                    publication ? (
                      <a key={publication.id} href={`#pub-${publication.id}`}>
                        {publication.year} study
                        <ArrowUpRight aria-hidden="true" size={13} />
                      </a>
                    ) : null,
                  )}
                  {interest.relatedTopic ? (
                    <a href="#education">
                      {interest.relatedTopic}
                      <ArrowUpRight aria-hidden="true" size={13} />
                    </a>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>

        <p className="section-note">{researchNote}</p>
      </div>
    </section>
  );
}
