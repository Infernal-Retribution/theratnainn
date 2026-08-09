# PROJECT_CONTEXT.md

Living document of the **actual** Hotel The Ratna Inn guest frontend as it exists in this repo. Prefer this over phase plans when they disagree with the code.

---

## 1. Project Summary

This is the **guest-facing website frontend** for Hotel The Ratna Inn (Dharan, Nepal): marketing pages plus a multi-step booking UI. Stack is **Vue 3** (Composition API / `<script setup>`), **Vite**, **Vue Router 4**, and **Tailwind CSS v3** used mainly for **design tokens** in `tailwind.config.js` (colors, fonts, sharp corners) plus Preflight via `@tailwind base` — almost all visual styling is **custom CSS classes and inline styles**, not Tailwind utility classes in templates.

> **Hard rule:** This is a pixel-exact Vue port of the reference static HTML file `HTLRN - CLAUDE.html`. Layout/page CSS was copied into `src/assets/main.css` (incrementally across phases; see § differences). Every component/view reuses those existing classes and inline styles. **NEVER** add new Tailwind utility classes to existing elements, **NEVER** restyle “for consistency,” **NEVER** introduce new spacing/colors/fonts not already in `main.css` or the Tailwind tokens (`gold`, `gold-light`, `gold-dark`, `surface`, `surface-container`, `on-surface`, `on-surface-variant`, `outline-variant` / Noto Serif, Be Vietnam Pro).

---

## 2. Scope

### In scope (built)

| Area | Status |
|------|--------|
| Home (`/`) | Built |
| Rooms (`/rooms`) + room detail modal | Built |
| Booking (`/booking`) multi-step form + success modal | Built (UI mock) |
| Dining (`/dining`) | Built |
| Seminar / Events (`/seminar`) | Built |
| About (`/about`) | Built |
| Shared NavBar + SiteFooter | Built |
| Client-side routing, mobile hamburger, fade page transition | Built |

### Out of scope (do not build unless explicitly asked)

- `staff.html` / staff portal
- Database or any persistence
- Backend API integration
- Real FonePay / payment processing (QR is a placeholder box)
- Real email sending (EmailJS or server)
- Passing home “quick booking” field values into the Booking page (refs exist locally only)

---

## 3. Folder Structure

Generated from the filesystem (not from a plan):

```
src/
├── App.vue                 # NavBar + fade transition + router-view + SiteFooter
├── main.js                 # createApp + router + main.css
├── assets/
│   ├── main.css            # Verbatim-style port of reference CSS (+ small post-port fixes)
│   ├── hero.png            # Present on disk; not referenced by current views
│   └── vite.svg            # Vite leftover asset; unused by pages
├── components/
│   ├── NavBar.vue
│   ├── SiteFooter.vue
│   ├── RoomCard.vue
│   ├── RoomModal.vue
│   └── SuccessModal.vue
├── data/
│   └── rooms.js            # roomData keyed object
├── router/
│   └── index.js
└── views/
    ├── HomeView.vue
    ├── RoomsView.vue
    ├── BookingView.vue
    ├── DiningView.vue
    ├── SeminarView.vue
    └── AboutView.vue

public/
├── favicon.svg
├── icons.svg
└── images/
    └── hotel-lobby.jpg     # Local About page lobby image (replaced broken Google URL)
```

Also at repo root (not Vue app source): `HTLRN - CLAUDE.html`, `DOCUMENTATION.md`, Vite/Tailwind config, `package.json`.

---

## 4. Routes

From `src/router/index.js` (`createWebHistory`, `scrollBehavior` → `{ top: 0 }`):

| Path | Name | Component | Purpose |
|------|------|-----------|---------|
| `/` | `home` | `HomeView.vue` | Landing: hero, quick book bar, promise, bento, services, newsletter |
| `/rooms` | `rooms` | `RoomsView.vue` | Room grid, amenities, price estimator, room modal |
| `/booking` | `booking` | `BookingView.vue` | 3-step reservation form + summary/map |
| `/dining` | `dining` | `DiningView.vue` | Restaurant + catering |
| `/seminar` | `seminar` | `SeminarView.vue` | Event venues + services |
| `/about` | `about` | `AboutView.vue` | Story, values, testimonials, CTA |

---

## 5. Components Inventory

### `src/components/NavBar.vue`

