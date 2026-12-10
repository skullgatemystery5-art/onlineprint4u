# Project memory

## Product intent & audience

- OnlinePrint4U — online printing services site imported verbatim from GitHub (`skullgatemystery5-art/onlineprint4u`).
- Explicit preservation requirement: no changes to layout, text, pricing, colors, or functionality; contact-detail updates are the only permitted edits.

## Brand personality & voice

- Established brand with existing copy and pricing; treat all existing content as authoritative and immutable except contact details.

## Visual design & UX direction

- Uses its own existing styling (not Tailwind-based like the default template); preserve as-is.
- Admin panel pattern: green "Download" button next to each file name in the Printing Requirements column; grey "(No file URL saved)" badge for legacy orders lacking URLs.

## Decisions, constraints & rationale

- Stack is Vite + React with Firebase for auth, file uploads, payments, and cloud functions for order notifications; both site and functions builds pass (functions need `npm install` for types first).
- Firebase config lives in a `.env` in the repo that was intentionally not copied over.
- Contact details now fully updated and verified across the entire codebase: address "Near Goal Institute, Gola Road, Patna, Bihar - 801503" (footer, Contact section, central site settings feeding receipts — note casing "Goal", not "GOAL"); phone 7808981226 / +91 78089 81226 (tel links, WhatsApp buttons, dashboard, receipt email template, owner WhatsApp notification default in cloud function). Old numbers (7858093865 / 7808593865) fully removed.
- Old address no longer present anywhere; contact-detail replacement task is complete.
- Local same-day delivery pincode list (800011–800015 etc., excludes 801503) deliberately untouched per no-changes rule.
- File upload fix (completed): customer files (PDF/JPG/PNG/DOCX) upload to Firebase Storage `orders/` folder at order placement in both order-placement paths (cart/checkout); download URL saved under every field name the admin panel checks (`fileUrl`, `url`, `downloadUrl`, `filePath`, etc.). Order submission blocked until every upload succeeds with a valid URL; missing files surface a per-file error instead of silently saving.
- Order-placement safety timeout extended 30s → 5 minutes to avoid false "taking too long" errors during large uploads (files can be up to 200MB).
- Admin panel Printing Requirements column verified already correct; root cause of missing links was the upload side.
- Broad codebase grep hung once (likely scanning large generated folders) — prefer narrowing searches to source folders.

## Open questions & assumptions

- Firebase env vars missing locally — auth/uploads/payments can't be fully tested in preview; user may supply config.
- Whether pincode 801503 should be treated as a local delivery area is unresolved (user flagged, awaiting direction).