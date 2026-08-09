# 05 — Build Spec (Staff Portal)

**Implementation must follow this file only.** Sources: `docs/00_PROJECT_CONTEXT.md` (Decisions), `01_INVENTORY.md`, `02_FEATURES.md`, `03_BLUEPRINT.md`, `04_DESIGN_AUDIT.md`, plus inspected codebase under `src/`.

`ratna_heritage` is **not** a panel — token source only (`ratna_heritage/DESIGN.md`).

---

## Codebase facts (inspected — do not assume)

| Finding | Evidence |
|---------|----------|
| Vue 3 + Vue Router 4 + Vite; **no Pinia** installed | `package.json` dependencies: `vue`, `vue-router` only |
| Guest routes only: `/`, `/rooms`, `/booking`, `/dining`, `/seminar`, `/about` | `src/router/index.js` |
| **No** `/staff` routes, **no** `src/views/staff/`, **no** `src/components/staff/` | Glob of `src/**` |
| App shell always renders guest `NavBar` + `SiteFooter` around every route | `src/App.vue` |
| Guest components: `NavBar`, `SiteFooter`, `RoomCard`, `RoomModal`, `SuccessModal` (+ leftover `HelloWorld.vue`) | `src/components/` |
| Guest data: `src/data/rooms.js` only | filesystem |
| Design tokens live in `src/assets/main.css` (Noto/Be Vietnam via guest CSS; classes `.btn-primary`, `.btn-outline`, `.btn-gold`, `.form-field`, `.form-label`, `.form-input`, `.room-card*`, `.modal*`, `.container`, `.label`, `.tag`, `.toast`, grids) | `src/assets/main.css`; also listed in `04_DESIGN_AUDIT.md` |
| Tailwind is installed (`tailwindcss` in `package.json`; `@tailwind` in `main.css`) but guest templates use custom classes, not Tailwind utilities in views | `PROJECT_CONTEXT.md` §1; `src/assets/main.css` |
| `DATABASE_SCHEMA.md` referenced in `DOCUMENTATION.md` and Decisions — **file not found in repo** | Glob `**/DATABASE_SCHEMA.md` → 0 files; treat schema as **NOT YET VERIFIED** |

### Shared infrastructure required before / with panels (NEW)

| Piece | Path (proposed) | Why |
|-------|-----------------|-----|
| Staff layout (sidebar + top bar; **hide** guest NavBar/Footer) | `src/views/staff/StaffLayout.vue` (+ App.vue / router meta to omit guest chrome) | All authenticated blueprints use sidebar shell (`01_INVENTORY.md`); `App.vue` currently always shows guest chrome |
| Auth / role gate | Router `beforeEach` + mock session (plain module or Pinia **if added**) | Decisions: role matrix Super Admin / Staff |
| Mock data layer | `src/data/staff/*.js` (or one store) with async-shaped accessors | Decisions: mock now, swap for API later |
| Staff CSS | Prefer reuse `.btn-*` / `.form-*` / `.container` / fonts from `main.css`; add `src/assets/staff.css` (or scoped) for sidebar/table/calendar **not** present in guest CSS | `04_DESIGN_AUDIT.md` §C |

**Panel count note:** Role matrix lists **14** panels; this spec also includes **Staff Login** (Phase 5 item 1, blueprint `staff_login_hotel_the_ratna_inn`) as a required surface — **15 sections** below. Briefing text said “14 panels”; login is auth, not in the role matrix table.

### Role matrix vs `02_FEATURES.md` Role column

| Panel | Matrix | Features Role column | Flag |
|-------|--------|----------------------|------|
| bookings, rooms, guests_database, payment, revenue, menu, guest_orders, staff_management, system_settings | Staff ✅ or ❌ per Decisions | Often **Super Admin** (sidebar label) or unspecified | **DISCREPANCY / judgment:** Features Role reflects blueprint chrome labels, not a verified ACL. Use Decisions matrix for gating; do not treat Features “Super Admin” as proof Staff lacks access. |
| guest_orders Staff ✅; customer Admin-only | Decisions | Both appear under Super Admin shell in blueprints | Already flagged as **user judgment** in Decisions — not verified from nav evidence |
| dashboard, check_in_out, housekeeping, messages | Both roles | `unspecified` | No conflict |

