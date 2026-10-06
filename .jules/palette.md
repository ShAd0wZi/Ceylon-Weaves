## 2024-09-16 - Image Gallery Thumbnails Need Grouping and State
**Learning:** Interactive lists acting as selection groups (like image galleries) are missing structural roles (`role="group"`), state attributes (`aria-pressed`), and keyboard focus indicators (`focus-visible`).
**Action:** When reviewing interactive lists or thumbnail galleries, ensure they are grouped with a proper role and label, have clear selected states using `aria-pressed`, and are fully keyboard accessible with visual focus indicators.
## 2024-11-20 - Dynamic ARIA Labels for State-bearing Icons
**Learning:** Icon-only navigation links that contain status badges (like a shopping cart with an item count) often have static `aria-label`s (e.g., "Cart") which hide crucial state information from screen readers.
**Action:** When working with notification icons, cart icons, or any state-bearing icon buttons, ensure the `aria-label` dynamically updates to include the relevant state or count (e.g., "Cart, 3 items") and handle hydration mismatches properly by falling back to the static label until the client state has mounted.

## 2024-05-24 - [Improve Form Feedback Accessibility]
**Learning:** Error and success messages appearing dynamically below or above forms (e.g., login, signup, contact, newsletter) are visually apparent but often missed by screen readers if they lack proper ARIA roles.
**Action:** Always add `role="alert"` (for errors) or `role="status"` (for success messages) along with `aria-live="polite"` to dynamically rendered feedback banners to ensure they are immediately announced by screen readers without disrupting the user's flow.
## 2024-10-24 - Accessible Breadcrumb Patterns
**Learning:** Breadcrumbs must use `<nav aria-label="Breadcrumb">` along with an ordered list `<ol>` containing `<li>` elements to be correctly interpreted as a navigational trail by screen readers. Pure `flex` containers with `<span>` separators don't convey the structure properly. Also, `aria-hidden="true"` should be placed on separator icons to reduce screen reader noise, and `flex-wrap` is vital for preventing the path from overflowing on mobile when dealing with long product names.
**Action:** Always wrap breadcrumb links in an `<ol>` inside a `<nav aria-label="Breadcrumb">` container. Mark the final item with `aria-current="page"`.
## 2024-05-18 - Icon-only buttons lacking ARIA labels
**Learning:** In internal admin interfaces, utility actions like Edit and Delete are often implemented as icon-only buttons (`lucide-react` icons) without text or `aria-label`s, rendering them inaccessible to screen readers. They also sometimes lack visible focus styles for keyboard users.
**Action:** When working on lists, data grids, or admin panels, proactively verify that all icon-only action buttons have descriptive `aria-label`s (e.g., `aria-label="Edit [item name]"`), apply `aria-hidden="true"` to the internal icons to prevent redundant or confusing screen reader announcements, and ensure adequate keyboard navigation styling using `focus-visible`.
## 2024-11-25 - Keyboard Shortcut Hints
**Learning:** Adding keyboard shortcuts (like `Cmd+K` for search) improves power-user experience, but without visual hints, users won't discover them. Furthermore, adding `<kbd>` hints directly into existing icon buttons requires careful styling so it doesn't break alignment or look out of place on mobile devices.
**Action:** Use the `<kbd>` tag styled with `text-[10px] font-medium font-sans border border-current rounded px-1.5 py-0.5 opacity-60` to display shortcut hints next to icons, and wrap the parent in `flex items-center gap-1.5`. Always hide these on mobile using `hidden sm:inline-flex`.
## 2026-10-06 - Consistent Keyboard Navigation Focus Styles
**Learning:** Secondary buttons and interactive elements without explicit focus styles (like the Sign Out button) become invisible to keyboard users navigating via Tab, causing confusion about their location on the page.
**Action:** Always verify that every interactive element (buttons, links, form fields) has clear visible focus styles. Ensure standard utility classes like `focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:outline-none rounded-sm` are consistently applied across all focusable elements, not just main navigation.
