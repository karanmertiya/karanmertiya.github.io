# Karan Singh Mertiya · Engineering portfolio

A responsive, editorial portfolio built with Next.js. The homepage presents Projects, Timeline, Notes and Profile in that order. Project details and full technical notes have their own pages.

## Run locally

```sh
npm ci
npm run dev
npm run build
```

## Edit content

Project descriptions, milestones and repository links live in `data/projects.ts`. Notes and their photo credits live in `data/blog.ts`. The profile appears in `components/ProfilePanel.tsx` and the visual system lives in `app/globals.css`.

The résumé download currently generates a project résumé from the project data. Replace it with your own PDF in `public` and update `components/ResumeDownload.tsx` if you have a separate CV.

## GitHub Pages

With Node.js 22.18 or newer, generate a static copy into a separate directory.

```sh
node --experimental-strip-types scripts/export-pages.mjs ../pages-export
```

The export includes the homepage, project details, full notes, timeline, profile, local fonts, photos and a downloadable PDF. Copy the contents into your GitHub Pages repository. Preserve any existing `CNAME` file.

## Image credits

Photographs are illustrative and are credited on each note page. The silicon wafer photograph is by Inductiveload and is public domain. The integrated circuit photograph is by Epop and the copy book photograph is by Daderot, both released under CC0. Source links are included in `data/blog.ts`.

Project descriptions omit unverified speedups and model metrics. Add measured results with the experiment conditions when available.
