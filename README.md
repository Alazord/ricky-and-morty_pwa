# Rick and Morty Explorer

A Progressive Web App for browsing every character and episode from the [Rick and Morty API](https://rickandmortyapi.com/). Pages you have visited keep working offline.

## Stack

- [Next.js 16](https://nextjs.org/) App Router with React 19 Server Components
- TypeScript (strict)
- Tailwind CSS 4
- Data from the Rick and Morty GraphQL API, fetched on the server and cached for a day
- A small hand-written service worker (`public/sw.js`) and a generated web app manifest (`src/app/manifest.ts`)
- Vitest and Testing Library for tests, ESLint with `eslint-config-next`

## Getting started

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm test` | Run the tests |
| `npm run lint` | Lint the project |
| `npm run typecheck` | Type-check the project |

## Routes

| Route | Page |
| --- | --- |
| `/characters?name=&page=` | Character grid with search and pagination |
| `/character/[id]` | Character details and the episodes they appear in |
| `/episodes?name=&page=` | Episode list with search and pagination |
| `/episode/[id]` | Episode details and its characters |
| `/offline` | Shown when a page is opened offline before it was cached |

## Offline support

The service worker only registers in production builds (`npm run build && npm start`). It precaches the offline page, serves build assets and images from cache, and fetches pages network-first, falling back to the cached copy and then to `/offline`. Bump `VERSION` in `public/sw.js` to clear old caches.

## Project layout

```
src/
  app/          routes, layout, manifest, loading/error/not-found states
  components/   UI components
  lib/          API client and URL parameter helpers
public/         service worker, logo and app icons
```
