## 2024-05-18 - [Eliminate Waterfall in Server Components]
**Learning:** Sequential awaits when querying multiple independent data sources (like products and categories) in Server Components can create a noticeable Time To First Byte (TTFB) bottleneck.
**Action:** Use `Promise.all` to fetch independent data concurrently whenever possible in Server Components to reduce the overall request duration.
