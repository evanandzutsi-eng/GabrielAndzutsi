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
        <figure className="book-cover">
          <img
            className="book-cover__image"
            src={book.cover}
            alt={book.coverAlt}
            width={754}
            height={1010}
            loading="lazy"
            decoding="async"
          />
        </figure>

        <div className="book-section__body">
          <SectionHeading
            id="book-title"
            eyebrow="Books & academic resources"
            title="Books and academic resources."
            light
          />

          <h3 className="book-section__title">{book.title}</h3>
          {book.subtitle ? (
            <p className="book-section__subtitle">{book.subtitle}</p>
          ) : null}
          <p className="book-section__description">{book.description}</p>

          <dl className="book-section__meta">
            <div>
              <dt>Authors</dt>
              <dd>{book.authors.join(" and ")}</dd>
            </div>
            {book.publisher ? (
              <div>
                <dt>Publisher</dt>
                <dd>{book.publisher}</dd>
              </div>
            ) : null}
            {book.isbn ? (
              <div>
                <dt>ISBN</dt>
                <dd>{book.isbn}</dd>
              </div>
            ) : null}
          </dl>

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

          {book.earlierTitle ? (
            <p className="book-section__earlier">
              <strong>Also identified:</strong> {book.earlierTitle}.{" "}
              {book.earlierNote}
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
