# Mona Husemöller — one-page portfolio

Single scrolling page at `/` (as requested), with a slim top nav jumping to sections.

## Sections
1. **Intro** — name, role line, warm two-sentence summary, "Connect on LinkedIn" (primary) and "Download CV" (secondary). Location: London, UK.
2. **Builds** — Daymark as large featured card; AI CFO and MoveMe as two smaller cards. Each: title, status badge (Live / In progress), problem, what I built, what I learned, three skill tags, image placeholder, link when provided. AI CFO notes "All data shown is dummy data."
3. **In the workshop** — slim strip: News briefing generator (In progress), Group holiday planner (Next up).
4. **About** — your supplied About text (four short paragraphs: propositions work, building with AI, background range, community and outdoors), used nearly verbatim.
5. **Credentials and community** — Oxford AI programme, Edinburgh climate transformation exec programme, LUMA human-centred design; languages; social mobility co-chair, gender network leadership, women's financial education dinners.
6. **Contact** — LinkedIn and location only (no email).

## Missing details
Blank sentences, LinkedIn URL, Daymark link and CV file are shown as clearly labelled "Sample" text / placeholder links, so you can send the real ones later. Nothing invented about achievements.

## Style
Ivory background, sea blue accents, near-black text, editorial serif headings (e.g. Fraunces) with a clean sans body; generous spacing, subtle button lift on hover, mobile-first layout.

## Technical
- Rewrite `src/routes/index.tsx` with sections and head() metadata; update root title.
- Design tokens in `src/styles.css`; fonts via `<link>` in `__root.tsx`.
