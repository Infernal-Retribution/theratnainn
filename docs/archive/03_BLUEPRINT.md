# 03 — Connections & Blueprint

Evidence-only links between blueprint folders, plus mapping to `DOCUMENTATION.md` staff panels. Sources: `docs/01_INVENTORY.md`, `DOCUMENTATION.md` § Staff Portal Structure.

---

## 1. Evidenced folder → folder relationships

| From | To | Evidence | Link type |
|------|-----|----------|-----------|
| bookings_management | rooms_management | Shared Super Admin nav item “Rooms” (`bookings_management/code.html`, `rooms_management/code.html`) | Nav sibling |
| bookings_management | guests_database | Shared nav “Guests” | Nav sibling |
| bookings_management | staff_management | Shared nav “Staff” | Nav sibling |
| bookings_management | revenue_dashboard | Shared nav “Revenue” | Nav sibling |
| bookings_management | menu_management | Shared nav “Menu Management” | Nav sibling |
| bookings_management | guest_orders_management | Shared nav “Guest Orders” | Nav sibling |
| bookings_management | payment_verification | Shared nav “Payment Verification” | Nav sibling |
| bookings_management | system_settings | Shared nav “Settings” | Nav sibling |
| bookings_management | check_in_out | Action “PROCEED TO CHECK-IN” (`bookings_management/code.html`) | Named action → check-in flow |
| staff_dashboard | check_in_out | Shared Management Suite nav “Check-in/out”; button “View Arrivals”; arrival “Check In” (`staff_dashboard/code.html`) | Nav + named actions |
| staff_dashboard | messages | Shared nav “Messages”; “Recent Messages”; “Reply” (`staff_dashboard/code.html`) | Nav + named actions |
| staff_dashboard | housekeeping_maintenance | Shared nav “Housekeeping & Maintenance”; maintenance “Assign Staff” / “View Log” (`staff_dashboard/code.html`) | Nav + named actions |
| staff_dashboard | customer_database | Shared nav “Guest Requests” (Customer Database page uses same active item — `customer_database/code.html` comment + inventory) | Nav label overlap |
| check_in_out | staff_dashboard | Shared Management Suite nav “Dashboard” | Nav sibling |
| check_in_out | messages | Shared nav “Messages” | Nav sibling |
| check_in_out | housekeeping_maintenance | Shared nav “Housekeeping & Maintenance” | Nav sibling |
| check_in_out | customer_database | Shared nav “Guest Requests” | Nav sibling |
| housekeeping_maintenance | messages / staff_dashboard / check_in_out / customer_database | Same Management Suite nav set | Nav siblings |
| messages | (same Management Suite set) | Same nav labels | Nav siblings |
| rooms_management | guests_database | Sample action “Manage Guest” on occupied rooms (`rooms_management/code.html`) | Named action toward guest context |
| guest_orders_management | menu_management | Shared nav; form “Select Menu Items” options (`guest_orders_management/code.html`) | Nav + shared menu-item concept |
| menu_management | guest_orders_management | Shared Super Admin nav “Guest Orders” | Nav sibling |
| payment_verification | revenue_dashboard | Shared Super Admin nav; both show transaction IDs/amounts/status (`payment_verification/code.html`, `revenue_dashboard/code.html`) | Nav + shared field vocabulary |
| staff_login_hotel_the_ratna_inn | (portal) | “Staff Access” / “Sign In to Portal” / “Login as Super Admin” (`staff_login_hotel_the_ratna_inn/code.html`) | Auth entry — target panel after login NOT YET VERIFIED (no post-login href) |
| ratna_heritage | (all) | Design tokens only (`ratna_heritage/DESIGN.md`) — no UI links | Design system source, not a panel link |

### Shared field / ID vocabulary (evidenced samples)

| Shared concept | Appears in | Example evidence |
|----------------|------------|------------------|
| Room numbers (402, 208, 105, 101, etc.) | staff_dashboard, check_in_out, housekeeping_maintenance, rooms_management, bookings_management, messages, guest_orders_management | e.g. Room 402 in `staff_dashboard/code.html`, `check_in_out/code.html`, `messages/code.html` |
| Guest names (Elena / Marcus / Sarah patterns) | Multiple folders | Similar names across `check_in_out`, `guests_database`, `customer_database`, `staff_management` — **not proven same records** |
| Transaction IDs | payment_verification (`#TXN-…`), revenue_dashboard (`#TX-…`) | Different ID prefixes — related domain, not matching IDs |
| Menu item names | menu_management vs guest_orders_management | Overlap of culinary domain; sample items differ (Lamb/Ganache vs Risotto/Wellington) |

---

## 2. Relationship diagram

