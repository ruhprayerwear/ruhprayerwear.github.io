# RÛH — روح

Static site for the RÛH isdal brand (إسدالات). No build step, no dependencies, no server code.

- `index.html` — the coming-soon page. This is what the site root serves.
- `coming-soon.css` — styles for that page.
- `.nojekyll` — tells GitHub Pages to serve the files exactly as they are.

The working prototype (home, products, product pages, cart) sits in its own folder that the
site does not link to and that is marked noindex. It is not part of the public page and is
meant for review only.

Deployment: GitHub Pages, branch `main`, folder `/` (root). Free, no build.
