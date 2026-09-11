## 2024-05-18 - [Eliminate Waterfall in Server Components]
**Learning:** Sequential awaits when querying multiple independent data sources (like products and categories) in Server Components can create a noticeable Time To First Byte (TTFB) bottleneck.
**Action:** Use `Promise.all` to fetch independent data concurrently whenever possible in Server Components to reduce the overall request duration.

## 2024-05-18 - [Lazy Loading Interactive Components]
**Learning:** Components that are not visible on initial load but only upon user interaction (like SearchOverlay and MobileMenu in Navbar) are good candidates for lazy loading.
**Action:** Use `next/dynamic` for these interactive components to reduce the initial JavaScript bundle size.

## Performance Optimizations
- **Checkout Route Lookup Optimization (`src/app/api/checkout/route.ts`)**: Replaced `Array.prototype.find()` inside `Array.prototype.map()` and `Array.prototype.reduce()` with a `Map` for O(1) dictionary lookups. This mitigated an O(N^2) time complexity bottleneck, reducing iteration time substantially (measured ~1800ms vs ~14ms for 10000 items in benchmark).
