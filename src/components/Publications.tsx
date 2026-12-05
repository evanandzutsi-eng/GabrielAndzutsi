import { useState } from "react";
import { publications, publicationYears } from "../data/publications";
import { PublicationCard } from "./PublicationCard";
import { SectionHeading } from "./SectionHeading";

type Filter = "all" | number;

export function Publications() {
  const [filter, setFilter] = useState<Filter>("all");
  const filtered =
    filter === "all"
      ? publications
      : publications.filter((publication) => publication.year === filter);

  return (
    <section
      className="section"
      id="publications"
      aria-labelledby="publications-title"
    >
      <div className="container">
        <div className="publications__head">
          <SectionHeading
            id="publications-title"
            eyebrow="Selected scholarship"
            title={
              <>
                Research and <em>publications.</em>
              </>
            }
            intro="Three documented journal articles spanning Economics education, human capital and assessment in Mathematical Economics."
          />

          <div
            className="pub-filter"
            role="group"
            aria-label="Filter publications by year"
          >
            <button
              type="button"
              aria-pressed={filter === "all"}
              onClick={() => setFilter("all")}
            >
              All <span>{publications.length}</span>
            </button>
            {publicationYears.map((year) => (
              <button
                key={year}
                type="button"
                aria-pressed={filter === year}
                onClick={() => setFilter(year)}
              >
                {year}{" "}
                <span>
                  {publications.filter((item) => item.year === year).length}
                </span>
              </button>
            ))}
          </div>
        </div>

        <p className="pub-count" aria-live="polite">
          Showing {filtered.length}{" "}
          {filtered.length === 1 ? "publication" : "publications"}
          {filter === "all" ? "" : ` from ${filter}`}.
        </p>

        <div className="pub-list">
          {filtered.map((publication) => (
            <PublicationCard key={publication.id} publication={publication} />
          ))}
        </div>

        <p className="section-note">
          Publication details are drawn from publisher and journal records. The
          DOI and PDF links were checked when this site was prepared; please
          re-verify metadata before formal citation.
        </p>
      </div>
    </section>
  );
}
