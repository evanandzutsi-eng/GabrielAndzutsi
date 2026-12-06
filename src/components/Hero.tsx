import { ArrowUpRight, FileText, MapPin } from "lucide-react";
import { profile } from "../data/profile";
import { publications } from "../data/publications";
import { Portrait } from "./Portrait";

export function Hero() {
  const years = publications.map((publication) => publication.year).join(" · ");
  const nameParts = profile.name.split(" ");
  const lastName = nameParts[nameParts.length - 1];
  const givenNames = nameParts.slice(0, -1).join(" ");

  return (
    <>
      <section className="hero" id="home" aria-labelledby="hero-title">
        <div className="container hero__grid">
          <div className="hero__copy">
            <p className="hero__eyebrow">
              <span className="eyebrow-rule" aria-hidden="true" />
              Academic portfolio · Nasarawa State, Nigeria
            </p>

            <h1 id="hero-title">
              {profile.honorific} {givenNames} <span>{lastName}</span>
            </h1>

            <p className="hero__roles">
              {profile.roles.map((role) => (
                <span key={role}>{role}</span>
              ))}
            </p>

            <p className="hero__lead">{profile.intro}</p>
            <p className="hero__note">{profile.introNote}</p>

            <div className="hero__actions">
              <a className="button button--gold" href="#publications">
                Explore publications
                <ArrowUpRight aria-hidden="true" size={17} />
              </a>
              <a className="button button--ghost" href="#about">
                About the researcher
              </a>
            </div>

            <dl className="hero__facts">
              <div>
                <dt>Discipline</dt>
                <dd>Economics</dd>
              </div>
              <div>
                <dt>Field</dt>
                <dd>Economics Education</dd>
              </div>
              <div>
                <dt>Based in</dt>
                <dd>Nasarawa State</dd>
              </div>
            </dl>
          </div>

          <Portrait />
        </div>
      </section>

      <div className="affiliation-strip" aria-label="Profile summary">
        <div className="container affiliation-strip__inner">
          <p>
            <span className="affiliation-strip__label">Academic appointment</span>
            <span className="affiliation-strip__value">
              Department of Economics, College of Education, Akwanga
            </span>
          </p>
          <p>
            <span className="affiliation-strip__label">
              <FileText aria-hidden="true" size={14} />
              Documented publications
            </span>
            <span className="affiliation-strip__value">{years}</span>
          </p>
          <p>
            <span className="affiliation-strip__label">
              <MapPin aria-hidden="true" size={14} />
              Location
            </span>
            <span className="affiliation-strip__value">
              Nasarawa State, Nigeria
            </span>
          </p>
        </div>
      </div>
    </>
  );
}
