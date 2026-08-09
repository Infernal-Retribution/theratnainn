# 01 — Staff Portal Blueprint Inventory

Pure observation from `staffp blueprint/{folder}/code.html` and `staffp blueprint/{folder}/screen.png` (assets are `.png`, not `.jpg`). No features invented. Sources cited per claim.

Path prefix for citations: `staffp blueprint/` omitted in short form `{folder}/code.html` | `{folder}/screen.png`.

---

## staff_login_hotel_the_ratna_inn

### code.html
- **Layout:** Sticky top header → full-viewport main (centered login over hero) → black footer. No sidebar.
- **Header:** Brand “Hotel The Ratna Inn”; nav Main Site, Reservations, Contact; button “Staff Access” (amber underline).
- **Hero:** Full-bleed lobby image + dark overlay.
- **Login card:** Eyebrow “Internal Portal”; heading “Staff Login”; gold divider.
- **Fields:** Username or Email (`id="username"`); Password (`id="password"`); checkbox “Keep me signed in” (`remember-me`); link “Forgot Password?” (`href="#"`); submit “Sign In to Portal”; button “Login as Super Admin” + Material `admin_panel_settings`.
- **Below form:** “New to the staff team?” + “Request System Access”; lock + “Secure SSL Encrypted Environment”.
- **Footer:** Brand blurb; Privacy Policy, Terms of Service; Careers, Contact Us; social `public`, `mail`; © 2024.
- **JS:** None found.

### screen.png
- White top bar; uppercase nav; STAFF ACCESS gold underline; centered white login card on dimmed lobby; gold INTERNAL PORTAL; Staff Login; same fields/actions; SSL line; black footer. Black/white/gold; serif brand; sans labels.

### Discrepancies
- Super Admin icon: `staff_login_hotel_the_ratna_inn/code.html` uses `admin_panel_settings`; `staff_login_hotel_the_ratna_inn/screen.png` reads as a small lock-style icon.
- Header: HTML transparent/blur; screen shows solid white top bar.

---

## staff_dashboard

### code.html
- **Layout:** Fixed left sidebar + fixed top bar + scrollable main.
- **Sidebar:** “The Ratna Inn” / “Management Suite”; nav Dashboard (active), Check-in/out, Guest Requests, Housekeeping & Maintenance, Messages (`href="#"`); CTA “Create Booking”.
- **Top bar:** “Staff Portal”; date “Monday, Oct 23”; search “Search guests, rooms…”; notifications, settings, account_circle.
- **Welcome:** “Welcome back, Sarah”; peak-capacity copy.
- **Metrics:** Occupancy 85% + bar + “12 rooms available for late booking”; Guest Requests 12 / “8 High priority tasks”; Check-outs 04 remaining; Active Maintenance “3 Tasks in progress” / “Pool Filter Clean (14:00)” / “View Log”.
- **Today's Overview:** “View Arrivals”, “Recent Messages”; arrival Julian Thorne Room 402 14:30 VIP Silver Tier + hover “Assign Room”, “Check In”; unread spa message + “Reply”; urgent AC Room 108 + “Assign Staff”.
- **Right:** “Afternoon Refresh” / Staff Meeting 15:00 Lobby; Weather 24°C terrace dining.
- **JS:** None found (CSS hover only).

### screen.png
- Same shell and copy; metrics and overview rows visible; Assign Room / Check In not visible (non-hover static state). Off-white; orange/amber accents; black CTAs.

### Discrepancies
- Arrival hover actions in `staff_dashboard/code.html` not visible on `staff_dashboard/screen.png` (static state).
- Guest Requests icon glyph appearance may differ (`concierge` in HTML vs bell-like on screen) — visual glyph only.

---

## bookings_management

