# 📖 Hotel The Ratna Inn — Website Documentation
### Beginner's Guide for Designers & Developers

---

## 📁 Files in This Package

| File | What It Is |
|------|-----------|
| `index.html` | The **public guest website** (Home, Rooms, Booking, Dining, Seminar, About) |
| `staff.html` | The **staff portal** (Login, Dashboard, Bookings, Check-in, Rooms, Housekeeping, Payments, Revenue, Guests, Staff, Messages, Settings) |
| `DOCUMENTATION.md` | This guide |
| `DATABASE_SCHEMA.md` | Full database table structure for your developer |

---

## 🎨 DESIGN SYSTEM — What You Can Easily Change

### 🖌️ Colors
Open either HTML file and look for the `<style>` section near the top. Here are the main colors used:

```css
/* GOLD / AMBER — the accent color of the hotel */
#BE8C32    ← Main gold (buttons, borders, active states)
#7e5700    ← Dark gold (hover states)
#fec566    ← Light gold (highlights)
#fffbf0    ← Very light gold (backgrounds)

/* BLACKS & GREYS */
#000000    ← Pure black (primary buttons, headings)
#1b1b1b    ← Near black (body text)
#535353    ← Medium grey (subtext, labels)
#4c4546    ← Warm grey (paragraph text)
#e2e2e2    ← Light grey (borders)
#f9f9f9    ← Off-white (page backgrounds)
#eeeeee    ← Light grey (card backgrounds)
```

**To change the gold accent to a different color**, simply do a find-and-replace of `#BE8C32` with your new color.

---

### 🔤 Fonts
The website uses 2 Google Fonts:

| Font | Used For | How to change |
|------|----------|---------------|
| **Noto Serif** | Headings, hotel name, prices | Replace `'Noto Serif'` with any serif font |
| **Be Vietnam Pro** | Body text, buttons, labels | Replace `'Be Vietnam Pro'` with any sans-serif font |

