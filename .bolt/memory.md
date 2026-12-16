# Project memory

## Product intent & audience

- OnlinePrint4U (onlineprint4u.in) — online printing services site originally imported from GitHub (`skullgatemystery5-art/onlineprint4u`).
- Original rule was "no changes to layout, text, pricing, colors, functionality"; user-approved edits allowed. Recent work: contact-detail updates, shipping policy content, file upload fix, and multiple theme refreshes (cyan → WhatsApp green/teal → PhonePe purple → current Facebook classic blue).
- Rates confirmed accurate: B&W 70 GSM A4 ₹1/single, ₹0.50/double; Color ₹5/single, ₹4/double. ₹149 min order for Patna doorstep delivery; nationwide via India Post Speed Post & Shiprocket.

## Brand personality & voice

- Trust-forward print service; hero trust stats: "50K+ Pages Printed", "12K+ Happy Customers", "24/7 Online Ordering", "500+ Pin Codes Covered".
- Support contact: +91 78089 81226 as tappable tel/WhatsApp links.

## Visual design & UX direction

- Theme is CSS-variable driven; retheme globally from one place. Watch for hardcoded colors outside the variable system (floating calculator previously hardcoded — now fixed through each retheme).
- Current palette (Facebook classic UI, user-specified):
  - Page/canvas background: #F0F2F5 light cool gray; cards and header bar pure white with subtle gray borders (#CED0D4 / #E4E6EB) and soft feed-style shadows (0 1px 2px rgba(0,0,0,0.1)).
  - Brand/CTA: Facebook blue #1877F2, hover #166FE5, white text — logo/brand accent ("4U" highlight), primary buttons (Upload & Print Now, Calculate Price, Razorpay pay), active nav tabs, step badges, hero stat numbers.
  - Secondary buttons/pill tags: #E4E6EB with hover #D8DADF and dark text (#050505) — Facebook chip style.
- Hero stat cards are clean white cards with blue numbers on gray canvas (multi-color icon pills removed in this theme).
- Floating calculator: Facebook blue header bar, button, cost breakdown panel; light-blue estimate tag.
- WhatsApp chat button intentionally kept WhatsApp-green (universally recognized) rather than blue — flag raised to user, response pending.
- Navbar: top-level items (Why Us, Services, Process, Delivery, Rate Card, Reviews, FAQ, Contact) with dropdowns; cart icon; gradient→solid blue "Upload & Print Now" header CTA. Mobile: expandable sub-items closing on navigation.
- Footer: dark bg with white text; column links incl. Shipping Policy in Company column.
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
- Whether the WhatsApp chat button should also become Facebook blue or stay green — pending user response.
- User has changed theme three times; expect future rethemes — keep all colors routed through CSS variables.