| | |
|--|--|
| **Props** | None |
| **Emits** | None |
| **Internal state** | `mobileOpen` (`ref(false)`); watches `route.path` and closes menu |
| **Renders** | Sticky `#main-nav`: logo, desktop `.nav-links` + Book Now, hamburger, `.mobile-menu` with router-links |

### `src/components/SiteFooter.vue`

| | |
|--|--|
| **Props** | None |
| **Emits** | None |
| **Internal state** | None (template-only) |
| **Renders** | Black footer: brand blurb, Material icon row (no real hrefs), Navigation / Company / Contact columns, copyright row |

### `src/components/RoomCard.vue`

| | |
|--|--|
| **Props** | `image` (String, required), `title` (String, required), `subtitle` (String, required), `route` (String, required) |
| **Emits** | None |
| **Internal state** | `imgFilter` — toggles grayscale on hover (matches original JS) |
| **Renders** | Fixed-height `380px` `.room-card` with overlay + title/subtitle; click → `router.push(route)` |
| **Used by** | **HomeView bento only.** Rooms / Dining / Seminar cards are **inline** markup (different height/content). |

### `src/components/RoomModal.vue`

| | |
|--|--|
| **Props** | `modelValue` (Boolean), `room` (Object \| null) — expects `name`, `price`, `desc`, `amenities[]`, `img` |
| **Emits** | `update:modelValue` |
| **Internal state** | None beyond props |
| **Renders** | `.modal-backdrop` / `.modal` room detail; Book This Room closes modal and goes to `/booking` |

### `src/components/SuccessModal.vue`

| | |
|--|--|
| **Props** | `modelValue` (Boolean) |
| **Emits** | `update:modelValue` |
| **Internal state** | None |
| **Renders** | Booking success modal; Back to Home closes and `router.push('/')` |

### Layout shell: `src/App.vue`

Not under `components/`, but owns the app chrome: `NavBar`, fade `<transition name="fade">` around `<router-view>`, `SiteFooter`. Fade CSS is **scoped in App.vue** (not in `main.css`) — a deliberate Phase 8 addition.

---

## 6. Views Inventory

### `HomeView.vue`

- **Sections:** Hero; black quick-booking bar; Our Promise + highlight card; 3-card bento (`RoomCard`); Where Business Meets Leisure; newsletter CTA; toast
- **State:** `checkinDate`, `checkoutDate`, `guests`, `roomType`, `newsletterEmail`, `subscribed`, `toastVisible`, `toastMsg`; `bentoCards` constant
- **Imports:** `RoomCard`, `useRouter`
- **Note:** Quick-book fields are bound but **not** forwarded to Booking

### `RoomsView.vue`

- **Sections:** Hero; Sanctuary Collection intro; asymmetric room grid (Deluxe / Twin / Studio / Suite — **inline** cards); amenities `.grid-4`; Plan Your Stay estimator; `RoomModal`
- **State:** `modalOpen`, `selectedRoom`, `estRoom`, `estNights`, `estGuests`
- **Computed:** `estimatedTotal` via `Intl.NumberFormat('ne-NP')`
- **Imports:** `roomData` from `../data/rooms.js`, `RoomModal`, `useRouter`

### `BookingView.vue`

- **Sections:** Hero; 3 step tabs; Step 1 personal info; Step 2 stay details; Step 3 payment (FonePay / Cash) + QR block; right column summary, map iframe, contact, amenity mini-grid; `SuccessModal`; toast
- **State:** `currentStep`, `selectedPayment`, `successOpen`, reactive `bookingForm`, `toastVisible` / `toastMsg`, `roomOptions`
- **Computed:** `selectedRoomOption`, `sumRoom`, `sumCheckin`, `sumCheckout`, `nights`, `sumNights`, `sumTotal`
- **Imports:** `SuccessModal` only (does **not** import `rooms.js`)

### `DiningView.vue`

- **Sections:** Hero; Refined Atmosphere + meal times; Outside Catering 3-card grid (inline); Plan Your Event `tel:` CTA
- **State:** None (static template)
- **Imports:** None

### `SeminarView.vue`

- **Sections:** Hero; Weddings / Corporate / Social cards (inline); 6 `.value-card` services; CTA with `tel:` + Enquire Online → `/booking`
- **State:** None beyond `useRouter`
- **Imports:** `useRouter`

