## 2025-05-14 - [Mobile Navigation UX & Hero Layout Fixes]
**Learning:** Using `usePathname()` from `next/navigation` provides a stable, SSR-safe way to derive active routes and prevents hydration mismatches. Adding icons and `aria-current="page"` to navigation significantly improves scannability and accessibility. On mobile, hiding non-essential decorative elements in the hero section prevents visual clutter and content overlap.
**Action:** Prioritize `usePathname()` for route-dependent UI states and ensure mobile-first layout design for decorative elements.
