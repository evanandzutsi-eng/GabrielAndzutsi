import {
  BookOpen,
  ClipboardCheck,
  FileText,
  Library,
  Mail,
  PenLine,
  Search,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { learningCategories, learningHubNote } from "../data/learning";
import { siteConfig } from "../config";
import { SectionHeading } from "./SectionHeading";

const icons: LucideIcon[] = [
  BookOpen,
  Search,
  FileText,
  Library,
  PenLine,
  ClipboardCheck,
];

export function LearningHub() {
  return (
    <section
      className="section"
      id="resources"
      aria-labelledby="resources-title"
    >
      <div className="container">
        <SectionHeading
          id="resources-title"
          eyebrow="Student learning hub"
          title={
            <>
              A space for <em>curious minds.</em>
            </>
          }
          intro="A resource area designed to grow into a practical student hub once materials are reviewed and approved."
        />

        <div className="hub-banner">
          <div className="hub-banner__icon" aria-hidden="true">
            <Library size={26} strokeWidth={1.5} />
          </div>
          <div>
            <h3>Resources are being prepared</h3>
            <p>{learningHubNote}</p>
          </div>
          <a
            className="button button--nav"
            href={`mailto:${siteConfig.contactEmail}?subject=${encodeURIComponent(
              "Student learning resources enquiry",
            )}`}
          >
            <Mail aria-hidden="true" size={16} />
            Enquire about resources
          </a>
        </div>

        <div className="learning__grid">
          {learningCategories.map((category, index) => {
            const Icon = icons[index] ?? BookOpen;
            return (
              <article className="learning-card" key={category.title}>
                <div className="learning-card__top">
                  <Icon aria-hidden="true" size={21} strokeWidth={1.5} />
                  <span className="tag tag--outline">{category.status}</span>
                </div>
                <h3>{category.title}</h3>
                <p>{category.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
