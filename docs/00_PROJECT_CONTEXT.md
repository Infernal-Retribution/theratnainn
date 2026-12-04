# 00 — Project Context (Staff Portal Rebuild)

Living source of truth for the **staff portal rebuild**. Guest-site facts remain in root [`PROJECT_CONTEXT.md`](../PROJECT_CONTEXT.md) and [`DOCUMENTATION.md`](../DOCUMENTATION.md) — cite those; do not re-derive them here.

**Active working docs from this point forward: this file and 05_BUILD_SPEC.md only. Phases 0–3 outputs are archived for reference, not for active editing.**

---

## Established project facts (do not re-verify)

- Guest-facing site with an established design system already exists: `index.html` / `DOCUMENTATION.md` — gold `#BE8C32`, black, Noto Serif + Be Vietnam Pro, sharp corners, 1280px max-width. (Also reflected in root `PROJECT_CONTEXT.md` §1 and `staffp blueprint/ratna_heritage/DESIGN.md`.)
- Staff portal is being rebuilt from blueprint folders under `staffp blueprint/`. Each operational screen folder is expected to contain `code.html` (static page) and a screenshot mockup.
- Blueprint folders present on disk:
  - `bookings_management`
  - `check_in_out`
  - `customer_database`
  - `guest_orders_management`
  - `guests_database`
  - `housekeeping_maintenance`
  - `menu_management`
  - `messages`
  - `payment_verification`
  - `ratna_heritage`
  - `revenue_dashboard`
  - `rooms_management`
  - `staff_dashboard`
  - `staff_login_hotel_the_ratna_inn`
  - `staff_management`
  - `system_settings`
- Existing `DOCUMENTATION.md` staff panels (`staff.html`): `dashboard`, `bookings`, `checkinout`, `rooms`, `housekeeping`, `payments`, `revenue`, `guests`, `staff`, `messages`, `settings`.
- Root `PROJECT_CONTEXT.md` currently marks staff portal as **out of scope** for the Vue guest app until explicitly requested — this docs track is that request.

---

## Filesystem notes (observed, not assumed as product truth)

- Screenshot files on disk are named `screen.png` (not `screen.jpg`). Cite as `{folder}/screen.png` when referring to the actual asset.
- `ratna_heritage/` currently contains only `DESIGN.md` (no `code.html`, no screenshot).
- Folder count on disk is **16** named folders (including `ratna_heritage`); briefing text said “14 folders.”

---

## Phase checklist

| Phase | Name | Status |
|-------|------|--------|
| 0 | Inventory → `docs/archive/01_INVENTORY.md` (archived — see /docs/archive/) | Done |
| 1 | Feature extraction → `docs/archive/02_FEATURES.md` (archived — see /docs/archive/) | Done |
| 2 | Connections & blueprint → `docs/archive/03_BLUEPRINT.md` (archived — see /docs/archive/) | Done |
| 3 | Design system audit → `docs/archive/04_DESIGN_AUDIT.md` (archived — see /docs/archive/) | Done |
| 4 | Consolidated build spec → `docs/05_BUILD_SPEC.md` | Done |
| 5 | Implementation (one panel at a time) | In progress |

### Phase 5 panel checklist (start only after Phase 4 confirmed)

| Order | Panel / folder | Status |
|-------|----------------|--------|
| 1 | `staff_dashboard` | Done |
| 2 | `bookings_management` | ✅ Done |
| 3 | `check_in_out` | ✅ Done |
| 4 | `rooms_management` | ✅ Done |
| 5 | `housekeeping_maintenance` | ✅ Done |
| 6 | `guests_database` / `customer_database` | ✅ Done |
| 7 | `payment_verification` | ✅ Done |
| 8 | `revenue_dashboard` | ✅ Done |
| 9 | `menu_management` / `guest_orders_management` | ✅ Done |
| 10 | `messages` | ✅ Done |
| 11 | `staff_management` | ✅ Done |
| 12 | `system_settings` | ☐ |
| 13 | `ratna_heritage` | ☐ |
| 14 | `staff_login_hotel_the_ratna_inn` — paused — dev role switcher used instead, see Decisions. | ☐ |

### Implementation notes

bookings_management: verified/completed 2026-08-10 — see files
src/data/staff/bookings.js, src/components/staff/BookingsStatRow.vue,
BookingsCalendar.vue, BookingDetailPanel.vue, view at
src/views/staff/BookingsView.vue, route wired to /staff/bookings.

check_in_out: built with mock data (src/data/staff/checkinout.js),
components CheckInOutStats / DailyRoster / RoomInventoryWidget /
RecentTransactionsList in src/components/staff/, view at
src/views/staff/CheckInOutView.vue (route /staff/checkin). Walk-in
form intentionally not built (OQ7).

rooms_management: built with mock data (src/data/staff/rooms.js),
staff-specific room card/grid (not guest RoomCard) in
src/components/staff/, view at src/views/staff/RoomsManagementView.vue,
route wired to /staff/rooms. 'Manage Guest' action left as TODO comment
— will route to /staff/guests once guests_database panel exists.

