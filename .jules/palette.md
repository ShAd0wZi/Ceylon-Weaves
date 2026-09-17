## 2024-09-16 - Image Gallery Thumbnails Need Grouping and State
**Learning:** Interactive lists acting as selection groups (like image galleries) are missing structural roles (`role="group"`), state attributes (`aria-pressed`), and keyboard focus indicators (`focus-visible`).
**Action:** When reviewing interactive lists or thumbnail galleries, ensure they are grouped with a proper role and label, have clear selected states using `aria-pressed`, and are fully keyboard accessible with visual focus indicators.
## 2024-11-20 - Dynamic ARIA Labels for State-bearing Icons
**Learning:** Icon-only navigation links that contain status badges (like a shopping cart with an item count) often have static `aria-label`s (e.g., "Cart") which hide crucial state information from screen readers.
**Action:** When working with notification icons, cart icons, or any state-bearing icon buttons, ensure the `aria-label` dynamically updates to include the relevant state or count (e.g., "Cart, 3 items") and handle hydration mismatches properly by falling back to the static label until the client state has mounted.
