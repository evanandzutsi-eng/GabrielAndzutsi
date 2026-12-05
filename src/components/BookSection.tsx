import { Clock } from "lucide-react";
import { book } from "../data/learning";
import { SectionHeading } from "./SectionHeading";

export function BookSection() {
  return (
    <section
      className="section section--navy book-section"
      id="book"
      aria-labelledby="book-title"
    >
      <div className="container book-section__grid">
        <div className="book-cover" aria-hidden="true">
          <span className="book-cover__eyebrow">Mathematics for Economics</span>
          <span className="book-cover__rule" />
          <span className="book-cover__title">{book.title}</span>
          <span className="book-cover__mark">GA</span>
          <span className="book-cover__status">Cover to be confirmed</span>
        </div>

        <div className="book-section__body">
          <SectionHeading
            id="book-title"
            eyebrow="Books & academic resources"
            title="Books and academic resources."
            light
          />

          <h3 className="book-section__title">{book.title}</h3>
          <p className="book-section__description">{book.description}</p>
          <p className="book-section__source">{book.source}</p>

          <div className="book-section__status">
            <Clock aria-hidden="true" size={18} />
            <p>{book.status}</p>
          </div>

          <ul className="book-section__pending">
            {book.pendingDetails.map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
