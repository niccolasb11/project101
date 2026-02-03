# Family Calendar

A React web app that shows a shared calendar for two parents and four kids, each with a distinct color. Switch between **daily**, **weekly**, **monthly**, and **annual** views and toggle whose calendar is visible.

## Run locally

```bash
npm install
npm run dev
```

Then open the URL shown in the terminal (e.g. `http://localhost:5173`).

## Build

```bash
npm run build
npm run preview   # optional: preview production build
```

## What’s included

- **Views:** Daily (hourly slots), Weekly (7-day grid), Monthly (classic month grid), Annual (12 mini months).
- **Family members:** Me, Wife, Kid 1–4, each with a fixed color (defined in `src/theme.js` and `src/index.css`).
- **Legend:** Click a member in the legend to show/hide their events.
- **Navigation:** Previous/Next and a clickable “today” label to jump to the current date.
- **Assets:** SVG icons for calendar and view types (in `src/assets/icons/`). No image assets yet; all icons are inline SVGs.

## Later: Google & Apple Calendar

Planned integration with Google Calendar and Apple (CalDAV/iCloud) is described in [docs/CALENDAR_INTEGRATION.md](docs/CALENDAR_INTEGRATION.md), including how we’ll map their APIs to the same event format this app already uses.

## Stack

- **React 18** + **Vite**
- Plain CSS with design tokens (family colors, spacing, radii) in `src/index.css`