### code.html
- **Layout:** Fixed admin sidebar + sticky header + main + black footer.
- **Sidebar:** Avatar; Super Admin; Ratna Inn Management; nav Bookings (active gold `#BE8C32`), Rooms, Guests, Staff, Revenue, Menu Management, Guest Orders, Payment Verification, Settings.
- **Header:** Hotel The Ratna Inn; search “Search bookings…”; notifications, account_circle.
- **Page:** “Management Dashboard” / “Booking Schedule”; WEEKLY (active) / MONTHLY; “NEW BOOKING”.
- **Stats:** Occupancy 84%; Check-ins Today 12 (+4); Pending Hall Requests 03; Revenue Forecast $14.2k / Next 7 days.
- **Calendar:** Mon 14–Sun 20; Wed 16 gold; rows Deluxe 101 (Arjun Mehta 3 Nights), Suite 204 (Elena Gilbert VIP Arrival), Seminar A (Tech Conf. 09:00–17:00), Restaurant (Wedding Dinner Table 4–12).
- **Detail:** Confirmed; Arjun Mehta / +91 98765 43210; Deluxe Executive Floor 1 Room 101; check-in Oct 14 / check-out Oct 17 2024; services Airport Pickup $45, In-room Dining $22.50; actions MODIFY BOOKING, SEND INVOICE, PROCEED TO CHECK-IN (gold); Special Requests quote (low-floor, vegan breakfast).
- **JS:** None found.

### screen.png
- Same shell, stats, calendar labels, detail panel, actions, footer. Gold/black/white; serif headings.

### Discrepancies
- Wedding Dinner cell span: HTML places block in Sat column only; screen may visually span Sat–Sun.

---

## check_in_out

### code.html
- **Layout:** Management Suite sidebar + top bar + main; `borderRadius` 0px.
- **Sidebar:** Dashboard, Check-in/out (active), Guest Requests, Housekeeping & Maintenance, Messages; Create Booking.
- **Header:** Staff Portal | CHECK-IN/OUT; Search guests…; notifications, settings, account_circle.
- **Stats:** Expected Arrivals 12; Scheduled Departures 08; Room Availability 04 Suites Left; Pending Payments 03 High Priority (red).
- **Daily Roster tabs:** All Guests / Arrivals / Departures.
  - Alister Thorne — Royal Heritage Suite 402 — Confirmed Arrival — Check-in
  - Elena Rodriguez — Deluxe Mountain View 208 — BALANCE $1,240.00 — Settle Payment / Check-out
  - Marcus Sterling (dimmed) — Garden Terrace 105 — Checked-in — Details View (disabled)
- **Inventory (dark):** Suites 02; Deluxe 01; Standard Sold Out; View Calendar.
- **Recent Transactions:** Room 402 Deposit +$450; Room 208 Dining +$82.50; Room 105 Spa +$120; Full Financial Audit.
- **JS:** None found.

### screen.png
- Matches labels, counts, roster, inventory, transactions, footer.

### Discrepancies
- None found.

---

## rooms_management

### code.html
- **Layout:** Admin sidebar + header + main + footer. Title: Rooms Management.
- **Sidebar:** Super Admin nav; Rooms active (`#BE8C32`).
- **Header:** Hotel The Ratna Inn; notifications (red dot); account_circle.
- **Page:** Room Inventory; “Managing 17 total units across all floors.”
- **Stats:** AVAILABLE 08; OCCUPIED 06; MAINTENANCE 03; ADD NEW ROOM.
- **Cards (8):** 101 Deluxe Suite Available $240 Edit Details; 102 Executive Studio Occupied $180 Manage Guest; 103 Premier Suite Maintenance $350 Service Log; 104 Twin Standard Available $150 Edit Details; 201 Royal Suite Occupied $890 Manage Guest; 202 Junior Suite Available $210 Edit Details; 203 Heritage Room Available $280 Edit Details; 204 Standard Queen Maintenance $140 Service Log.
- **Toolbar:** Legend Available 47% / Occupied 35% / Service 18%; EXPORT LIST; BULK UPDATE.
- **JS:** None found.

### screen.png
- Same structure, counts, cards, actions, legend, footer.

### Discrepancies
- None found.

---

## housekeeping_maintenance

### code.html
- **Layout:** Management Suite sidebar + Staff Portal header + main + footer.
- **Sidebar:** Dashboard, Check-in/out, Guest Requests, Housekeeping & Maintenance (active), Messages; Create Booking.
- **Header:** Search rooms or tasks...; notifications, settings, account_circle.
- **Counters:** Clean 24; Dirty 08; Maintenance 03.
- **Floor filters:** Floor 1 / Floor 2 (active) / Suites.
- **Room cards 201–208:** Dirty/Clean/Repair statuses with staff or issue notes (Sarah W., David L., AC Unit Failure, Leaking Faucet, etc.).
- **Maintenance Log:** Urgent 203 AC; Medium 207 faucet; Scheduled Lobby Wi-Fi; actions Log Repair / Assign Tech / Details; Report New Issue.
- **Rosters:** Team Alpha Morning Floors 1–3; Team Bravo Afternoon 4–6; Emergency Response Night (faded, Begins 10:00 PM); View Full Schedule.
- **JS:** None found.

