# Project memory

## Product intent & audience

- OnlinePrint4U — online printing services site imported verbatim from GitHub (`skullgatemystery5-art/onlineprint4u`).
- Explicit preservation requirement: no changes to layout, text, pricing, colors, address, phone, or functionality.

## Brand personality & voice

- Established brand with existing copy and pricing; treat all existing content as authoritative and immutable.

## Visual design & UX direction

- Uses its own existing styling (not Tailwind-based like the default template); preserve as-is.
- Admin panel pattern: green "Download" button next to each file name in the Printing Requirements column; grey "(No file URL saved)" badge for legacy orders lacking URLs.

## Decisions, constraints & rationale

- Stack is Vite + React with Firebase for auth, file uploads, and payments; full site builds successfully.
- Firebase config lives in a `.env` in the repo that was intentionally not copied over.
- Contact details updated site-wide (footer, contact section, tel/WhatsApp links, receipts, admin panel): address "Near GOAL Institute, Gola Road, Patna, Bihar - 801503"; phone 7808981226 / +91 78089 81226.
- Local same-day delivery pincode list (800011–800015 etc., excludes 801503) deliberately untouched per no-changes rule.
- File upload fix (completed): customer files (PDF/JPG/PNG/DOCX) upload to Firebase Storage `orders/` folder at order placement in both order-placement paths (cart/checkout); the download URL is saved under every field name the admin panel checks (`fileUrl`, `url`, `downloadUrl`, `filePath`, etc.) on each item. Order submission is blocked until every upload succeeds with a valid URL; missing files (e.g. after page reload) surface a clear per-file error instead of silently saving without links.
- Order-placement safety timeout extended 30s → 5 minutes to avoid false "taking too long" errors during large uploads (files can be up to 200MB).
- Admin panel Printing Requirements column was verified already correct (green Download link, all URL field names checked, grey badge fallback); no changes needed there — the root cause was the upload side.

## Open questions & assumptions

- Firebase env vars missing locally — auth/uploads/payments can't be fully tested in preview; user may supply config.
- Whether pincode 801503 should be treated as a local delivery area is unresolved (user flagged, awaiting direction).