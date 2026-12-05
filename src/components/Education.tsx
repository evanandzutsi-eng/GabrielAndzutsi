import { BadgeCheck, Building2, GraduationCap } from "lucide-react";
import { profile } from "../data/profile";
import { SectionHeading } from "./SectionHeading";

export function Education() {
  const { academicProfile } = profile;
  const { postgraduate } = academicProfile;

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
              What is documented, listed and still <em>awaiting confirmation.</em>
            </>
          }
          intro="A clear separation between publicly listed profile information and verified academic credentials."
        />

        <div className="education__grid">
          <article className="edu-card edu-card--main">
            <div className="edu-card__head">
              <span className="tag">Publicly listed · unconfirmed</span>
              <GraduationCap aria-hidden="true" size={24} strokeWidth={1.5} />
            </div>
            <h3>{postgraduate.institution}</h3>
            <p className="edu-card__period">{postgraduate.period}</p>

            <p className="edu-card__label">Listed research topic</p>
            <p className="edu-card__topic">{postgraduate.researchTopic}</p>
            <p className="status-note">{postgraduate.status}</p>
          </article>

          <div className="education__side">
            <article className="edu-card">
              <div className="edu-card__head">
                <h3>Qualification status</h3>
                <BadgeCheck aria-hidden="true" size={22} strokeWidth={1.5} />
              </div>
              <div className="empty-state">
                <p>{academicProfile.qualificationsNote}</p>
              </div>
            </article>

            <article className="edu-card">
              <div className="edu-card__head">
                <h3>Reported affiliation</h3>
                <Building2 aria-hidden="true" size={22} strokeWidth={1.5} />
              </div>
              <p>
                <strong>{profile.affiliation.department}</strong>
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
