import { profile } from "./data/profile";

const env = import.meta.env;

export const siteConfig = {
  siteUrl: (env.VITE_SITE_URL || "https://example.com").replace(/\/$/, ""),
  contactEmail: env.VITE_CONTACT_EMAIL || profile.email,
  contactEndpoint: (env.VITE_CONTACT_ENDPOINT || "").trim(),
  lastReviewed: "December 2026",
};
