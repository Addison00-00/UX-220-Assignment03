# Accessibility check — submission evidence

## Before running axe

- [ ] Replace all placeholder text and links.
- [ ] Add meaningful alternative text to every real project image.
- [ ] Check heading order and link purpose.
- [ ] Test the site at mobile and desktop widths.
- [ ] Test keyboard navigation with Tab, Shift+Tab, Enter, and Space.
- [ ] Confirm the theme toggle and mobile menu work with keyboard.
- [ ] Check both light and dark themes for readable contrast.
- [ ] Confirm reduced-motion preferences are respected.

## Run axe DevTools

1. Open the published GitHub Pages URL in Chrome or Edge.
2. Install **axe DevTools — Web Accessibility Testing** from the browser's extension store.
3. Open Developer Tools (`F12` or `Ctrl+Shift+I`).
4. Select the **axe DevTools** panel.
5. Run a full-page scan.
6. Review every violation. Fix the actual cause in your HTML or CSS, then scan again.
7. Also test the page in both themes and at a narrow/mobile viewport.

## Screenshot evidence

Take a screenshot of the real axe results panel after your final scan. Make sure the screenshot shows:
- The axe DevTools panel and scan summary
- The number of violations / passes / incomplete checks
- Enough of the page or browser to identify that it is your portfolio

Save it in your assignment evidence folder as `axe-accessibility-results.png` and submit it wherever your instructor requests.

**Important:** This checklist is not an axe result. You must run the scan on your own published website and submit your own screenshot. Automated tools do not replace keyboard, screen-reader, and visual checks.