---

## Global design defaults (all panels)

- **Tokens:** gold `#BE8C32` (not amber), black `#000000`, surfaces `#f9f9f9` / `#eeeeee`, text `#1b1b1b` / `#535353`, fonts **Noto Serif** + **Be Vietnam Pro**, **0 border-radius**, max content width **1280px** where applicable (`04_DESIGN_AUDIT.md`, Decisions currency → **NPR / रू** for display amounts).
- **States:** every list/queue/calendar view must support **empty**, **loading**, **error** (mock layer can simulate; no blueprint empty states — required by this phase brief).
- **Backlog global:** Visa / Bank Transfer / UPI UI deferred (`00_PROJECT_CONTEXT.md` Decisions — Payment methods).

---

### Staff Login

- **Role access:** Public (unauthenticated). “Login as Super Admin” is a labeled affordance (`02_FEATURES.md`); map to Super Admin mock session. Plain Sign In → Staff or role picker **NOT YET VERIFIED** (no role selector on page beyond Super Admin button — `staff_login_hotel_the_ratna_inn/code.html`).
- **Route:** `/staff/login` — **NEW**
- **View file:** `src/views/staff/StaffLoginView.vue`
- **Child components needed:**
  - `StaffLoginForm.vue` — username/email, password, keep signed in, forgot password, submit (`02_FEATURES.md` login features; `staff_login_hotel_the_ratna_inn/code.html`)
  - Optional reuse: none of guest form components exist as standalone; reuse **classes** `.form-input`, `.form-label`, `.btn-primary`, `.btn-outline` from `main.css`
- **Data shape (mock):** session object `{ username, role: 'super_admin' \| 'staff', rememberMe }` after submit — fields evidenced by form labels; role enum from Decisions (not from login HTML except Super Admin button).
- **Design tokens applied:** gold `#BE8C32`, Noto Serif + Be Vietnam Pro, 0 radius, NPR N/A on this screen.
- **CSS strategy:** Reuse `.btn-primary` / `.btn-outline` / `.form-*` / hero patterns from `main.css` where possible; login layout (full-bleed hero card) needs **new staff-scoped styles** (guest has `.hero` but not staff login card). Prefer guest transparent/sticky brand header over solid white if aligning to `ratna_heritage/DESIGN.md` — flag HTML↔PNG header DISCREPANCY (`01_INVENTORY.md`).
- **States:** empty (default form); loading (sign-in in progress); error (invalid credentials toast — behavior **NOT YET VERIFIED** in blueprint JS; invent minimal error UI only as empty/loading/error requirement).
- **Backlog/deferred:** Forgot Password / Request System Access real flows (links only in blueprint).
- **Open items:** Post-login target (`00_PROJECT_CONTEXT.md` OQ6) — **propose** redirect to `/staff/dashboard` (NEW convention; not evidenced in HTML). Icon DISCREPANCY Super Admin glyph. Stack OQ4 resolved by Decisions but still listed under Open Questions until checklist edited separately.

---

### Staff Dashboard

- **Role access:** Super Admin ✅ · Staff ✅ (`00_PROJECT_CONTEXT.md` role matrix)
- **Route:** `/staff/dashboard` — **NEW**
- **View file:** `src/views/staff/StaffDashboardView.vue`
- **Child components needed:**
  - `StaffMetricCards.vue` — occupancy, guest requests, check-outs, maintenance banner (`02_FEATURES.md` metrics)
  - `StaffTodayOverview.vue` — arrivals / messages / maintenance rows + actions Assign Room, Check In, Reply, Assign Staff (`02_FEATURES.md`)
  - `StaffDashboardAside.vue` — meeting card + weather (`01_INVENTORY.md` staff_dashboard)
  - Shared: sidebar/top via `StaffLayout.vue`
