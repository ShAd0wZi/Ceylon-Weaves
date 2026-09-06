import Image from "next/image";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

export default async function ShopPage(props: { searchParams: Promise<{ category?: string }> }) {
  const searchParams = await props.searchParams;
  const categoryFilter = searchParams?.category;

  // Fetch products from Supabase
  let query = supabase.from('products').select('*');
  
  if (categoryFilter) {
    query = query.eq('category', categoryFilter);
  }
  
  const { data: products, error } = await query;
  
  // Fetch all unique categories for the sidebar
  const { data: allProducts } = await supabase.from('products').select('category');
  const categories = Array.from(new Set((allProducts || []).map(p => p.category)));

  const filteredProducts = products || [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="flex flex-col md:flex-row gap-12">
        
        {/* Filters Sidebar */}
        <aside className="w-full md:w-64 flex-shrink-0">
          <h2 className="font-serif text-2xl font-semibold mb-6">Categories</h2>
          <ul className="space-y-3">
            <li>
              <Link 
                href="/shop" 
                className={`${!categoryFilter ? 'text-brand-orange font-medium' : 'text-foreground/70 hover:text-brand-orange'} transition-colors`}
              >
                All Products
              </Link>
            </li>
            {categories.map((cat) => (
              <li key={cat}>
                <Link 
                  href={`/shop?category=${encodeURIComponent(cat)}`}
                  className={`${categoryFilter === cat ? 'text-brand-orange font-medium' : 'text-foreground/70 hover:text-brand-orange'} transition-colors`}
                >
                  {cat}
                </Link>
              </li>
            ))}
          </ul>
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
          <div className="mb-8">
            <h1 className="font-serif text-3xl font-bold">
              {categoryFilter ? categoryFilter : "All Products"}
            </h1>
            <p className="text-foreground/60 mt-2">{filteredProducts.length} items</p>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="py-12 text-center text-foreground/60">
              No products found in this category.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map((product) => (
                <Link key={product.id} href={`/shop/${product.slug}`} className="group">
                  <div className="relative aspect-[3/4] rounded-2xl overflow-hidden mb-4 bg-brand-sand/20">
                    <Image 
                      src={product.images && product.images.length > 0 ? product.images[0] : "https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=2574&auto=format&fit=crop"}
                      alt={product.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <h3 className="font-medium text-lg group-hover:text-brand-orange transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-foreground/70 mt-1">£{Number(product.price).toFixed(2)}</p>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
