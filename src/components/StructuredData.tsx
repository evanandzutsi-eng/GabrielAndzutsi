import { publications } from "../data/publications";
import { profile } from "../data/profile";
import { book } from "../data/learning";
import { siteConfig } from "../config";

export function StructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteConfig.siteUrl}/#website`,
        url: `${siteConfig.siteUrl}/`,
        name: profile.displayName,
        inLanguage: "en",
        publisher: { "@id": `${siteConfig.siteUrl}/#person` },
      },
      {
        "@type": "Book",
        "@id": `${siteConfig.siteUrl}/#book`,
        name: book.title,
        ...(book.subtitle ? { alternativeHeadline: book.subtitle } : {}),
        author: book.authors.map((author) => ({
          "@type": "Person",
          name: author,
        })),
        ...(book.publisher
          ? {
              publisher: {
                "@type": "Organization",
                name: book.publisher,
              },
            }
          : {}),
        ...(book.isbn ? { isbn: book.isbn } : {}),
        image: `${siteConfig.siteUrl}${book.cover}`,
        inLanguage: "en",
        url: `${siteConfig.siteUrl}/#book`,
      },
      ...publications.map((publication) => ({
        "@type": "ScholarlyArticle",
        "@id": `${siteConfig.siteUrl}/#publication-${publication.id}`,
        headline: publication.title,
        author: publication.authors.map((author) => ({
          "@type": "Person",
          name: author,
        })),
        datePublished: String(publication.year),
        isPartOf: {
          "@type": "Periodical",
          name: publication.journal,
          ...(publication.issn
            ? {
                issn:
                  publication.issn.match(/\d{4}-\d{3}[\dX]/)?.[0] ??
                  publication.issn,
              }
            : {}),
        },
        ...(publication.volume ? { volumeNumber: publication.volume } : {}),
        ...(publication.issue ? { issueNumber: publication.issue } : {}),
        ...(publication.pages ? { pagination: publication.pages } : {}),
        ...(publication.doi
          ? { identifier: `https://doi.org/${publication.doi}` }
          : {}),
        url: publication.url,
        abstract: publication.summary,
        about: publication.areas,
        inLanguage: "en",
      })),
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
