# Machala Cargo — B2B Digital Freight Marketplace (Interactive Prototype)

**Tagline:** *SMARTER FREIGHT. BETTER CONNECTIONS.*

Machala Cargo is a Pakistan-focused B2B digital freight marketplace prototype connecting **shippers / cargo owners** directly with **carriers / transport companies**. Machala Cargo does **not** own trucks; it provides the digital marketplace workflow from load posting through carrier offers, shipper-controlled selection, booking records, status updates, demo messaging, and completed-booking reviews.

## How to Run Locally

No build tools or Node.js installation are required. Simply open:

`index.html`

in Google Chrome, Microsoft Edge, or any modern browser. All data persists locally in `localStorage` under the key `machala_cargo_state_v1`.

## Demo Accounts (One-Click or Manual Sign-In)

- **Demo Shipper:** `shipper@machalacargo.demo` / `demo` (`Indus Textile Exports (Sample)`, Faisalabad)
- **Demo Carrier 1:** `carrier@machalacargo.demo` / `demo` (`Chenab Freight Lines (Sample)`, Lahore)
- **Demo Carrier 2:** `margalla@machalacargo.demo` / `demo` (`Margalla Goods Transport (Sample)`, Rawalpindi)
- **Demo Carrier 3:** `portqasim@machalacargo.demo` / `demo` (`PortQasim Haulage (Sample)`, Karachi)

You can also register brand-new Shipper or Carrier accounts from `#/register`, switch roles from the sidebar footer, or click **Reset Sample Data** to restore the clean initial seed state.

## Architecture

- `index.html` — Application shell and script loader (works over both `file://` and `http://`)
- `styles/tokens.css`, `styles/base.css`, `styles/landing.css`, `styles/app.css` — Design tokens (`#142B4A` Navy, `#2589FF` Electric Blue, `#19A7A1` Teal, `#FFFFFF` White, Poppins font), responsive layout, and network-grid visual system
- `assets/hero-truck.jpg`, `assets/warehouse-dock.jpg` — Custom logistics imagery
- `js/icons.js` — Inline SVG icons and Machala Cargo geometric emblem (easily replaceable with your existing logo image)
- `js/data.js` — Pakistani cities, vehicle types, equipment options, booking stages, and labeled sample seed data (PKR currency)
- `js/store.js` — Unified client-side marketplace store with `localStorage` persistence, conflict-free offer acceptance, status timelines, document metadata, messaging, notifications, and completed-booking reviews
- `js/components.js` — Escaping helpers, PKR formatting, badges, modals, confirmations, toasts, and illustrative Pakistan freight corridor map
- `js/pages/landing.js` — Public homepage and `/loads` marketplace board
- `js/pages/auth.js` — Login and role-specific registration forms
- `js/pages/shipper.js` — Isolated Shipper Dashboard (8 sections)
- `js/pages/carrier.js` — Isolated Carrier Dashboard (8 sections)
- `js/pages/shared.js` — Shared dashboard shell, notifications popover, messaging view, and booking timeline/review modal
- `js/app.js` — Hash router

## Implemented (Prototype) vs. Backend Requirements (Production)

### Working in this Prototype (`localStorage`)
- Landing page, responsive sticky navigation, mobile drawer, and public Available Loads board
- Registration & login with separate Shipper and Carrier dashboards
- Shipper load posting with validation and immediate visibility in Carrier marketplace
- Carrier marketplace search, filtering (pickup, delivery, vehicle, min weight, pickup date), sorting, and cards/table toggle
- Carrier PKR offer submission, edit, and withdrawal
- Shipper offer review, side-by-side comparison matrix, manual Accept/Reject with confirmation (never auto-selects cheapest)
- Conflict prevention: accepting an offer marks the load `Booked`, closes all other pending offers on that load, creates a booking record, and notifies both sides
- Manual booking status milestones, document reference metadata notes, demo messaging, notifications, profile management, carrier vehicle list, and completed-booking reviews

### Requires Backend / Future Development (Clearly Labeled in UI)
- Production authentication & authorization (e.g., Supabase Auth with Row-Level Security policies)
- Persistent cloud database & real-time WebSocket subscriptions for messaging/notifications
- Secure file/image storage for cargo attachments, Bilty, and POD documents
- Manual company verification & onboarding workflow
- Real email/SMS/WhatsApp delivery for contact form inquiries and alerts
- Digital payment processing & escrow/invoicing
- Live GPS tracking, carrier telematics integrations, and real-time ETA
- AI decision-support assistants (load matching & bid summarization — strictly never auto-booking)
