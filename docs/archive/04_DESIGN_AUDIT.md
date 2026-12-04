# 04 — Design System Audit

Guest design system tokens extracted from `DOCUMENTATION.md` (and aligned with `ratna_heritage/DESIGN.md` / root `PROJECT_CONTEXT.md`). Per-folder match/diverge notes cite blueprint `code.html` / `screen.png` only for observations; guest tokens cite `DOCUMENTATION.md` or `ratna_heritage/DESIGN.md`.

---

## A. Canonical guest / brand tokens

### Colors (`DOCUMENTATION.md` Design System)
| Token | Value | Use |
|-------|-------|-----|
| Main gold | `#BE8C32` | buttons, borders, active states |
| Dark gold | `#7e5700` | hover |
| Light gold | `#fec566` | highlights |
| Very light gold | `#fffbf0` | backgrounds |
| Black | `#000000` | primary buttons, headings |
| Near black | `#1b1b1b` | body text |
| Medium grey | `#535353` | subtext, labels |
| Warm grey | `#4c4546` | paragraph text |
| Light border | `#e2e2e2` | borders |
| Off-white | `#f9f9f9` | page backgrounds |
| Card grey | `#eeeeee` | card backgrounds |

### Typography (`DOCUMENTATION.md`)
- **Noto Serif** — headings, hotel name, prices
- **Be Vietnam Pro** — body, buttons, labels

### Spacing / shape (`DOCUMENTATION.md`)
- Section padding ~`80px`
- Max width `1280px`
- Grid gap ~`1rem`
- **`border-radius: 0`** (sharp corners)

### Additional from `ratna_heritage/DESIGN.md`
- Spacing unit `4px`; gutter `24px`; margin-edge `32px`; container-max `1280px`
- Narrative bronze `#775117`; dark grey `#535353`; light grey `#D5D5D5`
- Components described: primary black buttons; transparent sticky nav; black 4-col footer; bottom-border inputs with gold focus; 0px radius

### Reusable guest CSS classes (from `src/assets/main.css` / guest port; also referenced in `DOCUMENTATION.md` examples)
| Class | Role |
|-------|------|
| `.btn-primary` | Primary CTA |
| `.btn-outline` | Outline CTA (e.g. Staff Login link example in DOCUMENTATION) |
| `.btn-gold` | Gold accent button |
| `.form-field` / `.form-label` / `.form-input` | Form controls |
| `.room-card` (+ overlay/info) | Room media card (guest home) |
| `.nav-inner` / `.nav-logo` / `.nav-links` / `.nav-link` | Guest nav |
| `.modal` / `.modal-backdrop` / `.modal-close` | Modals |

Staff blueprints generally use **Tailwind CDN utility classes**, not these guest class names — deviation called out per folder below.

---

## B. Per-folder match / diverge

### staff_login_hotel_the_ratna_inn
| Match | Diverge |
|-------|---------|
| Noto Serif + Be Vietnam Pro; gold `#BE8C32`; black footer; sharp branding intent (`code.html`) | Tailwind CDN instead of guest `.btn-*` / `.form-input`; header solid white on `screen.png` vs guest transparent sticky nav (`ratna_heritage/DESIGN.md`); Material Icons set |

### staff_dashboard
| Match | Diverge |
|-------|---------|
| Serif/sans pairing; black CTAs; light surfaces (`code.html`, `screen.png`) | Amber/orange active accents vs strict `#BE8C32` gold (Tailwind `amber-*`); Management Suite chrome not in guest CSS; soft/card shadows possible on screen; Tailwind utilities not guest classes |

### bookings_management
| Match | Diverge |
|-------|---------|
| Explicit `#BE8C32` active nav / accents; Noto Serif + Be Vietnam Pro; 0-radius intent; black footer (`code.html`) | Tailwind admin shell; calendar-specific absolute positioning; currency `$` sample data vs guest NPR/`रू` in DOCUMENTATION rates |

### check_in_out
| Match | Diverge |
|-------|---------|
| Forced `borderRadius: 0`; serif brand; black primary (`code.html`) | Amber active states; error-red payment emphasis; Tailwind Management Suite layout |

### rooms_management
| Match | Diverge |
|-------|---------|
| Gold `#BE8C32` prices/active; serif titles; status color accents on cards (`code.html`, `screen.png`) | Does not reuse guest `.room-card` class; Tailwind cards; `$` prices vs guest NPR |

