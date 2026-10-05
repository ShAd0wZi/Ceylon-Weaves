import { supabase } from "@/lib/supabase";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Suspense } from "react";
import { Metadata } from "next";
import { ImageGallery } from "@/components/shop/ImageGallery";
import { AddToCartButtonWithVariant } from "@/components/shop/AddToCartButtonWithVariant";
import RelatedProducts from "@/components/shop/RelatedProducts";
import { ProductSkeleton } from "@/components/shop/ProductSkeleton";

function RelatedProductsFallback() {
  return (
    <section>
      <h2 className="font-serif text-2xl font-semibold mb-8">You May Also Like</h2>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {Array.from({ length: 4 }).map((_, i) => (
          <ProductSkeleton key={i} />
        ))}
      </div>
    </section>
  );
}

export const revalidate = 3600; // revalidate at most every hour

export async function generateStaticParams() {
  const { data: products } = await supabase.from('products').select('slug');
  return products?.map((product) => ({
    slug: product.slug,
  })) || [];
}

export async function generateMetadata(
  props: { params: Promise<{ slug: string }> }
): Promise<Metadata> {
  const params = await props.params;
  const { data: product } = await supabase
    .from("products")
    .select("name, description, images")
    .eq("slug", params.slug)
    .single();

  if (!product) return {};

  return {
    title: `${product.name} | Ceylon Weaves`,
    description: product.description?.substring(0, 160),
    openGraph: {
      images: product.images && product.images.length > 0 ? [product.images[0]] : [],
    },
  };
}

export default async function ProductPage(props: {
  params: Promise<{ slug: string }>;
}) {
  const params = await props.params;

  // ⚡ Bolt: Performance Optimization
  // Replaced `.select("*")` with explicit fields to prevent over-fetching unused database columns.
  // Impact: Reduces payload size and latency for product pages.
  const { data, error } = await supabase
    .from("products")
    .select("id, slug, name, price, images, category, variants, description, material, care_instructions, origin")
    .eq("slug", params.slug)
    .single();

  if (error || !data) {
    notFound();
  }

  const productForCart = {
    id: data.id,
    slug: data.slug,
    name: data.name,
    price: Number(data.price),
    category: data.category,
    image:
      data.images && data.images.length > 0
        ? data.images[0]
        : "https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=2574&auto=format&fit=crop",
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="mb-8">
        <ol className="flex flex-wrap text-sm text-foreground/60 items-center gap-2">
          <li className="flex items-center gap-2">
            <Link href="/" className="hover:text-brand-orange transition-colors focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:outline-none rounded-sm">
              Home
            </Link>
            <ChevronRight aria-hidden="true" className="w-4 h-4" />
          </li>
          <li className="flex items-center gap-2">
            <Link href="/shop" className="hover:text-brand-orange transition-colors focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:outline-none rounded-sm">
              Shop
            </Link>
            <ChevronRight aria-hidden="true" className="w-4 h-4" />
          </li>
          <li className="flex items-center gap-2">
            <Link
              href={`/shop?category=${encodeURIComponent(data.category)}`}
              className="hover:text-brand-orange transition-colors focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:outline-none rounded-sm"
            >
              {data.category}
            </Link>
            <ChevronRight aria-hidden="true" className="w-4 h-4" />
          </li>
          <li>
            <span aria-current="page" className="text-foreground font-medium">
              {data.name}
            </span>
          </li>
        </ol>
      </nav>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
        {/* Product Image Gallery */}
        <ImageGallery
          images={data.images && data.images.length > 0 ? data.images : [productForCart.image]}
          productName={data.name}
        />

        {/* Product Info */}
        <div className="space-y-8 py-4">
          <h1 className="font-serif text-3xl md:text-4xl font-bold">
            {data.name}
          </h1>

          <AddToCartButtonWithVariant 
            product={productForCart} 
            variants={data.variants || []} 
            description={data.description} 
          />
          <dl className="space-y-4 pt-8 text-sm text-foreground/70">
            <div className="flex justify-between border-b border-brand-sand/50 pb-2">
              <dt className="font-medium">Material</dt>
              <dd className="text-right">{data.material || "100% Handloom Cotton"}</dd>
            </div>
            <div className="flex justify-between border-b border-brand-sand/50 pb-2">
              <dt className="font-medium">Care</dt>
              <dd className="text-right">{data.care_instructions || "Hand wash cold, dry in shade"}</dd>
            </div>
            <div className="flex justify-between border-b border-brand-sand/50 pb-2">
              <dt className="font-medium">Origin</dt>
              <dd className="text-right">{data.origin || "Woven in Sri Lanka"}</dd>
            </div>
            <div className="flex justify-between border-b border-brand-sand/50 pb-2">
              <dt className="font-medium">Delivery</dt>
              <dd className="text-right max-w-[60%]">Made to order, please allow around 2 weeks for delivery</dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Related Products */}
      <div className="mt-24">
        {/* ⚡ Bolt: Performance Optimization
            Wrap RelatedProducts in Suspense to allow Next.js to stream the main product
            content immediately, improving TTFB and LCP, without waiting for related products to fetch.
        */}
        <Suspense fallback={<RelatedProductsFallback />}>
          <RelatedProducts
            currentProductId={data.id}
            category={data.category}
          />
        </Suspense>
      </div>
    </div>
  );
}