- **Data shape (mock):** `{ staffDisplayName, dateLabel, metrics: { occupancyPercent, roomsAvailableNote, guestRequestsCount, highPriorityCount, checkoutsRemaining, maintenanceTasksInProgress, nextMaintenanceLabel }, arrivals: [{ guestName, room, time, vipTier }], messages: [{ title, preview, age }], maintenanceItems: [{ room, issue }], meeting: { title, time, place }, weather: { tempC, note } }` — fields from `staff_dashboard/code.html` / `01_INVENTORY.md`. Weather source **NOT YET VERIFIED** (static in blueprint).
- **Design tokens applied:** gold `#BE8C32` (replace blueprint amber), fonts, 0 radius, NPR if any money shown (dashboard sample has no currency amounts in inventory).
- **CSS strategy:** New staff layout/metric styles in `staff.css`; reuse `.btn-primary` / `.btn-outline` for CTAs. Do **not** reuse `RoomCard` (guest bento card — wrong purpose).
- **States:** empty (no arrivals/messages); loading; error (metrics fetch failure).
- **Backlog/deferred:** None specific beyond global.
- **Open items:** “Guest Requests” metric vs missing Guest Requests screen (OQ10). Hover-only Assign Room/Check In vs static PNG (`01_INVENTORY.md` DISCREPANCY) — implement actions visible without relying on hover alone for a11y.

---

### Bookings Management

- **Role access:** Super Admin ✅ · Staff ✅ (matrix). Features Role column says Super Admin — **DISCREPANCY vs matrix**; gate per matrix.
- **Route:** `/staff/bookings` — **NEW**
- **View file:** `src/views/staff/BookingsView.vue`
- **Child components needed:**
  - `BookingsStatRow.vue` — occupancy, check-ins today, hall requests, revenue forecast (`02_FEATURES.md`)
  - `BookingsCalendar.vue` — weekly/monthly toggle + grid (`02_FEATURES.md`)
  - `BookingDetailPanel.vue` — guest, room, dates, services, special requests, Modify / Send Invoice / Proceed to Check-in (`02_FEATURES.md`)
- **Data shape (mock):** `bookings: [{ id, guestName, guestPhone, roomLabel, roomNumber, status, checkIn, checkOut, nights, services: [{ name, amountNpr }], specialRequests, calendarRowKey, spanStart, spanEnd }]`; `stats: { occupancyPercent, checkInsToday, checkInsDelta, pendingHallRequests, revenueForecastNpr }` — from `bookings_management/code.html`. Convert sample `$` → NPR display per design defaults.
- **Design tokens applied:** `#BE8C32`, fonts, 0 radius, NPR.
- **CSS strategy:** New calendar CSS (no guest equivalent); reuse `.btn-primary`, `.btn-gold` for Proceed to Check-in, `.form-input` for search.
- **States:** empty calendar; loading; error.
- **Backlog/deferred:** Monthly view behavior beyond toggle chrome **NOT YET VERIFIED** (toggle exists; monthly grid content not inventoried as distinct).
- **Open items:** Wedding Dinner span DISCREPANCY (`01_INVENTORY.md`). Navigate Proceed to Check-in → `/staff/check-in-out` (`03_BLUEPRINT.md`).

---

### Check-in / Check-out

- **Role access:** Super Admin ✅ · Staff ✅
- **Route:** `/staff/check-in-out` — **NEW**
- **View file:** `src/views/staff/CheckInOutView.vue`
- **Child components needed:**
  - `CheckInOutStats.vue` — arrivals, departures, availability, pending payments (`02_FEATURES.md`)
  - `DailyRoster.vue` — tabs All / Arrivals / Departures + Check-in / Settle Payment / Check-out / Details (`02_FEATURES.md`)
  - `RoomInventoryWidget.vue` — suites/deluxe/standard counts + View Calendar (`01_INVENTORY.md`)
  - `RecentTransactionsList.vue` — deposit/dining/spa lines + Full Financial Audit link (`01_INVENTORY.md`)
