## 2024-05-15 - Form Accessibility\n**Learning:** This Next.js app has a few custom forms (Login, Signup) where labels were missing `htmlFor` attributes to associate with inputs, and some inputs lacked `id` attributes. Additionally, some inputs (Newsletter, SearchOverlay) relied purely on placeholders instead of visible labels or `aria-label`s.\n**Action:** Always verify that all `label` elements are explicitly tied to their inputs using `htmlFor` and `id`, and add `aria-label` to inputs that do not have visible text labels.
## 2024-05-16 - Focus Accessibility
**Learning:** This Next.js app's interactive header elements (links, icons) were lacking keyboard focus indicators, making navigation inaccessible for screen reader or keyboard users.
**Action:** Always verify that interactive elements like Links and buttons have visible focus states utilizing Tailwind utilities like `focus-visible:ring-2`.

## 2026-09-11 - Empty State Polish
**Learning:** The empty cart state lacked visual guidance and an explicit icon, relying only on a brief text string and a button. Adding an icon and better typography creates a much stronger and clearer fallback experience.
**Action:** When working on areas where users may encounter 'no data' or 'empty states' (like an empty cart, empty wishlists, or zero search results), use an appropriate icon and clear, conversational messaging to help orient the user.