### housekeeping_maintenance
| Match | Diverge |
|-------|---------|
| Sharp corners forced; black/amber staff chrome (`code.html`) | Amber vs gold token; bottom vs top status borders DISCREPANCY (`01_INVENTORY.md`); Tailwind only |

### guests_database
| Match | Diverge |
|-------|---------|
| `#BE8C32` accents; Super Admin gold active (`code.html`) | Table-heavy admin UI not in guest class set; `$` spend amounts |

### customer_database
| Match | Diverge |
|-------|---------|
| Brand fonts; black buttons (`code.html`, `screen.png`) | Amber Management Suite; loyalty **rounded pills** on screen (conflicts with sharp-corner brand rule in DOCUMENTATION / DESIGN.md) |

### payment_verification
| Match | Diverge |
|-------|---------|
| `#BE8C32` active + Instant Settlement card; max-width 1280px; sharp corners; fonts (`code.html`, `screen.png`) | Tailwind; INR `₹` volume vs guest NPR documentation; FonePay not shown (methods Visa/Bank/UPI) |

### revenue_dashboard
| Match | Diverge |
|-------|---------|
| Gold KPI values; 0px radius theme; fonts (`code.html`) | Chart bars missing on `screen.png` vs HTML; `$` KPIs; Tailwind; unused `glass-card` CSS in HTML |

### menu_management
| Match | Diverge |
|-------|---------|
| `#BE8C32` scrollbar/prices/active; fonts; black footer (`code.html`) | Tailwind; food cards ≠ `.room-card`; possible notification badge diverge |

### guest_orders_management
| Match | Diverge |
|-------|---------|
| Gold active nav; bottom-border-ish inputs on screen; fonts (`code.html`, `screen.png`) | Tailwind form (not `.form-input`); `$`/English menu samples |

### messages
| Match | Diverge |
|-------|---------|
| Brand fonts; black CTA Create Booking (`code.html`) | Amber Management Suite; multi-pane chat pattern absent from guest CSS; add-thread control visual DISCREPANCY |

### staff_management
| Match | Diverge |
|-------|---------|
| `#BE8C32` active/pulse bars; fonts; sharp cards (`code.html`, `screen.png`) | Tailwind; star rating UI; Marcus star DISCREPANCY |

### system_settings
| Match | Diverge |
|-------|---------|
| Brand color field `#BE8C32`; fonts; black/gold actions (`code.html`, `screen.png`) | Tailwind settings grid; 2FA toggle chrome; New Delhi address sample (guest site is Dharan, Nepal per `PROJECT_CONTEXT.md`) — **content diverge / OPEN QUESTION** |

### ratna_heritage
| Match | Diverge |
|-------|---------|
| DESIGN.md aligns with DOCUMENTATION gold/black/fonts/1280/0 radius | No UI to audit; secondary token `#7e5700` vs DESIGN secondary `#7e5700` / brass narrative `#BE8C32` — consistent family |

---

## C. Cross-cutting deviation summary

1. **Implementation stack:** All inventoried `code.html` screens use Tailwind CDN + Material Symbols, not guest `main.css` class library (`01_INVENTORY.md`).
2. **Two accent systems:** Super Admin screens often hardcode `#BE8C32`; Management Suite screens often use Tailwind `amber-*` — brand gold consistency not uniform.
3. **Currency mix:** Blueprint samples use `$`, `₹`, and guest docs use `रू` / NPR — unresolved for staff UI.
4. **Guest reusable classes** (`.btn-primary`, `.form-input`, `.room-card`, etc.) are **not present** in blueprint HTML — rebuild must either port tokens into new staff classes or deliberately reuse guest classes (Phase 4 decision).
5. **Sharp corners:** Mostly respected; `customer_database` loyalty pills on screen are a noted rounding diverge.
6. **Footers:** Nearly every screen includes a heavy multi-column black marketing footer — matches brand footer idea (`ratna_heritage/DESIGN.md`) but is unusual for an app shell (observation only).

---

## D. Implications for Phase 4 (no build yet)

- Prefer tokens from `DOCUMENTATION.md` + `ratna_heritage/DESIGN.md`: `#BE8C32`, black, Noto Serif, Be Vietnam Pro, 1280px, 0 radius.
- Reconcile amber Management Suite accents → gold `#BE8C32` unless product decides dual themes.
- Decide reuse of `.btn-primary` / `.form-input` vs new `.staff-*` classes mirroring the same tokens.
- Resolve currency and address/sample-content OPEN QUESTIONS before implementation copy is frozen.