- **Data shape (mock):** `roster: [{ guestName, roomType, roomNumber, status, balanceNpr | null, actionsAllowed }]`; `stats`; `inventoryByCategory`; `recentTransactions: [{ room, label, amountNpr, time, method }]`. Method samples in blueprint include Credit Card / Cash — **v1 payment settle** should align with FonePay decision where payment UI is involved; roster “Settle Payment” destination **NOT YET VERIFIED**.
- **Design tokens applied:** `#BE8C32`, fonts, 0 radius, NPR (replace `$` samples).
- **CSS strategy:** New roster/table styles; reuse `.btn-*`, `.form-input` for search.
- **States:** empty roster; loading; error.
- **Backlog/deferred:** Walk-in form (`DOCUMENTATION.md` vs absent in blueprint — OQ7) — **do not build** until decided; list here as deferred doc conflict.
- **Open items:** OQ7 walk-in; Full Financial Audit target panel **NOT YET VERIFIED**.

---

### Rooms Management

- **Role access:** Super Admin ✅ · Staff ✅ (matrix). Features: Super Admin label — flag vs matrix.
- **Route:** `/staff/rooms` — **NEW**
- **View file:** `src/views/staff/RoomsManagementView.vue`
- **Child components needed:**
  - `RoomInventoryStats.vue` — available / occupied / maintenance counts (`02_FEATURES.md`)
  - `StaffRoomCard.vue` — room badge, status, type, subtitle, price/night, action (`01_INVENTORY.md`) — **do not** reuse guest `RoomCard.vue` (different props/behavior: guest navigates to booking; staff has Edit/Manage/Service Log)
  - `RoomInventoryToolbar.vue` — legend + Export List + Bulk Update (`02_FEATURES.md`)
- **Data shape (mock):** `rooms: [{ number, title, subtitle, status: 'available'|'occupied'|'maintenance', priceNpr, actionType: 'edit'|'manage_guest'|'service_log' }]`; `stats`; `totalUnits` (copy “17” from `rooms_management/code.html`). Align types with `src/data/rooms.js` where possible without inventing — guest keys deluxe/twin/studio/suite; staff cards use different labels (Executive Studio, etc.) — **mapping NOT YET VERIFIED**.
- **Design tokens applied:** `#BE8C32` prices, fonts, 0 radius, NPR.
- **CSS strategy:** New `StaffRoomCard` styles (guest `.room-card` is image-overlay marketing card — wrong). Reuse `.btn-primary` for Add New Room.
- **States:** empty inventory; loading; error.
- **Backlog/deferred:** Bulk Update / Export real file generation.
- **Open items:** 8 cards shown vs “17 units” copy — remaining units representation **NOT YET VERIFIED**.

---

### Housekeeping & Maintenance

- **Role access:** Super Admin ✅ · Staff ✅
- **Route:** `/staff/housekeeping` — **NEW**
- **View file:** `src/views/staff/HousekeepingView.vue`
- **Child components needed:**
  - `HousekeepingCounters.vue` — Clean / Dirty / Maintenance (`02_FEATURES.md`)
  - `HousekeepingRoomGrid.vue` — floor filters + status cards (`02_FEATURES.md`)
  - `MaintenanceLog.vue` — urgent/medium/scheduled + Log Repair / Assign Tech / Details / Report New Issue (`02_FEATURES.md`)
  - `HousekeepingRosters.vue` — Team Alpha/Bravo/Emergency + View Full Schedule (`01_INVENTORY.md`)
