import { profile } from "../data/profile";

export function Portrait() {
  return (
    <figure className="portrait">
      <div className="portrait__frame">
        <img
          className="portrait__image"
          src={profile.portrait}
          alt={profile.portraitAlt}
          width={944}
          height={1125}
          loading="eager"
          decoding="async"
          fetchPriority="high"
        />
        <span className="portrait__corner portrait__corner--tl" aria-hidden="true" />
        <span className="portrait__corner portrait__corner--br" aria-hidden="true" />
      </div>
      <figcaption className="portrait__caption">
        <span>{profile.displayName}</span>
        <span>Economics educator · Researcher · Author</span>
      </figcaption>
    </figure>
  );
}
