# Changelog

What changed for people who use Botsmann, newest first. Taken from the
repository's history; each line names its pull request.

## 2026-12-29

- The document test says your document is sent to our server and to Groq, and
  is not stored; it no longer says files stay in the browser.
- The documents page and the storage card no longer promise local processing
  or end-to-end encryption.
- The privacy texts link the data rules of Groq and OpenRouter.
- No built-in contact address uses botsmann.com, which is not registered.

## 2026-12-28

- The pages say only what the code does. Said: "Wholly private", "Your data
  never leaves your control", "End-to-end encryption", "Hosted in the EU",
  "Export everything", on-premises deployment, team accounts and a REST API,
  "human lawyer joins when needed", "Dr. Imhotep" with "evidence-based
  guidance" and "the latest medical research". Says now: messages are sent to
  an AI model provider (Groq or OpenRouter) to be answered; encrypted in
  transit; stored on our own server; you can delete documents, conversations
  or your account; the code is open source (MIT) and can be self-hosted with a
  local model; Lex and Imhotep are AI models, not a lawyer and not a doctor.
- The contact page no longer shows an email address on a domain that does not
  resolve, office hours or a demo booking link that led nowhere. The form on
  the page is the way to write to us.
- The footer names the MIT licence instead of "All rights reserved".
- The blog post with investment return figures is unpublished.
- The folder of illustrative business drafts (`executive-docs/`: a pitch
  deck, sample case studies and testimonials, financial projections) is
  removed. They were drafts, never real customers or results.

## 2026-12-20

- Certifications, privacy claims and testimonials Botsmann could not back were
  removed from the site (#336).

## 2026-11

- Every text field has a working microphone (#330); every chat runs on the
  shared thread and composer (#328).
- Deleting an account also deletes its documents, bots and conversations
  (#292). Sign-in moved to the shared account screens (#289).

## 2026-10

- Contact requests are saved, and the page says so only when they were (#239).
- The public database role can no longer read contact submissions (#221).
- Phones offer "Install app" (#261).

## 2026-09

- API keys you add are sealed at rest and checked before they are saved (#208).

## 2026-06-12

- Botsmann moved to a self-hosted server.