- **Data shape (mock):** `rooms: [{ number, status: 'clean'|'dirty'|'repair', roomType, meta }]`; `issues: [{ priority, time, room, title, detail, actions }]`; `teams: [{ name, shift, floors, staffCount }]`.
- **Design tokens applied:** `#BE8C32` (not amber), fonts, 0 radius.
- **CSS strategy:** New grid/log styles; reuse buttons/inputs from `main.css`. Resolve top vs bottom status border DISCREPANCY — pick one consistent rule in staff.css and note choice at implement time.
- **States:** empty log/grid; loading; error.
- **Backlog/deferred:** None beyond schedule deep-link target **NOT YET VERIFIED**.
- **Open items:** Status border edge DISCREPANCY (`01_INVENTORY.md`).

---

### Guests Database (in-house)

- **Role access:** Super Admin ✅ · Staff ✅
- **Route:** `/staff/guests` — **NEW**
- **View file:** `src/views/staff/GuestsInHouseView.vue`
- **Child components needed:**
  - `GuestStatsRow.vue` — adapt stats to **in-house** scope per Decisions (blueprint shows Total Guests 1,284 etc. — **DISCREPANCY with Decisions**: live view from bookings + check-in, not standalone registry). Stats cards from blueprint may need reinterpretation; do not invent new metrics — prefer subset evidenced for in-house: e.g. In-House Now, Upcoming Arrivals from `guests_database/code.html`, and drop or relabel Total/Loyalty if they imply CRM (flag at implement).
  - `GuestTable.vue` — tabs/filters/pagination/row actions (`02_FEATURES.md`)
  - `RegisterGuestButton` can be plain button using `.btn-primary` — Register New Guest may belong to CRM instead per Decisions; **OPEN**: keep chrome from blueprint or hide for in-house panel?
- **Data shape (mock):** **Derived view** over bookings/check-in mocks: `{ guestName, email, status, lastStayOrActiveRange, room, preferences[], totalSpentNpr }` filtered to checked-in / active — Decisions. Preference icons/labels from `guests_database/code.html`.
- **Design tokens applied:** `#BE8C32`, fonts, 0 radius, NPR.
- **CSS strategy:** New table styles; reuse `.form-input`, `.btn-*`.
- **States:** empty (no in-house guests); loading; error.
- **Backlog/deferred:** Download/export of in-house list.
- **Open items:** Decisions vs blueprint “Register New Guest” + full Total Guests CRM stats; doc-update TODO for DOCUMENTATION `guests` split (`00_PROJECT_CONTEXT.md`).

---

### Customer Database (master CRM)

- **Role access:** Super Admin ✅ · Staff ❌ (matrix). Judgment call vs Super Admin shell evidence — flagged in Decisions.
- **Route:** `/staff/customers` — **NEW**
- **View file:** `src/views/staff/CustomerDatabaseView.vue`
- **Child components needed:**
  - `CustomerStatsRow.vue` — totals from `customer_database/code.html` (`02_FEATURES.md`)
  - `CustomerFilters.vue` — Filter By / Status selects (`02_FEATURES.md`)
  - `CustomerTable.vue` — identity, loyalty, contact, stay history, payment, View Details (`02_FEATURES.md`)
- **Data shape (mock):** **Canonical guest schema:** `customers: [{ id /* e.g. #RTN-0012 */, name, loyaltyTier, email, phone, staysCount, nightsCount, lastStay: { room, date }, paymentStatus }]`. Evidence: `customer_database/code.html` / `01_INVENTORY.md`.
- **Design tokens applied:** `#BE8C32`, fonts, **0 radius** (avoid rounded loyalty pills diverge noted in `04_DESIGN_AUDIT.md`), NPR.
- **CSS strategy:** New CRM table; reuse `.btn-primary`, `.form-input`. Sharp loyalty badges.
- **States:** empty CRM; loading; error.
- **Backlog/deferred:** Export CSV real file; Create Booking deep-link.
- **Open items:** Nav label “Guest Requests” vs page “Customer Database” (OQ10) — do **not** invent a separate Guest Requests panel; sidebar label for this route **NOT YET VERIFIED** (propose “Customers” / “Guest CRM” at implement only after confirm). DOCUMENTATION `guests` doc-update TODO.