To change fonts, find this line in `<head>`:
```html
<link href="https://fonts.googleapis.com/css2?family=Noto+Serif...
```
Go to [fonts.google.com](https://fonts.google.com), pick a font, and replace the link.

---

### 📐 Spacing & Sizing
Key sizes to know:

```css
padding: 80px    ← Section top/bottom padding (search "section")
max-width: 1280px ← Maximum page width
gap: 1rem        ← Space between grid items (1rem = 16px)
border-radius: 0 ← The design uses SHARP corners (no rounding)
```

---

## 🗂️ PAGE STRUCTURE — Guest Website (index.html)

The website has **6 pages** that all live in one file. They are shown/hidden with JavaScript.

### Page Navigation
Each page is a `<div>` with an `id`:

```html
<div class="page active" id="page-home">     ← Homepage (shown first)
<div class="page" id="page-rooms">           ← Rooms & Suites
<div class="page" id="page-booking">         ← Booking / Reservation
<div class="page" id="page-dining">          ← Restaurant
<div class="page" id="page-seminar">         ← Seminar Hall
<div class="page" id="page-about">           ← About Us
```

### Linking to a Page
To make a button go to a page, use:
```html
<button onclick="showPage('rooms')">View Rooms</button>
<button onclick="showPage('booking')">Book Now</button>
```

---

## 🏨 STAFF PORTAL STRUCTURE (staff.html)

The portal has a **sidebar** on the left and **content panels** on the right.

### Panels Available

| Panel ID | What it does |
|----------|-------------|
| `dashboard` | Overview with stats, quick actions, recent bookings |
| `bookings` | Full bookings table — create, edit, filter |
| `checkinout` | Today's arrivals and departures + walk-in form |
| `rooms` | Visual grid of all 17 rooms with status |
| `housekeeping` | Task list and maintenance requests |
| `payments` | FonePay verification queue |
| `revenue` | Revenue stats and room-type breakdown |
| `guests` | Guest database and search |
| `staff` | Team directory with roles and status |
| `messages` | Guest enquiry inbox |
| `settings` | Hotel info, room rates, payment config |

### User Roles
The login screen lets staff choose their role:

| Role | Access |
|------|--------|
| **Super Admin** | Everything — all panels visible |
| **Front Desk** | Dashboard, Bookings, Check-in/out, Rooms, Housekeeping, Messages |
| **Housekeeping** | Dashboard, Rooms, Housekeeping |

---

## 🏷️ ROOM RATES — How to Update Them

### In the Guest Website (index.html)
Search for `रू 4,500` (or any price) and update the value. Prices appear in:
- Room cards on the Rooms page
- The price estimator widget
- The booking form dropdown

### In the Staff Portal (staff.html)
Go to **Settings → Room Rates** panel to update rates via the UI (when connected to a database, this will save to the backend).

### Default Rates Set:
| Room Type | Rate per Night |
|-----------|---------------|
| Boutique Studio | रू 3,200 |
| Luxury Twin Room | रू 3,800 |
| Deluxe King Room | रू 4,500 |
| The Royal Suite | रू 8,500 |

---

## 💳 PAYMENT — FonePay Integration

Currently, FonePay shows a **QR code placeholder**. To make it live:

1. Sign up at [FonePay Merchant Portal](https://fonepay.com)
2. Get your **Merchant QR code image**
3. In `index.html`, find:
   ```html
   <span class="material-symbols-outlined" style="font-size:3rem;color:#cfc4c5">qr_code_2</span>
   ```
4. Replace with:
   ```html
   <img src="your-fonepay-qr.png" style="width:110px;height:110px"/>
   ```
5. For **dynamic QR** (auto-fills the booking amount), ask FonePay for their API SDK.

---

## 📧 EMAIL NOTIFICATIONS — How to Make Them Work

The booking form currently shows a success message. To send real emails:

**Option A — EmailJS (free, no server needed)**
1. Go to [emailjs.com](https://emailjs.com) and create a free account
2. Connect your Gmail or Outlook
3. Add this to `index.html` in `<head>`:
   ```html
   <script src="https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js"></script>
   ```
4. In `submitBooking()` function, add:
   ```javascript
   emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', {
     guest_name: name,
     guest_email: email,
     room: document.getElementById('b-roomtype').options[...].text,
     checkin: checkin,
     checkout: checkout,
   });
   ```

**Option B — Backend API (recommended when database is ready)**
Replace the `submitBooking()` function body with a `fetch()` call to your PHP/Node.js/Python server.

---

## 🗄️ DATABASE — What to Build

See `DATABASE_SCHEMA.md` for the full SQL schema. Here's a quick summary:

| Table | Purpose |
|-------|---------|
| `guests` | All guest personal info |
| `bookings` | Every reservation |
| `rooms` | Room details and current status |
| `payments` | Payment records and verification status |
| `staff` | Staff accounts and roles |
| `housekeeping` | Cleaning and maintenance tasks |
| `messages` | Guest enquiries from the contact form |
| `menu_items` | Restaurant menu |
| `orders` | In-room dining orders |

### Recommended Tech Stack
| Component | Recommendation |
|-----------|---------------|
| Database | **MySQL 8** or **PostgreSQL 15** |
| Backend | **PHP 8** (simple), **Node.js + Express**, or **Python + FastAPI** |
| Hosting | **Hostinger Nepal** (affordable, local support) |
| Domain | `.com.np` domain via Mercantile or WebSurfer Nepal |

---

## 🖼️ IMAGES — How to Replace Them

All images currently use Google-hosted placeholder URLs. To use your own hotel photos:

1. Upload your photos to your hosting server
2. Find the `<img src="https://lh3.googleusercontent.com/...">` tags
3. Replace the URL with your photo path:
   ```html
   <img src="images/hotel-exterior.jpg" alt="Hotel The Ratna Inn">
   ```

### Recommended Photo Sizes:
| Location | Size |
|----------|------|
| Hero / banner | 1920×1080px |
| Room cards | 800×600px |
| About / services | 600×750px |
| Restaurant / dining | 1200×800px |

---

## 📱 MOBILE RESPONSIVENESS

The website is responsive (works on phones). Key breakpoints:
- Below **768px** → hamburger menu appears, columns stack vertically
- Below **640px** → stat cards go to 2 columns

The staff portal is designed for **desktop/tablet use** (min 900px recommended).

---

## 🔗 CONNECTING THE TWO SITES

To link the guest site to the staff portal, find the "Staff Login" button in `index.html`:
```html
<button class="btn-outline" ...>Staff Login</button>
```
Change it to:
```html
<a href="staff.html" class="btn-outline">Staff Login</a>
```

---

## ✅ GO-LIVE CHECKLIST

- [ ] Replace all placeholder images with real hotel photos
- [ ] Update phone number, email, and address if different
- [ ] Set real FonePay QR code
- [ ] Set up EmailJS or backend email for booking confirmation
- [ ] Build and connect the database (see `DATABASE_SCHEMA.md`)
- [ ] Register a domain (e.g., `theratnainn.com.np`)
- [ ] Upload files to a web hosting server
- [ ] Test on mobile, tablet, and desktop
- [ ] Test the full booking flow end-to-end
- [ ] Set up SSL certificate (free via Let's Encrypt)

---

*Made for Hotel The Ratna Inn, Binayak Path, Dharan 56700, Nepal*
*Phone: 025-528397 | Email: stay@theratnainn.com.np*
