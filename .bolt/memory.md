# Project memory

## Product intent & audience

- OnlinePrint4U (onlineprint4u.in) — online printing services site originally imported from GitHub (`skullgatemystery5-art/onlineprint4u`).
- Original rule was "no changes to layout, text, pricing, colors, functionality"; user-approved edits allowed. Recent work: contact-detail updates, shipping policy content, file upload fix, and a full visual theme refresh (user-requested).
- Rates confirmed accurate: B&W 70 GSM A4 ₹1/single, ₹0.50/double; Color ₹5/single, ₹4/double. ₹149 min order for Patna doorstep delivery; nationwide via India Post Speed Post & Shiprocket.

## Brand personality & voice

- Trust-forward print service; hero trust stats: "50K+ Pages Printed", "12K+ Happy Customers", "24/7 Online Ordering", "500+ Pin Codes Covered".
- Support contact: +91 78089 81226 as tappable tel/WhatsApp links.

## Visual design & UX direction

- Theme is CSS-variable driven; retheme globally from one place.
- Palette: Print Cyan #0077B6 (headings, active nav, key icons, rate-card headers), Action Coral #F97316 / hover #EA580C (primary CTAs: Upload & Print Now, Calculate Price, Razorpay pay), Deep Ink #0F172A (headings/body, footer bg), Slate #475569 (secondary text), Off-White #F8FAFC (sections), White cards with #E2E8F0 borders, Emerald #10B981 (success states, free-delivery badges, WhatsApp button).
- Typography: Plus Jakarta Sans (display/headings) + Inter (body), Google Fonts.
- Hero: white-to-soft-cyan gradient; brand name highlighted in Print Cyan. Trust stat cards. 4-step workflow with cyan numbered badges.
- Watch for hardcoded colors outside the variable system (e.g., floating calculator was hardcoded blue).
- Navbar: top-level items (Why Us, Services, Process, Delivery, Rate Card, Reviews, FAQ, Contact) with dropdowns; "Delivery" (truck icon) between Process and Rate Card; cart icon; coral "Upload & Print Now" header CTA. Mobile: expandable sub-items that close on navigation.
- Footer: Deep Ink bg, white text; column links incl. Shipping Policy link in Company column.
- Policy pages pattern: header (title + subtitle) above white card with numbered sections; delivery zones as 2-column table.
- Full mobile responsiveness; smooth hover transitions on buttons/cards.

## Decisions, constraints & rationale

- Stack: Vite + React, Firebase (auth, storage, payments, cloud functions for order notifications); functions need `npm install` before build. Firebase config in a `.env` intentionally not copied locally.
- Contact details: address "Ram Babu Market, Near GOAL Institute, Gola Road, Patna, Bihar - 801503" (newer wording supersedes earlier "Near Goal Institute" — user asked to confirm which is correct); phone 7808981226 / +91 78089 81226 across tel links, WhatsApp, dashboard, receipts, cloud-function notifications; old numbers removed.
- Local same-day pincode list (800011–800015 etc., excludes 801503) deliberately untouched.
- File upload fix (done): files upload to Storage `orders/` at order placement in both cart/checkout paths; download URL saved under every field name the admin panel checks; submission blocked until uploads succeed; 5-min timeout for large uploads (up to 200MB). Admin panel's Printing Requirements column was already correct.
- Theme refresh done without touching pricing data, Firebase, Razorpay, admin routes, or nav functionality. Terms and Privacy Policy pages don't exist yet — no dead footer links added.
- Broad codebase grep can hang (large generated folders) — narrow searches to source folders.

## Open questions & assumptions

- Firebase env vars missing locally — auth/uploads/payments untestable in preview.
- Footer address wording: "Ram Babu Market, Near GOAL Institute…" vs earlier "Near Goal Institute" — pending user confirmation.
- Whether pincode 801503 (Gola Road) should be a local delivery area; policy page calls it "Patna Local" while the pincode list excludes it — unresolved.