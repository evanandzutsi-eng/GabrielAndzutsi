import { useEffect, useState } from "react";
import { ArrowUpRight, Mail, MapPin, Menu, X } from "lucide-react";
import { profile } from "../data/profile";
import { siteConfig } from "../config";

const links = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#research", label: "Research" },
  { href: "#publications", label: "Publications" },
  { href: "#book", label: "Book" },
  { href: "#teaching", label: "Teaching" },
  { href: "#education", label: "Profile" },
  { href: "#resources", label: "Student Hub" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const sections = links
      .map((link) => document.querySelector(link.href))
      .filter((section): section is Element => Boolean(section));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: [0, 0.05, 0.25] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    document.body.classList.add("menu-open");

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.classList.remove("menu-open");
    };
  }, [open]);

  return (
    <>
      <div className="topbar">
        <div className="container topbar__inner">
          <p className="topbar__label">
            Academic portfolio <span aria-hidden="true">·</span> Economics
            education &amp; research
          </p>
          <div className="topbar__meta">
            <span>
              <MapPin aria-hidden="true" size={13} /> {profile.location}
            </span>
            <a href={`mailto:${siteConfig.contactEmail}`}>
              <Mail aria-hidden="true" size={13} /> {siteConfig.contactEmail}
            </a>
          </div>
        </div>
      </div>

      <header className="site-header">
        <div className="container nav">
          <a className="brand" href="#home" aria-label="Dr. Gabriel Akwashiki Andzutsi — home">
            <span className="brand__mark" aria-hidden="true">
              {profile.monogram}
            </span>
            <span className="brand__text">
              <strong>{profile.name}</strong>
              <small>Economics educator &amp; researcher</small>
            </span>
          </a>

          <button
            className="nav__toggle"
            type="button"
            aria-expanded={open}
            aria-controls="primary-navigation"
            aria-label={open ? "Close navigation" : "Open navigation"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>

          <nav
            className={`nav__links${open ? " is-open" : ""}`}
            id="primary-navigation"
            aria-label="Primary"
          >
            <ul>
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    aria-current={
                      active === link.href.slice(1) ? "location" : undefined
                    }
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="nav__mobile-only">
                <a href="#contact" onClick={() => setOpen(false)}>
                  Contact
                </a>
              </li>
            </ul>
          </nav>

          <a className="button button--nav" href="#contact">
            Get in touch
            <ArrowUpRight aria-hidden="true" size={15} />
          </a>
        </div>
      </header>
    </>
  );
}
