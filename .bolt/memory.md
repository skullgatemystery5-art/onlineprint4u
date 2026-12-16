# Project memory

## Product intent & audience

- OnlinePrint4U (onlineprint4u.in) — online printing services site originally imported from GitHub (`skullgatemystery5-art/onlineprint4u`).
- Original rule was "no changes to layout, text, pricing, colors, functionality"; user-approved edits allowed. Recent work: contact-detail updates, shipping policy content, file upload fix, and two theme refreshes (cyan → user-requested WhatsApp green/teal, now current).
- Rates confirmed accurate: B&W 70 GSM A4 ₹1/single, ₹0.50/double; Color ₹5/single, ₹4/double. ₹149 min order for Patna doorstep delivery; nationwide via India Post Speed Post & Shiprocket.

## Brand personality & voice

- Trust-forward print service; hero trust stats: "50K+ Pages Printed", "12K+ Happy Customers", "24/7 Online Ordering", "500+ Pin Codes Covered".
- Support contact: +91 78089 81226 as tappable tel/WhatsApp links.

## Visual design & UX direction

- Theme is CSS-variable driven; retheme globally from one place. Watch for hardcoded colors outside the variable system (e.g., floating calculator had hardcoded blue/cyan — fixed).
- Current palette (WhatsApp-inspired, user-specified):
  - Teal green #075E54 — top nav/logo, active links, section titles, key trust badges, rate-card headers.
  - Emerald #25D366 CTAs (white text), hover #128C7E — Upload & Print Now, Calculate Price, Razorpay pay buttons, floating chat/support button, process step-number circles.
  - Backgrounds alternate pure white and soft mint/chat tint (#ECE5DD / #F0FDF4).
  - White cards, upload box, rate tables with light-green borders (#D1FAE5), soft shadows; mint #DCF8C6 highlight badges for active selections, double-sided savings, "Best Value" tags, price tags, hero stat card accents.
  - Text: deep charcoal/ink #111B21 (headings/body), muted slate #54656F (secondary). Footer: dark teal (#0B141A/#075E54) with white text.
- Hero: mint-to-white gradient; brand name highlighted in teal. 4-step workflow with emerald numbered badges.
- Navbar: top-level items (Why Us, Services, Process, Delivery, Rate Card, Reviews, FAQ, Contact) with dropdowns; cart icon; emerald "Upload & Print Now" header CTA. Mobile: expandable sub-items that close on navigation.
- Footer: dark teal bg, white text; column links incl. Shipping Policy link in Company column.
- Policy pages pattern: header (title + subtitle) above white card with numbered sections; delivery zones as 2-column table.
- Full mobile responsiveness; smooth hover transitions; user emphasizes crisp high-contrast text.

## Decisions, constraints & rationale

- Stack: Vite + React, Firebase (auth, storage, payments, cloud functions for order notifications); functions need `npm install` before build. Firebase config in a `.env` intentionally not copied locally.
- Theme refreshes done without touching pricing data, Firebase, Razorpay, admin routes, upload logic, or nav functionality. Terms and Privacy Policy pages don't exist yet — no dead footer links added.
- Contact details: address "Ram Babu Market, Near GOAL Institute, Gola Road, Patna, Bihar - 801503"; phone 7808981226 / +91 78089 81226 across tel links, WhatsApp, dashboard, receipts, cloud-function notifications; old numbers removed.
- Local same-day pincode list (800011–800015 etc., excludes 801503) deliberately untouched.
- File upload fix (done): files upload to Storage `orders/` at order placement in both cart/checkout paths; download URL saved under every field name the admin panel checks; submission blocked until uploads succeed; 5-min timeout for large uploads (up to 200MB).
- Broad codebase grep can hang (large generated folders) — narrow searches to source folders.

## Open questions & assumptions

- Firebase env vars missing locally — auth/uploads/payments untestable in preview.
- Footer address wording: "Ram Babu Market, Near GOAL Institute…" vs earlier "Near Goal Institute" — pending user confirmation.
- Whether pincode 801503 (Gola Road) should be a local delivery area; policy page calls it "Patna Local" while the pincode list excludes it — unresolved.