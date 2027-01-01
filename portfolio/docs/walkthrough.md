# Portfolio structure

The homepage presents four sections in order.

1. Projects links to individual case studies.
2. Timeline lists dated milestones first, followed by projects without a recorded date.
3. Notes links to complete technical articles with credited photographs.
4. Profile contains a short biography, contact links and a downloadable project résumé.

The Next.js routes live in `app`. Shared components live in `components`. Project and note content lives in `data`. The responsive visual system lives in `app/globals.css`.

The static exporter in `scripts/export-pages.mjs` creates a GitHub Pages version with local fonts, images and a PDF. See the README for commands.
