# Confirmation Register

This register separates what is documented, what is publicly listed but unverified, and what still needs confirmation. It is the launch checklist for factual integrity.

**Legend**

- **Documented** — supported by a published journal record or an identified public source.
- **Publicly listed** — appears on a public profile but has not been independently verified.
- **Owner-supplied** — provided directly by the project owner for use on the site, but not independently verified.
- **Awaiting confirmation** — must be confirmed by Dr. Gabriel Akwashiki Andzutsi before it is presented as fact.
- **Launch blocker** — should be resolved (or deliberately accepted in its labelled form) before public launch.

## 1. Documented content

| Item | Status | Source / note | Where it appears |
| --- | --- | --- | --- |
| Name: Gabriel Akwashiki Andzutsi | Documented | Author byline across the three publications | Site-wide |
| Title: “Dr.” | Supplied by site owner | Owner confirmation accompanying the portrait; exact degree title, institution and award date still pending | Hero, header metadata, footer, structured data |
| Portrait | Supplied by site owner | `public/portrait.jpg` (1099 × 1280), replaced with the current portrait on 6 December 2026; descriptive alt text | Hero, Person structured data, social image |
| Book cover: *Intermediate Macroeconomics* | Supplied by site owner | `public/book-cover.jpg`; title, subtitle, authors, publisher and ISBN reproduced from the printed cover | Book section, Book structured data |
| Role: Economics educator and academic researcher | Documented | Publication subjects and author biography | Hero, biography |
| Three publications (2025, 2024, 2020) | Documented | Publisher/DOI records listed in `src/data/publications.ts` | Publications |
| Publication metadata (titles, authors, journals, volumes, issues, pages, ISSN/DOI) | Documented | Compiled from the publisher records; **re-verify at launch** | Publication cards |
| Reported affiliation: Department of Economics, College of Education, Akwanga | Documented as reported | Stated in published research; current appointment/rank unconfirmed | Hero strip, About, Education, Contact |
| Book mention: *An Introduction to Mathematics for Economics Made Easy* | Documented mention only | 2020 author biography; publication details unconfirmed | Book section (secondary note) |
| Email: `akwashandzutsi7@gmail.com` | Documented source | Listed in the 2024 journal article; displayed per project instruction | Top bar, Contact, structured data |
| Telephone: +234 807 457 0809 | Supplied by project owner | Provided on 6 December 2026 for publication as a click-to-call link | Contact, structured data |
| LinkedIn profile URL | Supplied by project owner | `ng.linkedin.com/in/andzutsi-gabriel-akwashiki-phd-021090307` | Contact, structured data |

### Publication records

1. **2025** — Oduh, M. O. & Andzutsi, G. A. “Effect of Concept Mapping Instructional Strategy on Secondary School Students' Academic Achievement in Economics in Akwanga Local Government Area, Nasarawa State.” *Nightingale International Journal of Educational Research and Development*, 8(8), 138. DOI `10.70382/nijerd.v8i8.026`.
2. **2024** — Andzutsi, G. A. “Impact of Educational Attainment on the Income Level of Civil Servants in Keffi Local Government Area of Nasarawa State.” *International Journal of Economics Education Research*, 7(1), 210–221. ISSN 2635-3504 / 2635-3512.
3. **2020** — Abdullahi, G. S., Vincent, P. & Andzutsi, G. A. “Effect of Changes in Item-Sequence on Students Academic Achievement in Multiple-Choice Test of Mathematical-Economics in Colleges of Education, Lagos State Nigeria.” *World Journal of Innovative Research*, 9(4), 69–76. ISSN 2454-8236.

**Action before launch:** re-open each DOI/PDF, confirm the author order, title, volume, issue, page range and publication date, and confirm the links still resolve.

## 2. Publicly listed but unverified

