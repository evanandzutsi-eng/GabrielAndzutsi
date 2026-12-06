import { BadgeCheck, Building2, GraduationCap } from "lucide-react";
import { profile } from "../data/profile";
import { SectionHeading } from "./SectionHeading";

export function Education() {
  const { academicProfile } = profile;
  const { degrees, postgraduate } = academicProfile;
  const doctorate = degrees[0];

  return (
    <section
      className="section section--cream"
      id="education"
      aria-labelledby="education-title"
    >
      <div className="container">
        <SectionHeading
          id="education-title"
          eyebrow="Academic profile & education"
          title={
            <>
              Degrees, research and <em>academic appointment.</em>
            </>
          }
          intro="Credentials stated on the owner-supplied book cover, alongside publicly listed research information."
        />

        <div className="education__grid">
          <article className="edu-card edu-card--main">
            <div className="edu-card__head">
              <span className="tag">Owner-supplied · book cover</span>
              <GraduationCap aria-hidden="true" size={24} strokeWidth={1.5} />
            </div>
            <h3>{doctorate.award}</h3>
            <p className="edu-card__period">{doctorate.institution}</p>

            <p className="edu-card__label">Doctoral research topic</p>
            <p className="edu-card__topic">{postgraduate.researchTopic}</p>
            <p className="status-note">{postgraduate.status}</p>
          </article>

          <div className="education__side">
            <article className="edu-card">
              <div className="edu-card__head">
                <h3>Degrees</h3>
                <BadgeCheck aria-hidden="true" size={22} strokeWidth={1.5} />
              </div>
              <ul className="edu-degrees">
                {degrees.map((degree) => (
                  <li key={degree.award}>
                    <span className="edu-degrees__award">{degree.award}</span>
                    <span className="edu-degrees__institution">
                      {degree.institution}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="edu-card__source">{academicProfile.source}</p>
            </article>

            <article className="edu-card">
              <div className="edu-card__head">
                <h3>Academic appointment</h3>
                <Building2 aria-hidden="true" size={22} strokeWidth={1.5} />
              </div>
              <p>
                <strong>{profile.affiliation.role}</strong>
                <br />
                {profile.affiliation.department}
                <br />
                {profile.affiliation.institution}
                <br />
                {profile.affiliation.location}
              </p>
              <p className="status-note">{profile.affiliation.status}</p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
