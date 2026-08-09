# Hotel The Ratna Inn — Guest Website (Vue 3)

Guest-facing marketing and booking UI for Hotel The Ratna Inn (Dharan, Nepal).

## About

It covers the guest site only: Home, Rooms, Booking, Dining, Seminar, and About.

The staff portal, database, and real backend / payment / email integrations are explicitly out of scope for this phase.

## Tech Stack

Versions from `package.json`:

- **Vue** `^3.5.40`
- **Vite** `^8.2.0`
- **Vue Router** `^4.6.4`
- **Tailwind CSS** `^3.4.19` — design tokens / Preflight only; layout CSS is a verbatim port of the original hand-written stylesheet in `src/assets/main.css`
- **PostCSS** + **Autoprefixer** (Tailwind pipeline)

## Getting Started

**Prerequisites:** Node.js (no `engines` field in `package.json`; this repo was run with Node `v22.17.0`).

```bash
npm install
npm run dev
```

Dev server: [http://localhost:5173/](http://localhost:5173/) (Vite default).

```bash
npm run build    # production build → dist/
npm run preview  # preview the production build
```

## Project Structure

```
src/
├── App.vue           # Shell: nav, fade transition, router-view, footer
├── main.js           # App bootstrap
├── assets/           # Global CSS (main.css) + leftover static assets
├── components/       # NavBar, SiteFooter, RoomCard, RoomModal, SuccessModal
├── data/             # Shared data (rooms.js)
├── router/           # Vue Router routes
└── views/            # One view per page
```

## Pages

| Route | Page | Description |
|-------|------|-------------|
| `/` | Home | Hero, quick book bar, promise, bento cards, services, newsletter |
| `/rooms` | Rooms | Room grid, amenities, price estimator, room detail modal |
| `/booking` | Booking | 3-step reservation form, summary, map, success modal (mock) |
| `/dining` | Dining | Restaurant info, meal times, catering |
| `/seminar` | Seminar | Event venues, services, enquire CTA |
| `/about` | About | Story, values, testimonials, book CTA |

## Design System Note

Visual styling is a verbatim port from `HTLRN - CLAUDE.html`. Prefer existing classes in `src/assets/main.css` over new Tailwind utilities on ported elements.

Full rules, component inventory, and mocks: **[PROJECT_CONTEXT.md](./PROJECT_CONTEXT.md)**.

## Known Limitations / Mocked Features

- Booking submit validates locally and opens a success modal — **no backend**
- FonePay shows a **placeholder QR**, not a live merchant code
- Newsletter subscribe is **UI-only** (toast / local flag; no email list)
- Most images are still Google-hosted placeholders

Production checklist: **[DOCUMENTATION.md](./DOCUMENTATION.md)** → Go-Live Checklist.