| Item | Status | What is missing | Where it appears |
| --- | --- | --- | --- |
| Postgraduate study at Nasarawa State University, Keffi (2021–2025) | Publicly listed | Degree title, programme, completion status and award date | Academic profile |
| Listed research topic on e-learning tools in Economics teaching in North-Central Nigerian universities | Publicly listed | Confirmation that this is the approved/final topic and can be public | Academic profile |
| “Lecturer” in the Department of Economics | Reported in published research | Current appointment, rank, start date and institutional confirmation | Biography / affiliation wording |
| Research interest themes | Editorial summary of documented work | Owner's approval of the list and wording | Research interests |
| Teaching areas | Editorial summary of documented work | Confirmation of actual courses, levels and experience if a teaching record is desired | Teaching |
| Book authorship and description | 2020 biography mention | Authorship status and approved description | Book section (secondary note) |

The site displays “Dr.” on the basis of the owner's confirmation and supplied doctoral portrait. The owner-supplied book cover also states a PhD in Economics Education from Nasarawa State University, Keffi and a lectureship at the College of Education, Akwanga; these details are **not yet added to the profile** and await confirmation. The site does not claim a professorship, an award, a membership, a grant, a citation count or a current official appointment.

## 3. Awaiting confirmation

### Identity and credentials

- [ ] Preferred public name order and spelling (currently “Dr. Gabriel Akwashiki Andzutsi”).
- [ ] Whether to publish the degree details printed on the supplied book cover: PhD in Economics Education, Nasarawa State University, Keffi. The site currently displays only “Dr.” and still labels the qualification as pending.
- [ ] Award date and completion status for the doctorate.
- [ ] Whether the LinkedIn profile is current and approved for public linking. Its URL slug contains “phd”; the site now also displays “Dr.” based on the owner's confirmation.
- [ ] Whether the email address should remain the public contact address.
- [ ] Confirmation of location wording (“Nasarawa State, Nigeria”).

### Appointment and affiliation

- [ ] Current appointment, academic rank and department wording. The supplied book cover describes the owner as a Lecturer in the Department of Economics, College of Education, Akwanga.
- [ ] Whether “College of Education, Akwanga” is the current employer and the preferred institutional name.
- [ ] Whether an institutional email or official profile should replace or supplement the personal email.
- [ ] Approval of the disclaimer: “Not an official website of the College of Education, Akwanga.”
- [ ] Any institutional branding or approval requirements.

### Portrait and personal presentation

- [x] Supply an approved professional photograph — current portrait supplied and integrated on 6 December 2026 (1099 × 1280).
- [ ] Confirm the photographer/owner permits public web use and whether a credit is required.
- [ ] Confirm the preferred alt text (“Dr. Gabriel Akwashiki Andzutsi wearing doctoral academic dress”) and crop.
- [ ] Do not use a stock or generated portrait as a substitute.

### Publications

- [ ] Re-verify all three records against the publisher's final version.
- [ ] Confirm whether these are the complete published works to display, or whether additional publications should be added.
- [ ] Confirm author-name formatting and whether the owner is corresponding author on any paper.
- [ ] Confirm the 2025 page/article number (“138”) and the final page range.
- [ ] Confirm the DOI and PDF links remain stable and public.
- [ ] Approve the reported summaries, methodology and findings wording.

### Book

**Intermediate Macroeconomics: Theory, Policy and the Nigerian Economy**

- [x] Authorship — co-author with Zhelo Job Ibrahim, as printed on the cover.
- [x] Publisher — Animation Publishers, as printed on the cover.
- [x] ISBN — `978-62116-7-1`, reproduced exactly as printed. The string shown is 10 digits; confirm whether a 13-digit ISBN exists.
- [x] Cover image — supplied by the owner and published as `public/book-cover.jpg`.
- [x] Permission to describe it as a published book — implied by the supplied cover and author details.
- [ ] Publication year — not shown on the cover.
- [ ] Edition and page count.
- [ ] Purchase link, if any.
- [ ] Confirm that the cover is the final published version.

**An Introduction to Mathematics for Economics Made Easy**

- [ ] Confirm authorship status and publication details, or keep the existing pending note.

