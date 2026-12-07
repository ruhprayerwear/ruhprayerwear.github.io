# RÛH — روح

Static site for the RÛH isdal brand (إسدالات). No build step, no dependencies, no server code.

- `index.html` — the coming-soon page. This is what the site root serves.
- `coming-soon.css` — styles for that page.
- `preview/` — the full working prototype: home, products, product, cart, about. It uses
  placeholder photos (SVG), placeholder names and prices, and builds WhatsApp orders.
  It is kept for internal review, not for sharing with customers.
- `.nojekyll` — tells GitHub Pages to serve the files exactly as they are.

Deployment: GitHub Pages, branch `main`, folder `/` (root). Free, no build.

The order WhatsApp number used by the prototype lives in `preview/app.js` (`WA`).
