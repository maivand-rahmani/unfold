# Unfold

**See how computation works.**

Unfold is a visual, interactive encyclopedia of computer science. It makes invisible systems tangible through code-driven cinematic scenes, meaningful experiments and technically accurate explanations.

The product is an explorable collection of original lessons, not a conventional coding course or a collection of pre-rendered videos. Each lesson has its own artistic identity.

Working domain: `unfold.maivand.dev` (proposed; no deployment or DNS change yet).

Hosting config: `vercel.json` tells Vercel to build this as a Next.js app.

## Start here

- [Product vision](docs/vision.md) — what we are building and the learning experience.
- [Platform design direction](docs/platform-design.md) — the digital museum identity, navigation and discovery pages.
- [Lesson creative direction](docs/creative-direction.md) — cinematic visual explanations and independent lesson art direction.
- [Architecture](docs/architecture.md) — hybrid FSD for the platform and independent lesson modules.
- [First collection](docs/collection.md) — the initial 15 lessons and curated journeys.
- [Development roadmap](docs/roadmap.md) — a practical starting sequence, not a gate-heavy process.
- [Agent guidance](AGENTS.md) — how to work on the project.

## Develop locally

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Open the development server on port 3000. Home, Atlas, Journeys, Library, and Search share one catalog. Collection 01 includes all 15 exhibitions listed in the [collection guide](docs/collection.md). Each includes a guided Watch mode, an adjustable Explore mode, and a technical Understand section.

The homepage opens with the Living Sculpture, a code-drawn artwork about finding one record among many, above a selection of exhibitions on the Exhibition Wall. Database Indexing and Inside a CPU have their own exhibitions. The other 13 lessons are prototypes.

Run `npm test` to check the computational models and `npm run build` for a production build. For desktop and mobile browser checks, install Playwright Chromium with `npx playwright install chromium`, then run `npm run test:e2e` after the build. Set `PLAYWRIGHT_CHROMIUM_EXECUTABLE` to use an installed Chromium binary.

A new lesson is a folder in `src/lessons` and one line in `src/lessons/registry.json`. See [architecture](docs/architecture.md).

The application uses local content and requires no service credentials.

## Author

Built by **[Maivand Rahmani](https://maivand.dev)**.

- Portfolio: [maivand.dev](https://maivand.dev)
- GitHub: [@maivand-rahmani](https://github.com/maivand-rahmani)