---

### Payment Verification

- **Role access:** Super Admin ✅ · Staff ❌
- **Route:** `/staff/payments` — **NEW**
- **View file:** `src/views/staff/PaymentVerificationView.vue`
- **Child components needed:**
  - `PaymentStatsRow.vue` — pending, verified today, volume, instant settlement (`02_FEATURES.md`)
  - `PaymentQueueTable.vue` — queue + verify/receipt/flag (`02_FEATURES.md`)
  - `VerificationGuidelines.vue` + `PaymentAuditLog.vue` (`01_INVENTORY.md`)
- **Data shape (mock):** `transactions: [{ id, guestName, roomSummary, datetime, amountNpr, method: 'fonepay', status: 'pending'|'verified'|'flagged' }]`; `stats`; `auditLog: [{ actor, message, age }]`. **v1 method = FonePay only** (Decisions).
- **Design tokens applied:** `#BE8C32`, fonts, 0 radius, NPR (replace `₹` samples per design defaults / OQ8 still open for confirmation — spec requires NPR).
- **CSS strategy:** New table; reuse buttons/inputs.
- **States:** empty queue; loading; error.
- **Backlog/deferred:** **Visa / Bank Transfer / UPI** filter options and row methods — **DEFERRED** (Decisions). Manual Entry / Export Report real backends.
- **Open items:** Trend DISCREPANCY `+12%` HTML vs `-12%` PNG (`01_INVENTORY.md`) — pick one for mock and note. OQ8 currency.

---

### Revenue Dashboard

- **Role access:** Super Admin ✅ · Staff ❌
- **Route:** `/staff/revenue` — **NEW**
- **View file:** `src/views/staff/RevenueDashboardView.vue`
- **Child components needed:**
  - `RevenueKpiCards.vue` — Gross, ADR, Net Profit, RevPAR (`02_FEATURES.md`)
  - `RevenueFlowChart.vue` — income/expense by month (`01_INVENTORY.md`)
  - `ExpenseDistribution.vue` — category percentages (`01_INVENTORY.md`)
  - `RevenueTransactionsTable.vue` — recent activity (`02_FEATURES.md`)
- **Data shape (mock):** `kpis: { grossNpr, adrNpr, netProfitNpr, revparNpr, trends }`; `flow: [{ month, incomeNpr, expenseNpr }]`; `expenses: [{ category, percent }]`; `transactions: [{ id, date, category, party, amountNpr, status }]`.
- **Design tokens applied:** `#BE8C32`, fonts, 0 radius, NPR.
- **CSS strategy:** New chart styles (no chart lib in `package.json` — use CSS/HTML bars as in blueprint HTML, not a new dependency unless later approved). Reuse `.btn-*`.
- **States:** empty activity; loading; error; chart empty (PNG showed empty — implement bars from HTML data; treat PNG empty as DISCREPANCY, prefer HTML bar data).
- **Backlog/deferred:** Generate Report / Export CSV real files; View All Activity full ledger page **NOT YET VERIFIED**.
- **Open items:** Chart bars DISCREPANCY (`01_INVENTORY.md`).

---

### Menu Management

- **Role access:** Super Admin ✅ · Staff ❌
- **Route:** `/staff/menu` — **NEW**
- **View file:** `src/views/staff/MenuManagementView.vue`
- **Child components needed:**
  - `MenuCategoryTabs.vue` — All / Starters / Main / Desserts / Beverage (`02_FEATURES.md`)
  - `MenuItemCard.vue` — image, price, tags, edit/delete, visible toggle (`02_FEATURES.md`)
  - `MenuDraftPanel.vue` — New Addition draft + Publish Now (`02_FEATURES.md`)
  - `MenuBulkEditTable.vue` — inventory rows (`02_FEATURES.md`)
