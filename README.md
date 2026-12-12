# LexAssist — Non-payment launch build v6

## What this package contains
- Responsive six-division website: LexLearn, LexJudiciary, LexLibrary, LexAssist Chambers, LexResearch and LexCommunity.
- Searchable starter catalogue for core law-school subjects, judiciary preparation and legal research skills.
- Launch pricing display based on the previously selected introductory prices.
- Advocate support plans with defined monthly hour caps.
- Official primary-source links.
- Enquiry form that prepares a local text summary for copying/downloading. It does not send data to a server.
- Draft Terms, Privacy Notice and Legal Disclaimer.
- Sign-in and plan buttons visibly remain inactive; no payment flow is included.

## Run locally
Open `index.html` in a browser, or serve the folder with any static web server:
`python -m http.server 8000`
Then visit `http://localhost:8000`.

## Important: preview vs production
This is a front-end launch build, not a hosted production service. It does not yet include:
- live hosting/domain, server-side account authentication or user database;
- secure role-based admin dashboard / content publishing;
- gated premium downloads or protected file delivery;
- actual downloadable subject notes, mock tests or a complete legal library;
- enquiry email delivery / CRM;
- payment checkout or payment verification (intentionally excluded);
- secure client-document intake, encrypted case workspace or retention/deletion workflow.

Do not describe these features as live. The sign-in controls are intentionally disabled until secure authentication is configured. The content catalogue is a roadmap of learning pathways, not a claim that all listed notes are already published.

## Launch content and copyright
Create original notes, explanations, case briefs and practice questions. Link to official legislation and judgments. Do not upload commercial textbooks, paid annotated Bare Acts or publisher content without permission/licence. Verify source, amendments, commencement and judgment status before publishing.

## Legal and professional boundaries
LexAssist is an independent, student-led initiative, not a law firm or legal practice. Advocate support is limited to research and documentation assistance under advocate instructions. The responsible advocate must verify, settle, approve, sign and file legal documents and provide legal advice/representation. Do not market as a service for judges or imply court affiliation.

## Before public launch
1. Choose hosting and connect a domain with HTTPS.
2. Replace draft policy pages with professionally reviewed policies and verified contact details.
3. Configure secure authentication and database permissions before enabling accounts.
4. Build a protected admin content workflow and premium file access controls.
5. Publish only reviewed original materials and properly licensed/open resources.
6. Add a secure enquiry channel and data-retention process.
7. Complete merchant onboarding and payment integration separately when owner provides approved UPI/acquirer details.
8. Test accessibility, mobile layout, backups, security headers, rate limits and monitoring.


## v7 official-site preparation
This package adds branded favicon/social preview, installable web manifest, 404 page, accessibility improvements, security headers for static hosting, and a deployment checklist. It is still a static website, not a hosted live domain or a full-stack platform. Payment integration remains excluded.
