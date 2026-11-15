# Navigation and key results tidy-up

## 1. Top navigation
- Remove "Credentials" from the menu. The Education section stays on the page.
- Rename "Hosting & speaking" to "Hosting" in the menu only. The section heading stays "Hosting & speaking".
- On desktop, put the menu on the same line as your name, with the name on the left and the links on the right. On phones it stays as it is now: name on top, links scrolling sideways underneath.

## 2. Key results strip
Show all three results the same way: a large number on one line, with one short grey label underneath.
- ~£20m: investment secured
- 12% → 21%: SME market share
- 250/mo: new accounts in 90 days from a new partner channel

The "new accounts/month" line in the middle goes, so all three are the same height.

## Note
Your message ended at "Use". If you meant to give a specific label for the 250 result, tell me and I'll use it instead.

## Technical
- `src/routes/index.tsx`: edit the nav array, and change the nav wrapper to `md:flex-row md:items-center md:justify-between`.
- `src/components/what-i-bring.tsx`: make the third `dt`/`dd` match the other two.