housekeeping_maintenance: built with mock data
(src/data/staff/housekeeping.js), view at
src/views/staff/HousekeepingView.vue, route wired to
/staff/housekeeping. Dashboard's 'View Log' now routes here. 'Assign
Staff' remains a stub — no assignment UI built yet.

guests_database + customer_database: built as two separate panels per
the Guest panel split decision. guests_database derives in-house guest
data from bookings.js/checkinout.js (src/data/staff/guestsInHouse.js),
route /staff/guests, both roles have access. customer_database uses
standalone mock data (src/data/staff/customers.js), route
/staff/customers, Super Admin only. 'Guest Requests' screen still not
built — remains an open question.

payment_verification: built with mock data (src/data/staff/payments.js),
view at src/views/staff/PaymentVerificationView.vue, route wired to
/staff/payments, Super Admin only per role matrix (route itself still
technically reachable by direct URL — auth deferred). FonePay-only per
Decisions; Visa/Bank Transfer/UPI intentionally not built. Currency
corrected to NPR (blueprint used ₹).

revenue_dashboard: built with mock data (src/data/staff/revenue.js),
view RevenueDashboardView.vue → /staff/revenue (admin only). NPR
currency ($ → NPR). Chart bars from code.html heights (not empty PNG).
No glass-card. Export CSV / Generate Report / View All Activity stubbed.

Verified 2026-08-10: all 9 panels through revenue_dashboard confirmed built and routed correctly (view files exist, routes point to real components, not placeholders). No drift found.

menu_management + guest_orders_management: built as a pair, menu Super
Admin only, orders both roles per Decisions judgment call. Menu→Orders
visibility filter connection verified working. Several buttons remain
non-functional stubs (Create New Item, Print Menu, View Full Inventory,
bulk visibility actions, Add Order to Account, order row more_vert,
View All Historical Orders) — deferred, not forgotten.

messages: built with mock data (src/data/staff/messages.js),
three-pane layout (MessageThreadList / MessageChatPane /
MessageChannelDetails) at src/views/staff/MessagesView.vue,
route wired to /staff/messages, both roles. Send message and quick
alert buttons are genuinely functional (append to selected thread),
not stubs. Archive All Chats and View All Files remain stubs.

staff_management: built with mock data (src/data/staff/team.js), view
at src/views/staff/StaffManagementView.vue, route wired to /staff/team,
Super Admin only. Department/status filters confirmed working. Marcus
star rating deliberately set to 4 (per existing HTML-preferred
resolution of the code.html/screen.png discrepancy). Onboard New Staff
and row more_vert remain stubs — contents not verified in blueprint.

---

## Decisions

**Nav shells (resolves former OQ5):**
Single portal, role-gated. "Management Suite" and "Super Admin" blueprint
shells are NOT two products — they are role-filtered views of one shell.
Two roles only: **Super Admin** and **Staff** (no separate Front
Desk/Housekeeping roles — confirmed by user, staff duties overlap).

Role matrix (proposed — re-verify against 02_FEATURES.md's Role column
per-panel when writing 05_BUILD_SPEC.md; flag DISCREPANCY if evidence
conflicts rather than silently overriding):

| Panel | Super Admin | Staff |
|---|---|---|
| dashboard | ✅ | ✅ |
| bookings_management | ✅ | ✅ |
| check_in_out | ✅ | ✅ |
| rooms_management | ✅ | ✅ |
| housekeeping_maintenance | ✅ | ✅ |
| guests_database (in-house) | ✅ | ✅ |
| customer_database (master CRM) | ✅ | ❌ |
| payment_verification | ✅ | ❌ |
| revenue_dashboard | ✅ | ❌ |
| menu_management | ✅ | ❌ |
| guest_orders_management | ✅ | ✅ |
| messages | ✅ | ✅ |
| staff_management | ✅ | ❌ |
| system_settings | ✅ | ❌ |

Note: `guest_orders_management` Staff-access and `customer_database`
Admin-only are user judgment calls, not re-derived from blueprint nav
evidence (blueprint places both in the "Super Admin" shell) — flagged
here so they aren't mistaken for verified facts.

**Guest panel split (resolves former OQ6):**
- `guests_database` panel = CURRENT / IN-HOUSE guests only (active
  booking / currently checked in). Live view derived from
  `bookings_management` + `check_in_out` state, NOT a standalone table.
- `customer_database` panel = MASTER guest record — every guest, past
  and present (the CRM). Canonical guest schema source.
- DOCUMENTATION.md's single `guests` panel is now effectively two
  panels — flag as a doc-update TODO, not a build blocker.
- The "Guest Requests" nav-active label on customer_database (see
  02_FEATURES.md) is NOT resolved by this decision — may point to a
  still-missing screen. Stays open, see Open Questions (former OQ13).

