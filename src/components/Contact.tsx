import { useState, type FormEvent } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { LinkedInIcon, WhatsAppIcon } from "./icons";
import { profile } from "../data/profile";
import { siteConfig } from "../config";
import {
  buildMailto,
  emptyContact,
  validateContact,
  type ContactErrors,
  type ContactValues,
} from "../lib/contact";
import { SectionHeading } from "./SectionHeading";

type Status = {
  kind: "idle" | "info" | "success" | "error";
  message: string;
};

const subjects = [
  "Academic enquiry",
  "Student learning support",
  "Research collaboration",
  "Professional engagement",
  "Other",
];

export function Contact() {
  const [values, setValues] = useState<ContactValues>(emptyContact);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle", message: "" });
  const [submitting, setSubmitting] = useState(false);
  const hasEndpoint = Boolean(siteConfig.contactEndpoint);

  function update(field: keyof ContactValues, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    if (errors[field]) {
      setErrors((current) => ({ ...current, [field]: undefined }));
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (values.company.trim()) {
      return;
    }

    const nextErrors = validateContact(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatus({
        kind: "error",
        message: "Please check the highlighted fields and try again.",
      });
      const first = Object.keys(nextErrors)[0];
      document.getElementById(`contact-${first}`)?.focus();
      return;
    }

    if (!hasEndpoint) {
      window.location.href = buildMailto(siteConfig.contactEmail, values);
      setStatus({
        kind: "info",
        message: `Your email application should open with the message prepared. If it does not, email ${siteConfig.contactEmail} directly.`,
      });
      return;
    }

    setSubmitting(true);
    setStatus({ kind: "idle", message: "" });

    try {
      const response = await fetch(siteConfig.contactEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          subject: values.subject,
          message: values.message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      setStatus({
        kind: "success",
        message: "Your enquiry has been sent. Thank you.",
      });
      setValues(emptyContact);
    } catch {
      setStatus({
        kind: "error",
        message: `The form could not send your message. Please email ${siteConfig.contactEmail} directly.`,
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      className="section section--cream contact"
      id="contact"
      aria-labelledby="contact-title"
    >
      <div className="container contact__grid">
        <div className="contact__copy">
          <SectionHeading
            id="contact-title"
            eyebrow="Contact"
            title={
              <>
                Start an academic <em>conversation.</em>
              </>
            }
            intro="For academic enquiries, research discussion, student learning support and professional collaboration."
          />

          <div className="contact__details">
            <a
              className="contact-method"
              href={`mailto:${siteConfig.contactEmail}`}
            >
              <span className="contact-method__icon" aria-hidden="true">
                <Mail size={20} strokeWidth={1.6} />
              </span>
              <span>
                <small>Email</small>
                <strong>{siteConfig.contactEmail}</strong>
              </span>
            </a>

            <a className="contact-method" href={profile.phoneHref}>
              <span className="contact-method__icon" aria-hidden="true">
                <Phone size={20} strokeWidth={1.6} />
              </span>
              <span>
                <small>Phone</small>
                <strong>{profile.phone}</strong>
              </span>
            </a>

            <a
              className="contact-method"
              href={profile.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="contact-method__icon" aria-hidden="true">
                <WhatsAppIcon width={20} height={20} />
              </span>
              <span>
                <small>WhatsApp</small>
                <strong>{profile.phone}</strong>
              </span>
            </a>

            <a
              className="contact-method"
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="contact-method__icon" aria-hidden="true">
                <LinkedInIcon width={20} height={20} />
              </span>
              <span>
                <small>LinkedIn</small>
                <strong>Professional profile</strong>
              </span>
            </a>

            <div className="contact-method">
              <span className="contact-method__icon" aria-hidden="true">
                <MapPin size={20} strokeWidth={1.6} />
              </span>
              <span>
                <small>Academic appointment</small>
                <strong>
                  Lecturer, Department of Economics, College of Education,
                  Akwanga
                </strong>
                <em>As stated on the book cover</em>
              </span>
            </div>
          </div>

          <p className="contact__source">
            The email address is the professional address listed in the 2024
            journal article. The telephone number was supplied by Dr. Andzutsi
            for this website; the WhatsApp link uses the same number.
          </p>
        </div>

        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          <h3>Send an enquiry</h3>
          <p className="contact-form__intro">
            {hasEndpoint
              ? "Your message is submitted through the configured form endpoint."
              : "This form prepares an email in your own email application. It does not store your message on this website."}
          </p>

          <div className="field-row">
            <div className="field">
              <label htmlFor="contact-name">
                Your name <span aria-hidden="true">*</span>
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                value={values.name}
                onChange={(event) => update("name", event.target.value)}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "contact-name-error" : undefined}
                required
              />
              {errors.name ? (
                <p className="field__error" id="contact-name-error">
                  {errors.name}
                </p>
              ) : null}
            </div>

            <div className="field">
              <label htmlFor="contact-email">
                Email address <span aria-hidden="true">*</span>
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                value={values.email}
                onChange={(event) => update("email", event.target.value)}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={
                  errors.email ? "contact-email-error" : undefined
                }
                required
              />
              {errors.email ? (
                <p className="field__error" id="contact-email-error">
                  {errors.email}
                </p>
              ) : null}
            </div>
          </div>

          <div className="field">
            <label htmlFor="contact-subject">Enquiry type</label>
            <select
              id="contact-subject"
              name="subject"
              value={values.subject}
              onChange={(event) => update("subject", event.target.value)}
            >
              {subjects.map((subject) => (
                <option key={subject} value={subject}>
                  {subject}
                </option>
              ))}
            </select>
          </div>

          <div className="field">
            <label htmlFor="contact-message">
              Message <span aria-hidden="true">*</span>
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              value={values.message}
              onChange={(event) => update("message", event.target.value)}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={
                errors.message ? "contact-message-error" : undefined
              }
              required
            />
            {errors.message ? (
              <p className="field__error" id="contact-message-error">
                {errors.message}
              </p>
            ) : null}
          </div>

          <div className="honeypot" aria-hidden="true">
            <label htmlFor="contact-company">Company</label>
            <input
              id="contact-company"
              name="company"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={values.company}
              onChange={(event) => update("company", event.target.value)}
            />
          </div>

          <button
            className="button button--dark contact-form__submit"
            type="submit"
            disabled={submitting}
          >
            {submitting ? (
              <Loader2 aria-hidden="true" size={17} className="spin" />
            ) : (
              <Send aria-hidden="true" size={17} />
            )}
            {submitting
              ? "Sending…"
              : hasEndpoint
                ? "Send enquiry"
                : "Prepare email"}
          </button>

          <p
            className={`form-status form-status--${status.kind}`}
            role={status.kind === "error" ? "alert" : "status"}
            aria-live="polite"
          >
            {status.kind === "success" ? (
              <CheckCircle2 aria-hidden="true" size={16} />
            ) : null}
            {status.kind === "error" ? (
              <AlertCircle aria-hidden="true" size={16} />
            ) : null}
            {status.message}
          </p>
        </form>
      </div>
    </section>
  );
}
