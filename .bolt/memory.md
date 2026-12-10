# Project memory

## Product intent & audience

- OnlinePrint4U — online printing services site imported verbatim from GitHub (`skullgatemystery5-art/onlineprint4u`).
- Explicit preservation requirement: no changes to layout, text, pricing, colors, or functionality.

## Brand personality & voice

- Established brand with existing copy and pricing; treat all existing content as authoritative and immutable.

## Visual design & UX direction

- Uses its own existing styling (not Tailwind-based like the default template); preserve as-is.

## Decisions, constraints & rationale

- Stack is Vite + React with Firebase for auth, file uploads, and payments; full site builds successfully.
- Firebase config lives in a `.env` in the repo that was intentionally not copied over.
- Contact details updated site-wide (footer, contact section, tel/WhatsApp links, receipts, admin panel): new address "Near GOAL Institute, Gola Road, Patna, Bihar - 801503"; new phone 7808981226 / +91 78089 81226. Only 7858093865 existed in code; 7808593865 was not present.
- Local same-day delivery check left unchanged: its Patna pincode list (800011–800015 etc.) excludes new area pincode 801503 — deliberately untouched per no-functionality-changes rule.

## Open questions & assumptions

- Firebase env vars missing locally — auth/uploads/payments may not work in preview; user may supply config.
- Whether pincode 801503 should be treated as a local delivery area is unresolved (user flagged, awaiting direction).