**Payment methods (resolves former OQ10):**
Build FonePay only for v1, per DOCUMENTATION.md. Visa / Bank Transfer /
UPI from the payment_verification blueprint are DEFERRED — do not build
UI for them yet. Carry forward as backlog item in 05_BUILD_SPEC.md so
they are not silently dropped.

**Tech stack (resolves former OQ4):**
The staff portal will be built as Vue 3 (Composition API) routes inside
the EXISTING guest-facing Vue app — not a separate HTML site. Routes
live under a `/staff` path prefix. Vue Router handles role-gated access
(Super Admin / Staff, per the role matrix already in this file). Since
no backend/database exists yet, this build phase uses a mocked data
layer (plain JS objects or a simple Pinia store) standing in for real
API calls — every panel must be built so that swapping mock data for a
real API later (per DATABASE_SCHEMA.md) doesn't require restructuring
the component.

**Auth/Authorization: DEFERRED (supersedes Phase 5.0 router-guard plan)**
Real login gating, redirects, and role enforcement are NOT built yet.
Reason: need to visually verify each panel works before wiring access
control around it. Replacement approach for now:
- No `beforeEach` redirect guard. Every /staff/* route is directly
  reachable without logging in.
- Mock session (`src/data/staff/session.js`) stays, but instead of a
  real login form gating it, add a simple DEV-ONLY role switcher
  (e.g. a small dropdown fixed in the StaffLayout sidebar/topbar:
  "Viewing as: Super Admin / Staff") that just sets session.role
  directly, so panels can be tested under both roles without a login
  step.
- staff_login_hotel_the_ratna_inn panel build is PAUSED — not skipped
  permanently, just moved to the end of the build order, after all
  other panels are visually working. Real auth (login form wired to
  a real check, redirects, session persistence) comes back as its own
  phase once the dev role switcher is no longer needed.
- Sidebar nav items still filter by role (per existing role matrix) so
  you can see the role-gating UI behavior even without real auth.

---

## Backlog

Non-functional stub buttons across built panels need a pass once all panels are visually complete — list to revisit: menu/orders stubs above, plus earlier panels' Assign Staff (dashboard/housekeeping), Modify/Send Invoice (bookings), Export CSV/Add New Guest (customers), Manual Entry/Export Report (payments), Generate Report/Export CSV (revenue).

## Open Questions

1. Briefing referred to `screen.jpg`; on-disk assets are `screen.png` for every folder that has a screenshot. Prefer which name in citations going forward? (Current convention: cite the real path `screen.png`.)
2. Briefing said “14 folders”; filesystem has 16 named folders under `staffp blueprint/` (including `ratna_heritage`). Which two (if any) are out of rebuild scope?
3. `ratna_heritage/` has only `DESIGN.md` — no `code.html` / screenshot. Is it a design-token source only, or is a UI screen missing? *(Phase 0–3 treat as token source only.)*
4. Root `PROJECT_CONTEXT.md` still says staff portal is out of scope for the Vue guest app. Should staff rebuild live as separate HTML, Vue routes, or another stack? **NOT YET VERIFIED** beyond this docs track.
5. **`menu_management` / `guest_orders_management`:** in Super Admin nav blueprints but absent from `DOCUMENTATION.md` panel table — add as new panels?
6. **Login post-auth target:** `staff_login_hotel_the_ratna_inn/code.html` has no href to dashboard/admin after Sign In.
7. **Walk-in form:** `DOCUMENTATION.md` describes walk-in on check-in; `check_in_out` inventory has no walk-in form.
8. **Currency:** blueprints mix `$` and `₹`; guest site/docs use NPR/`रू`.
9. **Settings address:** `system_settings` footer shows New Delhi; guest project context is Dharan, Nepal (`PROJECT_CONTEXT.md`).
10. **Guest Requests:** Management Suite nav item; only `customer_database` page uses it as active — is a distinct Guest Requests screen missing?
11. Confirmed HTML↔PNG content DISCREPANCIES to resolve in build: payment `+12%` vs `-12%`; revenue chart bars vs empty; Marcus stars 4 vs 5 (`docs/01_INVENTORY.md`).
12. Guest-site 'Staff Login' button currently routes straight to /staff/dashboard (auth deferred). Needs to route to /staff/login and use real label logic once the login panel is un-paused (end of Phase 5 order).

---

## Ground rules (every phase)

1. Never state a feature/field/button/connection exists unless `code.html` and/or `screen.png` was opened and read. Otherwise write **NOT YET VERIFIED**.
2. Every claim in output docs must cite `{folder}/code.html` or `{folder}/screen.png` (or `ratna_heritage/DESIGN.md` where applicable).
3. If `code.html` and `screen.png` disagree, record both and flag **DISCREPANCY**.
4. Unresolved cross-references → **OPEN QUESTION** here; do not guess.
5. Phases 0–2: observation/documentation only. Design/build only in Phase 3+.
6. After each phase: mark checklist Done; append new Open Questions here.
