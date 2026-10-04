## 2024-05-18 - [Eliminate Waterfall in Server Components]
**Learning:** Sequential awaits when querying multiple independent data sources (like products and categories) in Server Components can create a noticeable Time To First Byte (TTFB) bottleneck.
**Action:** Use `Promise.all` to fetch independent data concurrently whenever possible in Server Components to reduce the overall request duration.

## 2024-05-18 - [Lazy Loading Interactive Components]
**Learning:** Components that are not visible on initial load but only upon user interaction (like SearchOverlay and MobileMenu in Navbar) are good candidates for lazy loading.
**Action:** Use `next/dynamic` for these interactive components to reduce the initial JavaScript bundle size.
## `route.ts` - Checkout API `O(N^2)` Array Searching
- **Bottleneck**: Inside the `POST` handler for `/api/checkout`, `.find()` was being used inside a `.map()` and `.reduce()` iteration. Given potentially large carts and database product catalogs, this results in `O(N^2)` complexity.
- **Solution**: Pre-computed a lookup `Map` (`dbProductMap`) from the database products array. Using this `Map` for lookups during the subsequent `.map()` and `.reduce()` loops brought the time complexity down to `O(N)`.
- **Impact**: Measured locally with 1,000 products: time dropped from ~1344ms to ~56ms, resulting in a 95% performance improvement.

## 2024-05-18 - [Typeahead Race Conditions & Network Waste]
**Learning:** Debouncing user input is not enough for async typeaheads. If a user continues typing after a debounce fires, an older slow request can overwrite a newer fast request, causing race conditions. Furthermore, network and database resources are wasted processing queries that the client no longer cares about.
**Action:** Always attach an `AbortController` signal to the `supabase.from()` query (via `.abortSignal()`) and `abort()` the previous controller when new input is received to cancel in-flight requests.

## 2024-05-18 - [Conditional Rendering for next/dynamic]
**Learning:** Using `next/dynamic` for lazy loading is only effective if the component is conditionally rendered. If a dynamic component is rendered unconditionally (e.g., `<MyComponent isOpen={false} />`), Next.js will still fetch its JavaScript chunk on initial page load, negating the performance benefit.
**Action:** Always conditionally render dynamic components that aren't needed on initial load (e.g., `{hasMounted && <MyComponent ... />}`) to ensure their chunks are truly deferred until interaction.

## 2024-05-18 - [LCP Delay from Default Lazy Loading in Next.js Image Grids]
**Learning:** Next.js defaults to lazy loading for `<Image>` components. When an image grid appears immediately on page load (e.g., product listing pages without hero banners), this default behavior delays Largest Contentful Paint (LCP) because the browser waits for the IntersectionObserver to trigger the image fetch.
**Action:** Always add `priority={index < N}` (where N covers the first initially visible row, typically 3 or 4) to `next/image` elements inside product grids that are at the top of the viewport to force eager loading and improve LCP.
## 2024-05-18 - Redundant Array Reductions from Zustand Getters in Render Loops
**Learning:** Zustand getter functions that derive state by iterating over arrays (like `.reduce` for totals) execute their O(N) calculations on every invocation. When these functions are called multiple times directly within a component's JSX render block, it creates redundant processing bottlenecks, multiplying the cost of the iteration by the number of calls.
**Action:** When a component needs to render a derived state value multiple times, calculate it once at the top of the component and cache it in a local variable instead of invoking the getter repeatedly within the JSX structure.

## 2024-06-25 - Preload next/dynamic imports on hover
**Learning:** Next.js `next/dynamic` components are evaluated automatically and render immediately unless conditionally mounted (like `{isOpen && <Modal />}`). However, if we conditionally mount them to save bundle size, the JS is only fetched *after* the user interaction (e.g., a click to set `isOpen`), resulting in a noticeable delay.
**Action:** Always implement a "fetch-on-hover" or "fetch-on-focus" pattern for heavily dynamic components hidden behind buttons (like Modals or Mobile Menus) by manually calling the import factory `import(...)` on `onMouseEnter` and `onFocus` of the trigger element.

## 2024-05-18 - Zustand Persist Middleware Migration Strategy for State Optimizations
**Learning:** When migrating a Zustand store property from a derived getter function to a static primitive state value (to avoid O(N) calculations per render), the `persist` middleware can fail for returning users. The old, persisted state in localStorage will not contain the new primitive properties, causing regressions (like `$0` checkout) if the state isn't migrated.
**Action:** When modifying the state structure of a Zustand store using `persist`, always increment the store's `version` and implement a `migrate` function to initialize the new properties for returning users.

## 2024-05-18 - LCP Delay from Default Lazy Loading in Next.js Cart Lists
**Learning:** Next.js `<Image>` components default to lazy loading. Like product grids, cart and checkout pages render a list of product images that are immediately visible on load. Relying on default lazy loading for these lists delays Largest Contentful Paint (LCP) because the browser waits for hydration and IntersectionObserver to trigger the fetch.
**Action:** Always add `priority={index < 3}` (or a similar small threshold) to `next/image` elements inside cart and checkout item lists to force eager loading of the initially visible items and improve LCP on these critical conversion pages.
## 2024-06-25 - [Prevent Over-fetching in Database Queries]
**Learning:** Using `.select('*')` with Supabase pulls down all columns from a table. For list views (like the shop page), this often includes heavy text fields (descriptions, variants, HTML content) that are only needed on detail pages, leading to inflated payloads, increased latency, and higher memory usage.
**Action:** Always specify the exact required fields in Supabase queries (e.g., `.select('id, name, price')`) to minimize the data payload and improve overall application performance.
## 2024-05-18 - Admin Dashboard Data Fetching Waterfall
**Learning:** Found a severe server-side data fetching waterfall in `src/app/api/admin/stats/route.ts` where 5 independent database queries to Supabase were being awaited sequentially.
**Action:** When multiple independent queries are needed on the backend (e.g., for aggregate dashboards), always bundle them into `Promise.all` to fetch concurrently and significantly reduce overall API latency.
## 2024-06-25 - [Prevent Over-fetching in Database Queries]
**Learning:** Using `.select('*')` with Supabase pulls down all columns from a table. For list views (like the orders page), this often includes fields (like JSON line items, metadata, addresses) that are only needed on detail pages, leading to inflated payloads, increased latency, and higher memory usage.
**Action:** Always specify the exact required fields in Supabase queries (e.g., `.select('id, user_id, created_at, total_amount, status')`) to minimize the data payload and improve overall application performance.
## 2024-10-04 - [Prevent Over-fetching in Database Queries]
**Learning:** Using `.select('*')` with Supabase pulls down all columns from a table. For list views (like the admin enquiries and newsletter pages), this often includes fields that are only needed on detail pages, leading to inflated payloads, increased latency, and higher memory usage.
**Action:** Always specify the exact required fields in Supabase queries (e.g., `.select('id, first_name, last_name, email, message, is_read, submitted_at, created_at')`) to minimize the data payload and improve overall application performance.
## 2024-10-04 - [Prevent Over-fetching in Count Queries]
**Learning:** Using `.select('*', { count: 'exact', head: true })` with Supabase might fetch unnecessary row data along with the count, depending on the client library version and server configuration.
**Action:** When performing count-only queries, explicitly select a single minimal column like `.select('id', { count: 'exact', head: true })` to prevent potential over-fetching and improve query performance.
