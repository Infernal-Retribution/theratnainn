# 00 — Project Context (Staff Portal Rebuild)

Living source of truth for the **staff portal rebuild**. Guest-site facts remain in root [`PROJECT_CONTEXT.md`](../PROJECT_CONTEXT.md) and [`DOCUMENTATION.md`](../DOCUMENTATION.md) — cite those; do not re-derive them here.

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
| 0 | Inventory → `docs/01_INVENTORY.md` | Done |
| 1 | Feature extraction → `docs/02_FEATURES.md` | Done |
| 2 | Connections & blueprint → `docs/03_BLUEPRINT.md` | Done |
| 3 | Design system audit → `docs/04_DESIGN_AUDIT.md` | Done |
| 4 | Consolidated build spec → `docs/05_BUILD_SPEC.md` | Done |
| 5 | Implementation (one panel at a time) | ☐ Not started |

### Phase 5 panel checklist (start only after Phase 4 confirmed)

| Order | Panel / folder | Status |
|-------|----------------|--------|
| 1 | `staff_login_hotel_the_ratna_inn` | ☐ |
| 2 | `staff_dashboard` | ☐ |
| 3 | `bookings_management` | ☐ |
| 4 | `check_in_out` | ☐ |
| 5 | `rooms_management` | ☐ |
| 6 | `housekeeping_maintenance` | ☐ |
| 7 | `guests_database` / `customer_database` | ☐ |
| 8 | `payment_verification` | ☐ |
| 9 | `revenue_dashboard` | ☐ |
| 10 | `menu_management` / `guest_orders_management` | ☐ |
| 11 | `messages` | ☐ |
| 12 | `staff_management` | ☐ |
| 13 | `system_settings` | ☐ |
| 14 | `ratna_heritage` | ☐ |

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

---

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

---

## Ground rules (every phase)

1. Never state a feature/field/button/connection exists unless `code.html` and/or `screen.png` was opened and read. Otherwise write **NOT YET VERIFIED**.
2. Every claim in output docs must cite `{folder}/code.html` or `{folder}/screen.png` (or `ratna_heritage/DESIGN.md` where applicable).
3. If `code.html` and `screen.png` disagree, record both and flag **DISCREPANCY**.
4. Unresolved cross-references → **OPEN QUESTION** here; do not guess.
5. Phases 0–2: observation/documentation only. Design/build only in Phase 3+.
6. After each phase: mark checklist Done; append new Open Questions here.
