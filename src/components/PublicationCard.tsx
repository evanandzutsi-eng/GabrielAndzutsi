import { ArrowUpRight, ChevronDown } from "lucide-react";
import type { Publication } from "../types";

export function PublicationCard({ publication }: { publication: Publication }) {
  const meta = [
    publication.volume ? `Vol. ${publication.volume}` : null,
    publication.issue ? `Issue ${publication.issue}` : null,
    publication.pages
      ? publication.pages.includes("–")
        ? `pp. ${publication.pages}`
        : `p. ${publication.pages}`
      : null,
    publication.date,
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <article className="pub" id={`pub-${publication.id}`}>
      <div className="pub__year" aria-hidden="true">
        <span>{publication.year}</span>
        <small>Journal article</small>
      </div>

      <div className="pub__body">
        <p className="pub__authors">{publication.authors.join(" · ")}</p>
        <h3>{publication.title}</h3>

        <p className="pub__journal">
          <em>{publication.journal}</em>
        </p>
        <p className="pub__meta">
          {meta}
          {publication.issn ? ` · ISSN ${publication.issn}` : null}
          {publication.doi ? ` · DOI ${publication.doi}` : null}
        </p>

        <p className="pub__summary">{publication.summary}</p>

        <details className="pub__details">
          <summary>
            Methods and reported findings
            <ChevronDown aria-hidden="true" size={16} />
          </summary>
          <div className="pub__details-body">
            <div>
              <h4>Reported methodology</h4>
              <ul>
                {publication.methodology.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h4>Reported findings</h4>
              <p>{publication.findings}</p>
            </div>
          </div>
        </details>

        <div className="pub__footer">
          <ul className="pub__areas" aria-label="Research areas">
            {publication.areas.map((area) => (
              <li key={area}>{area}</li>
            ))}
          </ul>
          <a
            className="pub__link"
            href={publication.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            {publication.linkLabel}
            <ArrowUpRight aria-hidden="true" size={16} />
          </a>
        </div>
      </div>
    </article>
  );
}