- **Data shape (mock):** `items: [{ name, description, priceNpr, category, tags[], visible, status: 'published'|'draft', imageUrl, stock: 'in_stock'|'low_stock'|null }]`.
- **Design tokens applied:** `#BE8C32`, fonts, 0 radius, NPR.
- **CSS strategy:** New menu cards (not guest `.room-card`); reuse `.btn-primary`, `.btn-outline` (Print Menu).
- **States:** empty menu; loading; error.
- **Backlog/deferred:** Print Menu real print stylesheet; image upload.
- **Open items:** Absent from DOCUMENTATION panel table (OQ5) — still build per Decisions/matrix; doc-update TODO. Notification badge DISCREPANCY. Panel is **new/unmapped** in `03_BLUEPRINT.md`.

---

### Guest Orders Management

- **Role access:** Super Admin ✅ · Staff ✅ (matrix judgment vs Super Admin shell — Decisions note).
- **Route:** `/staff/orders` — **NEW**
- **View file:** `src/views/staff/GuestOrdersView.vue`
- **Child components needed:**
  - `CreateOrderForm.vue` — room, guest name readonly, menu select, qty, priority, notes, submit (`02_FEATURES.md`)
  - `ActiveOrdersTable.vue` — order id, guest/room, items, status, actions (`02_FEATURES.md`)
  - `OrderStatsRow.vue` — most ordered / prep time / rating (`01_INVENTORY.md`)
- **Data shape (mock):** `orders: [{ id, guestName, room, items: [{ name, qty }], status: 'preparing'|'out_for_delivery'|'delivered', priority }]`; form binds to `menuItems[]` from menu mock (`03_BLUEPRINT.md` connection).
- **Design tokens applied:** `#BE8C32`, fonts, 0 radius, NPR if prices shown.
- **CSS strategy:** Reuse `.form-field`, `.form-label`, `.form-input`, `.btn-primary`; new table styles.
- **States:** empty orders; loading; error.
- **Backlog/deferred:** Historical orders page; row `more_vert` menu contents **NOT YET VERIFIED** (icon only in blueprint).
- **Open items:** OQ5 DOCUMENTATION mapping; Staff access judgment.

---

### Messages

- **Role access:** Super Admin ✅ · Staff ✅
- **Route:** `/staff/messages` — **NEW**
- **View file:** `src/views/staff/MessagesView.vue`
- **Child components needed:**
  - `MessageThreadList.vue` — threads + archive + add (`02_FEATURES.md`)
  - `MessageChatPane.vue` — header, bubbles, urgent notification, quick alerts, composer (`02_FEATURES.md`)
  - `MessageChannelDetails.vue` — contributors, shared media, View All Files (`01_INVENTORY.md`)
- **Data shape (mock):** `threads: [{ id, name, age, preview, selected }]`; `messages: [{ author, role, time, body, type: 'text'|'alert' }]`; `channel: { description, contributors: [{ name, role }], mediaCount }`.
- **Design tokens applied:** `#BE8C32` (not amber), fonts, 0 radius.
- **CSS strategy:** New three-pane messenger CSS (no guest equivalent); reuse `.form-input` / buttons for composer.
- **States:** empty threads; loading; error; no-thread-selected.
- **Backlog/deferred:** call / videocam real AV; attachments upload.
- **Open items:** add-thread control visual DISCREPANCY (`01_INVENTORY.md`).

---

### Staff Management

- **Role access:** Super Admin ✅ · Staff ❌
- **Route:** `/staff/team` — **NEW** (avoid clash with path confusion; `/staff/staff` awkward)
- **View file:** `src/views/staff/StaffManagementView.vue`
- **Child components needed:**
  - `StaffMetricsRow.vue` — workforce, shifts, performance, attendance (`01_INVENTORY.md`)
  - `StaffDirectoryTable.vue` — filters, rows, On Duty/Off Duty, stars, actions (`02_FEATURES.md`)
  - `DepartmentalPulse.vue` + `OngoingTasksList.vue` (`01_INVENTORY.md`)
