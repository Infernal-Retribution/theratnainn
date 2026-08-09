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
| 4 | Consolidated build spec → `docs/05_BUILD_SPEC.md` | ☐ Not started — **await user confirmation of Phases 0–3** |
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

## Open Questions

1. Briefing referred to `screen.jpg`; on-disk assets are `screen.png` for every folder that has a screenshot. Prefer which name in citations going forward? (Current convention: cite the real path `screen.png`.)
2. Briefing said “14 folders”; filesystem has 16 named folders under `staffp blueprint/` (including `ratna_heritage`). Which two (if any) are out of rebuild scope?
3. `ratna_heritage/` has only `DESIGN.md` — no `code.html` / screenshot. Is it a design-token source only, or is a UI screen missing? *(Phase 0–3 treat as token source only.)*
4. Root `PROJECT_CONTEXT.md` still says staff portal is out of scope for the Vue guest app. Should staff rebuild live as separate HTML, Vue routes, or another stack? **NOT YET VERIFIED** beyond this docs track.
5. **Dual nav shells:** “Management Suite” vs “Super Admin” appear across blueprints with different panel sets (`docs/03_BLUEPRINT.md`). Merge by role, or two products?
6. **`customer_database` vs `guests_database`:** both guest registries; different fields/stats/shells. Which maps to DOCUMENTATION `guests`, or both?
7. **`menu_management` / `guest_orders_management`:** in Super Admin nav blueprints but absent from `DOCUMENTATION.md` panel table — add as new panels?
8. **Login post-auth target:** `staff_login_hotel_the_ratna_inn/code.html` has no href to dashboard/admin after Sign In.
9. **Walk-in form:** `DOCUMENTATION.md` describes walk-in on check-in; `check_in_out` inventory has no walk-in form.
10. **Payment methods:** DOCUMENTATION emphasizes FonePay; `payment_verification` shows Visa / Bank Transfer / UPI.
11. **Currency:** blueprints mix `$` and `₹`; guest site/docs use NPR/`रू`.
12. **Settings address:** `system_settings` footer shows New Delhi; guest project context is Dharan, Nepal (`PROJECT_CONTEXT.md`).
13. **Guest Requests:** Management Suite nav item; only `customer_database` page uses it as active — is a distinct Guest Requests screen missing?
14. Confirmed HTML↔PNG content DISCREPANCIES to resolve in build: payment `+12%` vs `-12%`; revenue chart bars vs empty; Marcus stars 4 vs 5 (`docs/01_INVENTORY.md`).

---

## Ground rules (every phase)

1. Never state a feature/field/button/connection exists unless `code.html` and/or `screen.png` was opened and read. Otherwise write **NOT YET VERIFIED**.
2. Every claim in output docs must cite `{folder}/code.html` or `{folder}/screen.png` (or `ratna_heritage/DESIGN.md` where applicable).
3. If `code.html` and `screen.png` disagree, record both and flag **DISCREPANCY**.
4. Unresolved cross-references → **OPEN QUESTION** here; do not guess.
5. Phases 0–2: observation/documentation only. Design/build only in Phase 3+.
6. After each phase: mark checklist Done; append new Open Questions here.
