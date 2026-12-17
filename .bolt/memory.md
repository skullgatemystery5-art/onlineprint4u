# Project memory

## Product intent & audience

- OnlinePrint4U (onlineprint4u.in) — online printing services site originally imported from GitHub (`skullgatemystery5-art/onlineprint4u`).
- Original rule was "no changes to layout, text, pricing, colors, functionality"; user-approved edits allowed. Recent work: contact-detail updates, shipping policy content, file upload fix, multiple theme refreshes (cyan → WhatsApp green/teal → PhonePe purple → Facebook classic blue → current dark "print shop" theme), removal of "Ram Babu Market" from the address.
- Rates confirmed accurate: B&W 70 GSM A4 ₹1/single, ₹0.50/double; Color ₹5/single, ₹4/double. ₹149 min order for Patna doorstep delivery; nationwide via India Post Speed Post & Shiprocket.

## Brand personality & voice

- Trust-forward print service; hero trust stats: "50K+ Pages Printed", "12K+ Happy Customers", "24/7 Online Ordering", "500+ Pin Codes Covered".
- Support contact: +91 78089 81226 as tappable tel/WhatsApp links.
- Address now reads "Near GOAL Institute, Gola Road, Patna, Bihar - 801503" — user removed the "Ram Babu Market" prefix site-wide (footer was the only occurrence).

## Visual design & UX direction

- Theme is CSS-variable driven; retheme globally from one place. Watch for hardcoded colors outside the variable system (floating calculator previously hardcoded — fixed each retheme, and dark-compatible now).
- Current palette (dark "print shop" / ink-like dark charcoal-blue theme, user-requested):
  - Page background: deep dark charcoal-blue; cards, upload boxes, rate tables are dark panels with light subtle borders.
  - Text: off-white headings, soft gray secondary text — user cares about crisp contrast on dark.
  - Accent: brand blue #1877F2 kept for buttons, links, highlights, logo "4U" — pops on dark; hover #166FE5.
- Floating calculator: dark-compatible header bar, button, cost breakdown panel.
- WhatsApp chat button intentionally kept WhatsApp-green (universally recognized) rather than theme accent — flag raised to user, response pending.
- Navbar: top-level items (Why Us, Services, Process, Delivery, Rate Card, Reviews, FAQ, Contact) with dropdowns; cart icon; header CTA. Mobile: expandable sub-items closing on navigation.
- Footer and auth-shell use dark panel (bg-secondary) — blend seamlessly with dark theme.
- Policy pages pattern: header (title + subtitle) above card with numbered sections; delivery zones as 2-column table.
- Full mobile responsiveness; smooth hover transitions.
- Note: admin panel also renders dark via the same variable system; user hasn't confirmed preference.

## Decisions, constraints & rationale

- Stack: Vite + React, Firebase (auth, storage, payments, cloud functions for order notifications); functions need `npm install` before build. Firebase config in a `.env` intentionally not copied locally.
- Theme refreshes and contact/address edits done without touching pricing data, Firebase, Razorpay, admin routes, upload logic, or nav functionality. Terms and Privacy Policy pages don't exist yet — no dead footer links added.
- Phone 7808981226 / +91 78089 81226 across tel links, WhatsApp, dashboard, receipts, cloud-function notifications; old numbers removed.
- Local same-day pincode list (800011–800015 etc., excludes 801503) deliberately untouched.
- File upload fix (done): files upload to Storage `orders/` at order placement in both cart/checkout paths; download URL saved under every field name the admin panel checks; submission blocked until uploads succeed; 5-min timeout for large uploads (up to 200MB).
- Broad codebase grep can hang (large generated folders) — narrow searches to source folders.
- User gives edits in Hinglish ("isko hata do" style) — respond in Hinglish/Hindi.

## Open questions & assumptions

- Firebase env vars missing locally — auth/uploads/payments untestable in preview.
- Whether pincode 801503 (Gola Road) should be a local delivery area; policy page calls it "Patna Local" while the pincode list excludes it — unresolved.
- Whether the WhatsApp chat button should match theme accent or stay green — pending user response.
- Whether admin panel should stay dark or revert to light — pending user response.
- Dark theme contrast on individual sections unverified by user — expect follow-up tweaks.
- User has changed theme four times; expect future rethemes — keep all colors routed through CSS variables.