- **Data shape (mock):** `employees: [{ name, title, department, schedule, performanceStars, status }]`; `metrics`; `pulse: [{ label, percent }]`; `tasks: [{ title, detail }]`.
- **Design tokens applied:** `#BE8C32`, fonts, 0 radius.
- **CSS strategy:** New directory table; reuse `.btn-primary` for Onboard New Staff.
- **States:** empty directory; loading; error.
- **Backlog/deferred:** Onboard flow details **NOT YET VERIFIED** (button only); `more_vert` menu contents **NOT YET VERIFIED**.
- **Open items:** Marcus stars DISCREPANCY 4 vs 5 (`01_INVENTORY.md`) — prefer HTML 4+1 empty unless product picks PNG.

---

### System Settings

- **Role access:** Super Admin ✅ · Staff ❌
- **Route:** `/staff/settings` — **NEW**
- **View file:** `src/views/staff/SystemSettingsView.vue`
- **Child components needed:**
  - `SettingsBranding.vue` — property name, brand color `#BE8C32`, logo upload (`02_FEATURES.md`)
  - `SettingsSystemHealth.vue` — API/storage/backup + diagnostic (`02_FEATURES.md`)
  - `SettingsLocalization.vue` — currency / timezone (`02_FEATURES.md`)
  - `SettingsSecurity.vue` — 2FA, timeout, IP (`02_FEATURES.md`)
  - `SettingsPreferences.vue` — email templates, PMS API, inventory rules (`02_FEATURES.md`)
- **Data shape (mock):** `settings: { propertyName, brandColor, currency, timezone, twoFactorEnabled, sessionTimeoutMin, … health: { apiStatus, storagePercent, storageCap, lastBackup } }`.
- **Design tokens applied:** `#BE8C32`, fonts, 0 radius; default currency display **NPR** for guest-facing consistency even if blueprint select lists USD/EUR/INR (`system_settings/code.html`) — **DISCREPANCY / OQ8**: blueprint options omit NPR; add NPR as default option without removing evidenced USD/EUR/INR until confirmed.
- **CSS strategy:** Reuse `.form-input`, `.form-label`, `.btn-primary`, `.btn-outline` (Discard/Save); new settings section layout.
- **States:** loading settings; error save; empty N/A (always have defaults).
- **Backlog/deferred:** Real logo upload, PMS keys, email templates editors.
- **Open items:** Settings address New Delhi vs Dharan (OQ9) — use Dharan/Nepal from `PROJECT_CONTEXT.md` for footer copy unless overridden; do not invent street address. Active nav bar side DISCREPANCY.

---

## Cross-cutting backlog

| Item | Source |
|------|--------|
| Visa / Bank Transfer / UPI payment UI | Decisions (deferred from payment_verification blueprint) |
| Walk-in form on check-in | OQ7 / DOCUMENTATION vs blueprint |
| Guest Requests as its own screen | OQ10 |
| DOCUMENTATION.md panel list update (guests split; menu; orders; customers) | Decisions + OQ5 |
| `DATABASE_SCHEMA.md` missing from repo | Decisions reference; file not found |
| Pinia optional — not installed; plain `src/data/staff` mocks acceptable until dependency added | `package.json` |
| Guest App.vue chrome exclusion for `/staff/*` | `src/App.vue` inspected |

## Suggested implement order (Phase 5)

Unchanged from checklist / `03_BLUEPRINT.md` dependency notes:

1. Shared: mock auth + `StaffLayout` + router gates  
2. `staff_login` → `staff_dashboard` → `bookings` → `check_in_out` → `rooms` → `housekeeping` → `guests` / `customers` → `payments` → `revenue` → `menu` / `orders` → `messages` → `staff` → `settings`  

Confirm this spec before writing Vue components.
