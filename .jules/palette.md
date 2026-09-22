## 2024-09-16 - Image Gallery Thumbnails Need Grouping and State
**Learning:** Interactive lists acting as selection groups (like image galleries) are missing structural roles (`role="group"`), state attributes (`aria-pressed`), and keyboard focus indicators (`focus-visible`).
**Action:** When reviewing interactive lists or thumbnail galleries, ensure they are grouped with a proper role and label, have clear selected states using `aria-pressed`, and are fully keyboard accessible with visual focus indicators.
## 2024-11-20 - Dynamic ARIA Labels for State-bearing Icons
**Learning:** Icon-only navigation links that contain status badges (like a shopping cart with an item count) often have static `aria-label`s (e.g., "Cart") which hide crucial state information from screen readers.
**Action:** When working with notification icons, cart icons, or any state-bearing icon buttons, ensure the `aria-label` dynamically updates to include the relevant state or count (e.g., "Cart, 3 items") and handle hydration mismatches properly by falling back to the static label until the client state has mounted.

## 2024-05-24 - [Improve Form Feedback Accessibility]
**Learning:** Error and success messages appearing dynamically below or above forms (e.g., login, signup, contact, newsletter) are visually apparent but often missed by screen readers if they lack proper ARIA roles.
**Action:** Always add `role="alert"` (for errors) or `role="status"` (for success messages) along with `aria-live="polite"` to dynamically rendered feedback banners to ensure they are immediately announced by screen readers without disrupting the user's flow.

## 2024-05-18 - [Add skip-to-content link]
**Learning:** Adding a "skip-to-content" link at the very top of the DOM structure (like in `PublicLayoutWrapper`) is a critical accessibility standard for keyboard-only and screen-reader users, allowing them to bypass repetitive navigation blocks.
**Action:** Always include a `sr-only focus:not-sr-only` skip link anchoring to `#main-content` at the root layout of applications to ensure navigation isn't tedious.