### `AboutView.vue`

- **Sections:** Hero; two-column story + lobby image; Core Values; testimonials; Book Your Stay CTA → `/booking`
- **State:** None beyond `useRouter`
- **Imports:** `useRouter`
- **Image note:** Lobby uses `/images/hotel-lobby.jpg` (local), not the original Google `aida-public` URL

---

## 7. Data Files

### `src/data/rooms.js`

Exports **`roomData`**: a **plain object** keyed by room id (not an array).

```js
export const roomData = {
  deluxe: { ... },
  twin: { ... },
  studio: { ... },
  suite: { ... },
}
```

Each entry shape (exact field names in code):

| Field | Type | Meaning |
|-------|------|---------|
| `name` | string | Display name |
| `price` | string | Preformatted NPR string, e.g. `'रू 4,500'` |
| `desc` | string | Long description (**not** `description`) |
| `amenities` | string[] | Tag labels for the modal |
| `img` | string | Image URL (**not** `image`) |

Keys used by RoomsView: `'deluxe' | 'twin' | 'studio' | 'suite'`.

---

## 8. Known Mocks / Placeholders

| Trigger | What actually happens |
|---------|------------------------|
| **Confirm Reservation** (`submitBooking`) | Client validation only: requires name/email/phone (else toast + step 1); requires check-in/check-out (else toast + step 2); on success sets `successOpen = true`. **No network request.** |
| **Success modal** | Local UI only; claims email was sent — no email is sent |
| **FonePay QR** | Dashed placeholder box with `qr_code_2` icon; copy says a unique QR will be emailed later — **not implemented** |
| **Cash on Arrival** | UI selection only; no payment record |
| **Newsletter Subscribe** | Sets `subscribed = true`, shows toast + inline thank-you line; **no mailing list API** |
| **Home Check Availability** | `router.push('/booking')` only — does not pass dates/guests/room type |
| **Room modal Book This Room** | Closes modal + navigates to `/booking` — does not preselect that room in the form |
| **Footer social icons** | `cursor: pointer` only; no `href` |
| **Careers / Privacy / Terms** | `href="#"` placeholders |
| **Most photos** | Still Google `lh3.googleusercontent.com/aida-public/...` placeholders (~27 refs); About lobby is the local exception |
| **Google Maps iframe** | Embedded map URL (works if network allows); not a custom map integration |

---

## 9. Rules For Future Changes

1. Before adding UI, check `HTLRN - CLAUDE.html` and `src/assets/main.css` for existing markup/classes — **reuse**, don’t reinvent.
2. **Never** add Tailwind utility classes (`flex`, `p-4`, `md:grid-cols-2`, etc.) to elements that already use classes from `main.css` / the source HTML.
3. **Never** modify copied rules in `main.css` unless explicitly asked (exception: only when the user requests a concrete fix, e.g. Material Symbols / `user-select`).
4. Tailwind tokens in `tailwind.config.js` are for optional utility use on **genuinely new** surfaces — not for re-skinning ported pages.
5. Genuinely new features not in the original HTML (e.g. route **fade transition**, router **scrollBehavior**, local lobby image, nav `user-select` / Material Symbols font-family hardening) must be called out as **new**, styled minimally, and kept consistent with existing tokens — do not invent a new visual language.
6. Keep sharp corners (`borderRadius` default `0`); do not round UI “to modernize.”
7. Staff portal, DB, real payments, and real email stay out of scope until explicitly requested.

---

## Appendix — Notable differences vs phase plans (for decision)

See the chat summary after this file was written; key factual deltas:

1. **`main.css` was not fully present after Phase 1** — CSS was ported in waves as layout/pages were built.
2. **`RoomCard` is Home-only** — plan language sometimes implied broader reuse; Rooms/Dining/Seminar cards are inline.
3. **Room fields are `desc` / `img`**, not `description` / `image`.
4. **About lobby image** was replaced with `/images/hotel-lobby.jpg` after a broken `aida-public` URL.
5. **Post-port CSS/behavior additions** beyond the HTML: Material Symbols `font-family` + `user-select`; nav `user-select`; App.vue fade transition; router `scrollBehavior`.
6. **Home newsletter** shows an extra subscribed message line not in the original HTML.
7. **Leftover assets** `src/assets/hero.png` and `vite.svg` exist but are unused by current views.