```mermaid
flowchart TB
  LOGIN[staff_login_hotel_the_ratna_inn]

  subgraph MGMT["Management Suite nav shell"]
    DASH[staff_dashboard]
    CIO[check_in_out]
    CUST[customer_database<br/>nav: Guest Requests]
    HK[housekeeping_maintenance]
    MSG[messages]
  end

  subgraph ADMIN["Super Admin nav shell"]
    BK[bookings_management]
    RM[rooms_management]
    GD[guests_database]
    SM[staff_management]
    REV[revenue_dashboard]
    MENU[menu_management]
    ORD[guest_orders_management]
    PAY[payment_verification]
    SET[system_settings]
  end

  DESIGN[ratna_heritage DESIGN.md]

  LOGIN -.->|post-login target NOT YET VERIFIED| DASH
  LOGIN -.->|post-login target NOT YET VERIFIED| BK

  DASH --> CIO
  DASH --> MSG
  DASH --> HK
  DASH --> CUST
  BK -->|PROCEED TO CHECK-IN| CIO
  RM -->|Manage Guest| GD
  ORD --> MENU
  PAY --- REV
  DESIGN -.->|tokens| MGMT
  DESIGN -.->|tokens| ADMIN
```

---

## 3. Map to `DOCUMENTATION.md` staff.html panels

From `DOCUMENTATION.md` panels: `dashboard`, `bookings`, `checkinout`, `rooms`, `housekeeping`, `payments`, `revenue`, `guests`, `staff`, `messages`, `settings`.

| Blueprint folder | DOCUMENTATION.md panel | Notes |
|------------------|------------------------|-------|
| staff_login_hotel_the_ratna_inn | (login, not a content panel) | Documented as portal entry in `DOCUMENTATION.md` file list / roles section |
| staff_dashboard | `dashboard` | Matches |
| bookings_management | `bookings` | Matches |
| check_in_out | `checkinout` | Matches; inventory shows no walk-in form though `DOCUMENTATION.md` mentions one — **OPEN QUESTION** |
| rooms_management | `rooms` | Matches (17 units copy aligns with DOCUMENTATION “17 rooms”) |
| housekeeping_maintenance | `housekeeping` | Matches |
| payment_verification | `payments` | Matches (FonePay named in DOCUMENTATION; blueprint shows Visa/Bank/UPI — **OPEN QUESTION**) |
| revenue_dashboard | `revenue` | Matches (page title “Revenue Analytics”) |
| guests_database | `guests` | Matches |
| customer_database | **new/unmapped** (or alternate guests UI) | Label “Customer Database”; nav “Guest Requests” — not a DOCUMENTATION panel ID |
| staff_management | `staff` | Matches |
| messages | `messages` | Matches |
| system_settings | `settings` | Matches |
| menu_management | **new/unmapped** | Not in DOCUMENTATION panel list |
| guest_orders_management | **new/unmapped** | Not in DOCUMENTATION panel list |
| ratna_heritage | **new/unmapped** (not a panel) | Design doc only |

---

## 4. Unmapped / Unclear

1. **Two nav shells:** Management Suite vs Super Admin — whether one portal merges both, role-gates them, or they are alternate mock generations is **NOT YET VERIFIED** (no code connects them beyond shared brand).
2. **`customer_database` vs `guests_database`:** both guest registries with different schemas/stats/nav shells — which is canonical `guests` panel, or both needed, is unclear.
3. **`menu_management` / `guest_orders_management`:** evidenced in Super Admin nav and blueprints; absent from `DOCUMENTATION.md` panel table → new panels unless docs outdated.
4. **`ratna_heritage`:** design tokens only; no screen to map.
5. **Login destination:** `staff_login_hotel_the_ratna_inn` has no post-login navigation target in HTML.
6. **DOCUMENTATION walk-in form** on check-in panel vs blueprint `check_in_out` (no walk-in form in inventory) — discrepancy between docs and blueprint.
7. **DOCUMENTATION FonePay** payments vs blueprint payment methods Visa / Bank Transfer / UPI — methods disagree; do not silently pick one.
8. **Guest Requests** nav label maps to `customer_database` page title in that folder only — unclear if Guest Requests is a separate missing screen.

---

## 5. Suggested Phase 5 dependency order (from this blueprint)

Unchanged from briefing unless noted:
1. Login → 2. Dashboard (ops shell) **and/or** Bookings (admin shell) — **dual shell OPEN QUESTION**
3. Bookings → Check-in (evidenced “PROCEED TO CHECK-IN”)
4. Rooms → Guests (“Manage Guest”)
5. Housekeeping (ops shell)
6. Guests / Customer (reconcile unmapped pair before build)
7. Payments ↔ Revenue (shared domain)
8. Menu → Guest Orders (menu items feed orders form)
9. Messages → Staff → Settings
10. ratna_heritage as token source, not a panel build
