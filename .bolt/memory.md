# Project memory

## Product intent & audience

- OnlinePrint4U (onlineprint4u.in) — online printing services site originally imported from GitHub (`skullgatemystery5-art/onlineprint4u`).
- Original rule was "no changes to layout, text, pricing, colors, functionality"; user-approved edits allowed. Recent work: contact-detail updates, shipping policy content, file upload fix, and theme refreshes (cyan → WhatsApp green/teal → current PhonePe-inspired purple).
- Rates confirmed accurate: B&W 70 GSM A4 ₹1/single, ₹0.50/double; Color ₹5/single, ₹4/double. ₹149 min order for Patna doorstep delivery; nationwide via India Post Speed Post & Shiprocket.

## Brand personality & voice

- Trust-forward print service; hero trust stats: "50K+ Pages Printed", "12K+ Happy Customers", "24/7 Online Ordering", "500+ Pin Codes Covered".
- Support contact: +91 78089 81226 as tappable tel/WhatsApp links.

## Visual design & UX direction

- Theme is CSS-variable driven; retheme globally from one place. Watch for hardcoded colors outside the variable system (e.g., floating calculator previously had hardcoded colors — fixed each retheme).
- Current palette (PhonePe-inspired, user-specified):
  - Royal Purple #5F259F — main headings, active nav links, logo highlights, rate-card headers, primary brand borders.
  - CTA buttons: purple-to-violet gradient (135deg, #5F259F → #7C3AED), white text, hover #4C1D95 — Upload & Print Now, Calculate Price, Razorpay pay buttons.
  - Multi-color accents: cyan #06B6D4 (instant pricing/speed), magenta/pink #EC4899 (color printing/offer badges), amber #F59E0B ("Best Value"/bulk savings tags, floating-calculator estimate tag), emerald #10B981 (verified delivery, WhatsApp chat button, success states).
  - Backgrounds: light lavender-white #FAF8FF alternating with pure white; hero gradient #FAF8FF → #F3E8FF.
  - Cards: white with purple-tinted borders #E9D5FF, soft elevation shadows.
  - Text: deep indigo-charcoal #1E1B4B (headings/body), slate #475569 (secondary). Footer: deep royal purple-black #2E1065 with white text.
- Hero: brand name highlighted in purple; 4 stat cards each with distinct icon pill (purple, cyan, pink, amber). 4-step workflow with gradient numbered badges.
- Navbar: top-level items (Why Us, Services, Process, Delivery, Rate Card, Reviews, FAQ, Contact) with dropdowns; cart icon; gradient "Upload & Print Now" header CTA. Mobile: expandable sub-items that close on navigation.
- Footer: dark purple bg, white text; column links incl. Shipping Policy link in Company column.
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
- User has changed theme twice already; expect possible future rethemes — keep all colors routed through CSS variables.