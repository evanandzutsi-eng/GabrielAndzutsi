import { ArrowRight, Quote } from "lucide-react";
import { profile } from "../data/profile";
import { SectionHeading } from "./SectionHeading";

export function About() {
  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <div className="container">
        <SectionHeading
          id="about-title"
          eyebrow="About the educator"
          title={
            <>
              A research-led approach to <em>Economics education.</em>
            </>
          }
          intro="An academic profile grounded in documented research, teaching interests and contributions to Economics education."
        />

        <div className="about__grid">
          <aside className="about__aside">
            <div className="perspective">
              <Quote aria-hidden="true" size={26} />
              <blockquote>{profile.perspective.quote}</blockquote>
              <p>{profile.perspective.note}</p>
            </div>

            <dl className="facts">
              {profile.facts.map((fact) => (
                <div key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
          </aside>

          <div className="about__body">
            {profile.biography.map((paragraph, index) => (
              <p key={paragraph} className={index === 0 ? "about__lead" : undefined}>
                {paragraph}
              </p>
            ))}

            <p className="about__statement">{profile.researchStatement}</p>

            <div className="affiliation-note">
              <span className="tag">Academic appointment</span>
              <p>
                <strong>
                  {profile.affiliation.role},{" "}
                  {profile.affiliation.department}
                </strong>
                <br />
                {profile.affiliation.institution}
                <br />
                {profile.affiliation.location}
              </p>
              <p className="note">{profile.affiliation.status}</p>
            </div>

            <a className="text-link" href="#education">
              View the academic profile
              <ArrowRight aria-hidden="true" size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