### screen.png
- Same content and shell; PMS Online footer status visible.

### Discrepancies
- Status accent edge: HTML `border-b-2` (bottom); screen reads as colored **top** borders on room cards.
- Active nav gold bar: HTML `border-r-4` (right); screen description sometimes left — flag as disputed indicator side.

---

## guests_database

### code.html
- **Layout:** Super Admin sidebar; Guests active; header search “Search guests...”.
- **Page:** Guest Database; Register New Guest.
- **Stats:** Total Guests 1,284 (+12%); Loyalty Members 412; In-House Now 48; Upcoming Arrivals 14.
- **Tabs:** All Guests / Returning / VIP; filter_list, download icons.
- **Table columns:** Guest Information, Status, Last Stay, Preferences, Total Spent, actions (`more_vert`).
- **Rows:** Alister Vance Checked Out; Elena Rodrigues In-House; Marcus Thorne Reserved; Sarah Jenkins Checked Out — with emails, stay ranges, preference icons, spend amounts.
- **Pagination:** Showing 1–4 of 1,284; pages 1, 2, 3, …, 321.
- **JS:** None found.

### screen.png
- Same nav, stats, tabs, four rows, pagination, footer.

### Discrepancies
- Gold bottom border: HTML only on Total Guests card; screen may show gold underline on all four stats.
- Pagination page-1 active styling present on screen; not distinctly coded in HTML classes.

---

## customer_database

### code.html
- **Layout:** Management Suite sidebar; **Guest Requests** active (HTML comment maps Customer Database to this item); Create Booking.
- **Header:** Staff Portal; Search guests...; notifications, settings, account_circle.
- **Page:** Customer Database; Export CSV; Add New Guest.
- **Stats:** Total Guests 12,482; Loyalty Members 3,891; Active Stays 142; Avg. Satisfaction 4.8.
- **Filters:** Filter By (All Guests, Premium Loyalty, Recent Check-outs, Unpaid Balance); Status (Active Stays, Reserved, Archived); Showing 1–10 of 482.
- **Columns:** Name & Identity, Loyalty Status, Contact Details, Stay History, Payment, Actions.
- **Rows:** Alexander Thorne #RTN-0012 Platinum Elite Settled; Elena Rodriguez #RTN-0089 Silver Pending; Marcus Vancity #RTN-0104 Royal Founder (`diamond`) Settled; Sarah Jenkins #RTN-0412 Standard Overdue — each with View Details.
- **JS:** None found (selects static).

### screen.png
- Same shell, stats, filters, four guests, pagination, footer.

### Discrepancies
- Royal Founder badge icon: HTML `diamond`; screen may show heart-style glyph.
- Header profile: HTML `account_circle`; screen may show avatar photo.

---

## payment_verification

### code.html
- **Layout:** Super Admin sidebar; Payment Verification active; max-w 1280px.
- **Header:** Search transactions...; notifications; account_circle.
- **Page:** Payment Verification; Export Report; Manual Entry.
- **Stats:** Pending Verification 24 High Priority; Total Verified Today 142 **+12%**; Transaction Volume ₹8.4L; Instant Settlement Active (gold).
- **Queue filters:** All Methods / Credit Card / Bank Transfer / UPI; Newest First / Amount High-Low.
- **Table:** TXN ID, Guest, Date/Time, Amount, Method, Status, Actions — rows #TXN-88291 Pending, #TXN-88289 Verified, #TXN-88285 Flagged (with night counts in guest sublines).
- **Pagination:** Showing 1–10 of 124; Previous / Next.
- **Panels:** Verification Guidelines (3 bullets); Audit Log (3 entries).
- **JS:** None found.

### screen.png
- Same shell and queue; Instant Settlement gold card; guidelines + audit; footer Secure Admin System.
- **Confirmed:** Total Verified Today trend shows **-12%** (green) on `payment_verification/screen.png`.

