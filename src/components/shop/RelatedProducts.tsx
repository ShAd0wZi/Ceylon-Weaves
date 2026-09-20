import Image from 'next/image';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';

interface RelatedProductsProps {
  currentProductId: string;
  category: string;
}

export default async function RelatedProducts({ currentProductId, category }: RelatedProductsProps) {
  const { data, error } = await supabase
    .from('products')
    .select('id,slug,name,price,images')
    .eq('category', category)
    .neq('id', currentProductId)
    .limit(4);

  if (error || !data || data.length === 0) {
    return null;
  }

  return (
    <section>
      <h2 className="font-serif text-2xl font-semibold mb-8">You May Also Like</h2>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {data.map((product) => (
          <Link key={product.id} href={`/shop/${product.slug}`} className="group">
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden mb-3 bg-brand-sand/20">
              <Image
                src={
                  product.images && product.images.length > 0
                    ? product.images[0]
                    : 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=2574&auto=format&fit=crop'
                }
                alt={product.name}
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <h3 className="font-medium text-sm group-hover:text-brand-orange transition-colors">{product.name}</h3>
            <p className="text-foreground/70 text-sm mt-1">£{Number(product.price).toFixed(2)}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
