import { profile } from "../data/profile";
import { siteConfig } from "../config";

const footerLinks = [
  { href: "#about", label: "About" },
  { href: "#publications", label: "Publications" },
  { href: "#book", label: "Book" },
  { href: "#teaching", label: "Teaching" },
  { href: "#resources", label: "Student Hub" },
  { href: "#contact", label: "Contact" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <span className="brand__mark" aria-hidden="true">
              {profile.monogram}
            </span>
            <div>
              <strong>{profile.displayName}</strong>
              <p>{profile.roles.join(" · ")}</p>
            </div>
          </div>

          <nav className="footer__nav" aria-label="Footer">
            {footerLinks.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="footer__bottom">
          <p>
            © {year} {profile.displayName}. Personal academic website.
          </p>
          <p>Not an official website of the College of Education, Akwanga.</p>
        </div>

        <p className="footer__disclaimer">
          Content is compiled from publicly available academic records. Details
          marked “awaiting confirmation” are not verified. Last reviewed{" "}
          {siteConfig.lastReviewed}.
        </p>
      </div>
    </footer>
  );
}