### Discrepancies
- **DISCREPANCY:** Trend on Total Verified Today: `payment_verification/code.html` = `+12%`; `payment_verification/screen.png` = `-12%`.

---

## revenue_dashboard

### code.html
- **Layout:** Super Admin sidebar; Revenue active; `borderRadius` 0px.
- **Header:** Search reports...; notifications; Admin.
- **Page:** Revenue Analytics; Q4 2023; Export CSV; Generate Report.
- **KPIs:** Gross Revenue $482,950 +12.5%; ADR $345 +3.2%; Net Profit $192,400 -1.4%; RevPAR $288.50 +5.1%.
- **Revenue Flow:** Income (gold) / Expenses (black) stacked bars Oct–Mar (defined in HTML).
- **Expense Distribution (black):** Staff Payroll 45%; Property Maintenance 22%; Marketing & Sales 18%; Utilities & Supplies 15%.
- **Recent Transactions:** #TX-94021…#TX-94024 with categories Accommodation/Maintenance/Dining/Events; View All Activity.
- **JS:** None found.

### screen.png
- Same KPIs, expense panel, transactions, footer.
- **Confirmed:** Revenue Flow chart area empty (months labeled; bars not visible) on `revenue_dashboard/screen.png`.

### Discrepancies
- **DISCREPANCY:** Revenue Flow bars present in `revenue_dashboard/code.html`; empty chart in `revenue_dashboard/screen.png`.
- Export CSV chrome styling may differ (black/zinc in HTML vs gold-tinted on screen) — presentation only.

---

## menu_management

### code.html
- **Layout:** Super Admin sidebar; Menu Management active.
- **Header:** Search icon only; notifications; account_circle. No red badge in markup.
- **Page:** Menu Management; Print Menu; Create New Item.
- **Tabs:** ALL ITEMS (active), SIGNATURE STARTERS, MAIN COURSE, DESSERTS & CAKES, BEVERAGE LIST.
- **Cards:** Ratna Signature Lamb $42 Popular Visible toggle; Midnight Ganache $14; Spring Harvest Salad $18; New Addition Imperial Lobster Thermidor Draft $85 Publish Now.
- **Bulk Quick Edit:** Crispy Duck Confit In Stock $34; Truffle Mushroom Risotto Low Stock $28; visibility + more_horiz.
- **JS:** None found.

### screen.png
- Same items, tabs, draft panel, bulk table, footer. B&W food photos; gold accents.

### Discrepancies
- Notification badge: earlier visual reads reported a red bell dot on `menu_management/screen.png`; `menu_management/code.html` has no badge markup — treat as possible DISCREPANCY (badge presence).
- Second bulk action icon: HTML `more_horiz`; screen may read as minus-like glyph.

---

## guest_orders_management

### code.html
- **Layout:** Super Admin sidebar; Guest Orders active.
- **Header:** Search orders...; notifications; account_circle.
- **Create New Order form:** Guest Room Number; Guest Name (readonly “Searching account...”); Select Menu Items (Saffron Risotto, Classic Beef Wellington, Lobster Bisque, Truffle Pasta); Quantity; Priority Normal/Urgent/VIP; Special Instructions; Add Order to Account.
- **Active Room Service Orders:** badge 14 Orders Today; #ORD-2841 Preparing; #ORD-2840 Out for Delivery; #ORD-2838 Delivered; View All Historical Orders.
- **Stats:** Most Ordered Signature Ribeye; 18m Avg. Prep Time; 98% Service Rating.
- **JS:** None found (submit has no handler).

### screen.png
- Matches form fields, order rows, stats, footer.

### Discrepancies
- None found.

---

## messages

### code.html
- **Layout:** Management Suite sidebar; Messages active; three-pane body (threads | chat | Channel Details).
- **Header:** Staff Portal | Messaging Center; Search chats...; notifications, settings, account_circle.
- **Threads:** Front Desk Team (selected), Kitchen Staff, Maintenance Manager, Housekeeping North, Night Security; Archive All Chats; add_comment control.
- **Chat:** Front Desk Team 4 participants; call/videocam/info; Today Oct 24 messages (Sarah M., Manager ME, Urgent Notification Room 402 plumbing, James K.); quick alerts Need Assistance / Guest Arrived / Request Clean / Security Alert; composer + attachment/image/mood + send.
- **Channel Details:** Lobby image; Top Contributors Sarah Miller ADMIN / James Kim STAFF; Shared Media placeholders; View All Files.
- **JS:** None found.

