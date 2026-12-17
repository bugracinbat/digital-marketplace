# Vehicle Marketplace

A frontend prototype for browsing vehicles and exploring marketplace workflows using React, TypeScript, React Router and styled-components.

## Engineering overview

- `src/App.tsx` defines the shared layout and routes for home, vehicle listings, watchlist and account.
- `src/pages/Vehicles.tsx` contains the vehicle catalog and filter controls.
- `src/pages/Watchlist.tsx` illustrates the watchlist and empty-state interface.
- Shared vehicle cards and theme tokens help separate presentation from page-level logic.

## Local development

```bash
npm install
npm run dev
```

Open the URL printed by Vite.

```bash
npm run lint
npm run build
npm run preview
```

## Scope and next steps

Listings and watchlist entries currently use sample data. This is a standalone portfolio prototype, not a live marketplace or employer codebase. API integration, persistent watchlists, server-state management and end-to-end tests are next steps.
