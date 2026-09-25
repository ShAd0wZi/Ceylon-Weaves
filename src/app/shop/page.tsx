import Image from "next/image";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shop | Ceylon Weaves",
  description: "Browse our collection of authentic Sri Lankan handloom sarees, kurthas, sarongs, and more.",
};

export default async function ShopPage(props: {
  searchParams: Promise<{ category?: string; sort?: string }>;
}) {
  const searchParams = await props.searchParams;
  const categoryFilter = searchParams?.category;
  const sortParam = searchParams?.sort;

  // ⚡ Bolt: Performance Optimization
  // Explicitly selecting fields to prevent over-fetching and reduce unnecessary network overhead
  let query = supabase.from("products").select("id, slug, name, price, images, category, created_at");
  if (categoryFilter) {
    query = query.eq("category", categoryFilter);
  }

  // Apply sort
  if (sortParam === "price-asc") {
    query = query.order("price", { ascending: true });
  } else if (sortParam === "price-desc") {
    query = query.order("price", { ascending: false });
  } else {
    // Default: newest
    query = query.order("created_at", { ascending: false });
  }

  // ⚡ Bolt: Performance Optimization
  // By using Promise.all to fetch both the filtered products and the categories list
  // concurrently, we eliminate a server-side data fetching waterfall.
  // Impact: Reduces overall TTFB for the shop page by the latency of a full database round-trip.
  const [productsResult, allProductsResult] = await Promise.all([
    query,
    supabase.from("products").select("category")
  ]);

  const { data: products, error } = productsResult;
  const { data: allProducts } = allProductsResult;
  const categories = Array.from(
    new Set((allProducts || []).map((p) => p.category))
  );

  const filteredProducts = products || [];

  const SORT_OPTIONS = [
    { label: "Newest", value: "newest" },
    { label: "Price: Low to High", value: "price-asc" },
    { label: "Price: High to Low", value: "price-desc" },
  ];

  const buildHref = (overrides: { category?: string | null; sort?: string | null }) => {
    const params = new URLSearchParams();
    const cat = "category" in overrides ? overrides.category : categoryFilter;
    const srt = "sort" in overrides ? overrides.sort : sortParam;
    if (cat) params.set("category", cat);
    if (srt && srt !== "newest") params.set("sort", srt);
    const qs = params.toString();
    return `/shop${qs ? `?${qs}` : ""}`;
  };

  const renderFilters = () => (
    <>
      <h3 className="font-serif text-2xl font-semibold mb-6 hidden md:block">Categories</h3>
      <ul className="space-y-3 mb-10">
        <li>
          <Link
            href={buildHref({ category: null })}
            className={`${
              !categoryFilter
                ? "text-brand-orange font-medium"
                : "text-foreground/70 hover:text-brand-orange"
            } transition-colors focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:outline-none rounded-sm px-1 -mx-1`}
          >
            All Products
          </Link>
        </li>
        {categories.map((cat) => (
          <li key={cat}>
            <Link
              href={buildHref({ category: cat })}
              className={`${
                categoryFilter === cat
                  ? "text-brand-orange font-medium"
                  : "text-foreground/70 hover:text-brand-orange"
              } transition-colors focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:outline-none rounded-sm px-1 -mx-1`}
            >
              {cat}
            </Link>
          </li>
        ))}
      </ul>

      <h3 className="font-serif text-xl font-semibold mb-4 hidden md:block">Sort By</h3>
      <ul className="space-y-3">
        {SORT_OPTIONS.map((opt) => {
          const isActive =
            opt.value === "newest"
              ? !sortParam || sortParam === "newest"
              : sortParam === opt.value;
          return (
            <li key={opt.value}>
              <Link
                href={buildHref({ sort: opt.value })}
                className={`${
                  isActive
                    ? "text-brand-orange font-medium"
                    : "text-foreground/70 hover:text-brand-orange"
                } transition-colors focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:outline-none rounded-sm px-1 -mx-1`}
              >
                {opt.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="flex flex-col md:flex-row gap-12">
        {/* Sidebar */}
        <aside className="w-full md:w-64 flex-shrink-0">
          <details className="group md:hidden mb-8 bg-brand-sand/10 rounded-xl">
            <summary className="font-serif text-xl font-semibold p-4 cursor-pointer list-none flex justify-between items-center focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:outline-none rounded-xl">
              Filters & Categories
              <span className="transition-transform group-open:rotate-180">▼</span>
            </summary>
            <div className="p-4 pt-2 border-t border-brand-sand/20">
              <h3 className="font-serif text-lg font-semibold mb-4">Categories</h3>
              {renderFilters().props.children[1]}
              <h3 className="font-serif text-lg font-semibold mb-4 mt-8">Sort By</h3>
              {renderFilters().props.children[3]}
            </div>
          </details>

          <div className="hidden md:block">
            {renderFilters()}
          </div>
        </aside>

        {/* Product grid */}
        <div className="flex-1">
          {/* Header row */}
          <div className="flex items-center justify-between mb-8 flex-wrap gap-3">
            <div>
              <h1 className="font-serif text-3xl font-bold">
                {categoryFilter ? categoryFilter : "All Products"}
              </h1>
              <p className="text-foreground/60 mt-2">
                {filteredProducts.length} item{filteredProducts.length !== 1 ? "s" : ""}
              </p>
            </div>
            {categoryFilter && (
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-orange/10 text-brand-orange text-sm font-medium">
                {categoryFilter}
                <Link
                  href={buildHref({ category: null })}
                  className="hover:text-brand-orange/70 leading-none"
                  aria-label="Clear category filter"
                >
                  ×
                </Link>
              </span>
            )}
          </div>

          {/* Error state */}
          {error && (
            <div className="py-4 px-6 mb-8 rounded-xl bg-brand-terracotta/10 text-brand-terracotta font-medium">
              Failed to load products. Please try again.
            </div>
          )}

          {/* Empty state */}
          {filteredProducts.length === 0 && !error ? (
            <div className="py-12 text-center text-foreground/60">
              No products found in this category.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map((product, index) => (
                <Link
                  key={product.id}
                  href={`/shop/${product.slug}`}
                  className="group"
                >
                  <div className="relative aspect-[3/4] rounded-2xl overflow-hidden mb-4 bg-brand-sand/20">
                    {/* ⚡ Bolt: Performance Optimization
                        Eagerly load the first row of images to significantly improve Largest Contentful Paint (LCP)
                        since the Shop page has no hero image and these grid images are initially visible. */}
                    <Image
                      src={
                        product.images && product.images.length > 0
                          ? product.images[0]
                          : "https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=2574&auto=format&fit=crop"
                      }
                      alt={product.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      priority={index < 4}
                    />
                  </div>
                  <h3 className="font-medium text-lg group-hover:text-brand-orange transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-foreground/70 mt-1">
                    £{Number(product.price).toFixed(2)}
                  </p>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
