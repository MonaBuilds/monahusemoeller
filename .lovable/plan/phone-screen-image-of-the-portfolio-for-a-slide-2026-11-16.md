# Phone-screen image of the portfolio for a slide

Create a still image of the website as it looks on a phone, in the same upright phone format as the other project previews. The website itself stays as it is.

## What you get
1. **Phone screenshot.** The top of the page as it shows on a phone (about 390 px wide, sharp retina quality): your name, the headline and the LinkedIn button.
2. **Framed version for slides.** The same screenshot inside a simple rounded phone outline with a soft shadow, on a plain light grey background in your sea blue palette, saved as a PNG.
3. **Optional extra.** A second screenshot further down, showing "What I bring" with the three key results, in case you want two phones side by side on the slide.

## Delivery
- The images go into your Files, ready to download and drop into a slide.
- I'll look over each image before sending to check that nothing is cut off, blurred or half-loaded.

## Technical details
- Use Playwright at a 390x844 viewport with deviceScaleFactor 3, and wait for the reveal animations and the portrait to finish loading.
- Use PIL to add the phone frame (rounded corners, bezel, shadow). Output files: `/mnt/documents/portfolio-phone.png`, `portfolio-phone-framed.png`, `portfolio-phone-results-framed.png`.
- No project files change.