### screen.png
- Four-column Messaging Center matching HTML at wide viewport.

### Discrepancies
- Active Threads add control: HTML amber `add_comment` text icon; screen filled brown square with white “+”.

---

## staff_management

### code.html
- **Layout:** Super Admin sidebar; Staff active; sticky header.
- **Header:** Hotel The Ratna Inn; search icon only; notifications; account_circle.
- **Page:** Staff Directory; Onboard New Staff.
- **Metrics:** Total Workforce 124 (+4.2%); Current Shifts 42; Average Performance 4.8; Staff Attendance 98%.
- **Active Members:** filters All Departments / Status; rows Elena Rodriguez On Duty 5★; Marcus Chen Off Duty **4 filled + 1 empty**; Sarah Jenkins On Duty 5★; View All Directory Entries.
- **Lower:** Departmental Pulse 94%/88%/91%; Ongoing Tasks VIP Suite Turnover / Grand Hall Setup / Concierge Briefing.
- **JS:** None found.

### screen.png
- Same metrics, table, pulse, tasks, footer System Operational.
- **Confirmed:** Performance column shows five filled gold stars for listed staff on `staff_management/screen.png` (includes Marcus visually as five filled).

### Discrepancies
- **DISCREPANCY:** Marcus Chen stars: `staff_management/code.html` = 4 filled + 1 empty; `staff_management/screen.png` = five filled.

---

## system_settings

### code.html
- **Layout:** Super Admin sidebar; Settings active.
- **Header:** Search settings...; notifications; account_circle.
- **Global Settings:** Branding & Identity — PROPERTY NAME “Hotel The Ratna Inn”; BRAND PRIMARY COLOR `#BE8C32` (span, not input); UPLOAD LOGO + CHOOSE FILE.
- **System Health (dark):** API Online; Storage 74%/10TB; Backup 2h Ago; PERFORM DIAGNOSTIC.
- **Localization:** DEFAULT CURRENCY USD/EUR/INR; TIMEZONE Mumbai/London/New York.
- **Security:** 2FA toggle (static on); Automatic Session Timeout 30 MIN; Restricted IP Access CONFIGURE.
- **System Preferences:** Email Templates MANAGE TEMPLATES; PMS Integration API KEY SETTINGS; Inventory Rules EDIT POLICIES.
- **Actions:** Discard Changes; Save Configuration.
- **Footer:** Address New Delhi; Admin Console v2.4.0.
- **JS:** None found.

### screen.png
- Same sections, values, Discard/Save, footer version string.

### Discrepancies
- Active nav indicator side: HTML right border; screen may show left bar.
- Brand hex presentation: HTML `<span>`; screen field-like box — same value `#BE8C32`.

---

## ratna_heritage

### DESIGN.md
- Only file present. YAML tokens: surface `#f9f9f9`, primary `#000000`, secondary `#7e5700`, gold narrative `#BE8C32`, bronze `#775117`, typography Noto Serif + Be Vietnam Pro, spacing unit 4px, container-max 1280px, gutter 24px, section-padding 80px, sharp 0px radius.
- Prose: Minimalism + Corporate/Modern; black primary buttons; transparent sticky nav; black footer; bottom-border inputs; gold focus.

### code.html / screen.png
- **Missing** — no UI page inventory possible.

### Discrepancies
- N/A (no paired code/screen assets).

---

## Cross-cutting observations (evidenced only)

1. Two sidebar patterns appear across folders:
   - **Management Suite** (staff ops): Dashboard, Check-in/out, Guest Requests, Housekeeping & Maintenance, Messages + Create Booking — seen in `staff_dashboard`, `check_in_out`, `housekeeping_maintenance`, `customer_database`, `messages`.
   - **Super Admin / Ratna Inn Management**: Bookings, Rooms, Guests, Staff, Revenue, Menu Management, Guest Orders, Payment Verification, Settings — seen in `bookings_management`, `rooms_management`, `guests_database`, `payment_verification`, `revenue_dashboard`, `menu_management`, `guest_orders_management`, `staff_management`, `system_settings`.
2. No custom JS application logic found in any inventoried `code.html` (Tailwind config only; static markup).
3. `ratna_heritage` is design-token documentation, not a panel screen.
