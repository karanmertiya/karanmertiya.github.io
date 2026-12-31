# Portfolio source

This repository is the canonical source for the Next.js portfolio and the
project descriptions used by the GitHub Pages site. Edit `data/projects.ts`
to update project information.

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

The output contains `index.html`, `styles.css` and the two existing case-study
URLs. Copy those generated files into the `karanmertiya.github.io` repository
when publishing. Keep its `CNAME` file. The Pages repository contains generated
files and is not a second source of project descriptions.

Project descriptions deliberately omit unverified speedups and model metrics.
Add measured results only when the experiment and its conditions are available.
