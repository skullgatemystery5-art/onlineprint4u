# Project memory

## Product intent & audience

- OnlinePrint4U — online printing services site imported verbatim from GitHub (`skullgatemystery5-art/onlineprint4u`).
- Preservation rule: no changes to layout, text, pricing, colors, or functionality; only user-approved edits. Contact-detail updates and the delivery/shipping content were explicitly approved.

## Brand personality & voice

- Established brand with authoritative existing copy; all content treated as immutable except where the user requests changes.
- Support contact in copy uses +91 78089 81226 format as a tappable tel link.

## Visual design & UX direction

- Existing non-Tailwind styling preserved as-is.
- Navbar pattern: top-level items (Services, Process, Rate Card, Reviews, FAQ, Contact) with dropdowns; "Delivery" (truck icon) sits between Rate Card and Reviews; hover/click dropdown on desktop, expandable sub-item on mobile that closes on navigation.
- Footer organizes links in columns (e.g. Company column); Shipping Policy link lives there.
- Policy pages pattern: page header (title + subtitle) above a clean white content card with numbered sections; delivery zones shown as a 2-column table (destination zone | estimated time).

## Decisions, constraints & rationale

- Stack: Vite + React with Firebase (auth, storage, payments, cloud functions for order notifications); functions need `npm install` for types before build. Firebase config lives in a `.env` intentionally not copied to the local repo.
- Contact details fully updated and verified codebase-wide: address "Near Goal Institute, Gola Road, Patna, Bihar - 801503" (note casing "Goal"); phone 7808981226 / +91 78089 81226 across tel links, WhatsApp, dashboard, receipts, and cloud-function notifications. Old numbers removed.
- Local same-day delivery pincode list (800011–800015 etc., excludes 801503) deliberately untouched per no-changes rule.
- File upload fix (done): customer files upload to Storage `orders/` at order placement in both cart/checkout paths; download URL saved under every field name the admin panel checks; submission blocked until all uploads succeed; 30s→5min safety timeout for large uploads (up to 200MB).
- Admin Printing Requirements column was already correct; root cause was the upload side.
- New route `/shipping-policy`: user-supplied title, subtitle, and three sections (delivery timelines table, transparent checkout-calculated charges, missing/delivered-parcel procedure with 24-hour support window). Nav "Delivery" dropdown + footer Company-column link added; nothing else changed.
- Broad codebase grep can hang (large generated folders) — narrow searches to source folders.

## Open questions & assumptions

- Firebase env vars missing locally — auth/uploads/payments untestable in preview; user may supply config.
- Whether pincode 801503 should be a local delivery area remains unresolved; the new policy page calls Gola Road "Patna Local," which may warrant confirmation against the pincode list.