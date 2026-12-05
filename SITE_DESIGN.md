# Website design

The site is a single professional portfolio with five pages. Home stays a one-screen overview. Work contains professional experience and the certifications section at `/work#certifications`. Projects contains expandable case studies and reports. Timeline retains the scrollable life-story view. Contact contains the public message form and contact links.

## Shared design

- Use the existing light and dark backgrounds, `#fcfcfc` and `#040404`. The HTML sets the palette before scripts or stylesheets load. The saved theme follows visitors between pages.
- Keep the circular portrait and self-hosted Newsreader Italic name on Home. Use Newsreader Italic for reading-page headings, with the shared sans-serif body type and underlined links.
- Keep Home and Timeline within the viewport and build scrollable reading pages around a centered 640px column. Account for the fixed bottom dock when scrolling to a section.
- The same dock serves all five pages. Desktop shows one row of icons with labels. Mobile shows five shortcuts and retains the plus menu, hold-to-reveal labels, steering gestures, and optional haptic feedback. Respect reduced motion and preserve keyboard access.

## Content

The résumé and project reports live in `public/files`. Project case studies and certificates are in `src/pages/portfolio-projects.js` and `src/pages/portfolio-credentials.js`. The timeline content is in `src/pages/timeline-data.js`. Contact uses FormSubmit and falls back to a direct email link. The portfolio has no account system or Firebase runtime dependency.

## Development and deployment

The owner requests deployment after website changes. After checks pass, refresh the repository-root publication files, commit the relevant changes, push to main, and verify the GitHub Pages deployment.

```sh
npm ci
npm run lint:site
npm run test:site
npm run build
npm run build:pages-root
```

The Actions build publishes only the current pages and assets. The SPA fallback redirects old portfolio bookmarks to their corresponding top-level pages. Other retired routes resolve to Home.
