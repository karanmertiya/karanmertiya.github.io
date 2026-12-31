# Karan Mertiya — Engineering portfolio

This repository contains the responsive Next.js portfolio and a static
GitHub Pages exporter. Project data lives in `data/projects.ts` and technical
notes in `data/blog.ts`. The visual system and responsive styles live in
`app/globals.css`.

## Run locally

```sh
npm ci
npm run dev
npm run build
```

## Generate the GitHub Pages site

With Node.js 22.18 or newer, generate the static pages into a separate directory

```sh
node --experimental-strip-types scripts/export-pages.mjs ../pages-export
```

The output contains the homepage, project library, case studies, notes,
about and timeline pages, styles and locally served fonts. Copy those
generated files into the `karanmertiya.github.io` repository
when publishing. Keep its `CNAME` file. The Pages repository contains generated
files and is not a second source of project descriptions.

Project descriptions deliberately omit unverified speedups and model metrics.
Add measured results only when the experiment and its conditions are available.
