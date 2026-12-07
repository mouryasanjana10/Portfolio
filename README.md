# Sanjana Mourya — The Curious Designer

Standalone local portfolio built with React, TypeScript, Vite, self-hosted Manrope and Instrument Serif, CSS, and original SVG artwork.

## Run locally

Use Node 22.12 or newer. From this directory:

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. To preview the production files:

```sh
npm run build
npm run preview
```

The production entry is `dist/index.html`. Serve it over HTTP. The portfolio currently uses root-relative media URLs and assumes an origin-root installation.

## Editing

- `src/content.ts` contains profile details, skills, project entries and optional fields for confirmed contributions, future scope and lessons. Its `pendingContent` list records editorial gaps.
- `src/referenceProjects.ts` contains the two verified project records copied from [the source portfolio](https://github.com/RishitaSriya/Tech-Portfolio/blob/main/src/data/projects.ts). The corresponding original images are in `public/images/projects/`.
- `src/App.tsx` contains section copy, navigation, project presentations, education, Always Learning and contact. `src/Artwork.tsx` contains the project covers.
- `src/components/` contains CursorGrid and AccordionGallery adapted from the user-supplied React Bits source. The gallery adds keyboard focus movement and project selection callbacks. Cursor motion is disabled for reduced-motion preferences and touch input.
- Design tokens and responsive layout rules are in `src/styles.css`, with aqua accents, portrait cropping and gallery overrides in `src/refresh.css`. The supplied photo is `public/images/sanjana.jpeg` and uses a responsive CSS crop.
- Edit the search and social metadata in `index.html`. When a public domain is chosen, set the absolute social image and canonical URLs there.

## Project provenance

Memento and Smart Emergency Traffic Routing retain the reference source’s descriptions, categories, features, technology stacks, prototype statuses, repository links and screenshots. The source lists no live demo for either project. Personal contributions and lessons are omitted until confirmed.

NeuroSite AI is in research and development. DermaDost is in ideation and planning. Both use original illustrations labeled as concepts. The supplied information does not identify an implementation stack for either.

## Browser verification

Run `npm run build`, then `node tests/browser.mjs`. The check starts a temporary local server for the built files. It uses a locally installed Chromium browser. Set `CHROMIUM_PATH` to the browser executable if it is outside a standard location.

The checks cover 360, 390, 430, 768, 1024, 1440 and 1920 px layouts, project views, image loading, dialog focus return, navigation, accordion selection, cursor-grid response, clipboard confirmation and browser errors. Desktop and mobile screenshots are written to `qa/`.