The site now displays the supplied cover and the printed details for *Intermediate Macroeconomics*. The publication year, edition and page count remain clearly marked as pending.

### Teaching and research

- [ ] Courses and subject areas actually taught.
- [ ] Student levels and institutions.
- [ ] Teaching appointments and dates.
- [ ] Whether a teaching record may be published at all.
- [ ] Approval of the research-interest list and descriptions.
- [ ] Any current projects, supervision or collaborations that may be listed.
- [ ] Any awards, memberships or grants the owner wants included (with evidence).

### Student learning hub

- [ ] Whether the hub should remain “in preparation”.
- [ ] Which resources, if any, will be published.
- [ ] Whether access is public or restricted.
- [ ] Copyright/permission status for every file.
- [ ] Whether authentication, enrolment or access logging is required.
- [ ] Who maintains and updates the materials.

No course files, lecture notes, grades, deadlines or downloadable materials are published.

### Contact and forms

- [ ] Approval to publish the email address and LinkedIn profile.
- [x] Approval to publish the telephone number +234 807 457 0809 — supplied by the owner on 6 December 2026.
- [ ] Whether the phone number should also be a WhatsApp link.
- [ ] Decision on `mailto:` fallback versus a real form endpoint.
- [ ] If an endpoint is used: provider, data retention, privacy notice, spam protection and owner access.
- [ ] Confirmation that no secrets will be exposed in client-side code.

### Domain, hosting and launch

- [x] Final domain name and HTTPS origin — `https://gabrielandzutsi.vercel.app` (free Vercel subdomain, deployed 5 December 2026).
- [x] Hosting provider and account owner — Vercel Hobby project `gabrielandzutsi`, owner `evanandzutsi-engs-projects`.
- [x] Approval to deploy — owner instructed deployment on 5 December 2026.
- [ ] Custom domain purchase (optional; the free `*.vercel.app` subdomain is in use).
- [ ] Whether analytics, Search Console or other third-party services may be connected.
- [ ] Privacy/cookie requirements.
- [ ] Final review of the site as a personal academic portfolio, not an official institutional website.

## 4. Launch-blocking summary

Resolve or explicitly accept the following before publishing:

1. Preferred name spelling; whether to publish the PhD in Economics Education / Nasarawa State University, Keffi details printed on the book cover; and the award date.
2. Current appointment/affiliation wording and institutional disclaimer (the book cover describes a lectureship at the College of Education, Akwanga).
3. Approval of the email address, telephone number and LinkedIn profile.
4. Final verification of all publication metadata and links.
5. Publication year, edition and page count for *Intermediate Macroeconomics* (title, authors, publisher, ISBN and cover are supplied).
6. Confirmation of portrait publication rights, credit and crop.
7. Custom domain decision. Deployment is live at `https://gabrielandzutsi.vercel.app` with `VITE_SITE_URL` set accordingly.
8. Contact-form delivery decision and any privacy notice.
9. Owner sign-off on research interests and teaching wording.

## 5. Suggested confirmation message

> To finish the website accurately, please confirm:
>
> 1. Your preferred public name spelling and whether the PhD in Economics Education / Nasarawa State University, Keffi details on the book cover may be published, together with the award date.
> 2. Your current appointment, academic rank and preferred institutional wording.
> 3. Whether `akwashandzutsi7@gmail.com`, +234 807 457 0809 and your LinkedIn profile may be published.
> 4. Whether the three listed publications are complete, and whether their metadata is correct.
> 5. The publication year, edition and page count for *Intermediate Macroeconomics*; the cover, title, authors, publisher and ISBN are already supplied.
> 6. Whether the supplied portrait may be published, whether a photographer credit is required, and whether the current crop is acceptable.
> 7. Whether the teaching areas and research interests are accurate.
> 8. Whether the student hub should remain “in preparation”.
> 9. Whether you want to keep the free `gabrielandzutsi.vercel.app` address or connect a custom domain.

Do not convert any answer into public copy until it is confirmed in writing.
