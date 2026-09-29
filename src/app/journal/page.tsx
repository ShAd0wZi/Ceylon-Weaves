import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Journal | Ceylon Weaves",
  description: "Stories from the loom, styling tips, and deep dives into Sri Lankan heritage.",
};

const JOURNAL_POSTS = [
  {
    id: 1,
    title: "The Origins of Dumbara Weaving",
    excerpt: "Explore the rich history of the Dumbara valley and its unique geometric weaving patterns that have been passed down for centuries.",
    image: "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?q=80&w=2574&auto=format&fit=crop",
    date: "October 12, 2024",
  },
  {
    id: 2,
    title: "Styling Your Handloom Saree",
    excerpt: "From modern drapes to traditional elegance, discover five ways to style your Ceylon Weaves handloom saree for any occasion.",
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=2574&auto=format&fit=crop",
    date: "September 28, 2024",
  },
  {
    id: 3,
    title: "Meet the Artisans: Kamala's Story",
    excerpt: "An interview with Kamala, a master weaver from Kurunegala, who has been crafting handloom textiles for over forty years.",
    image: "https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=2670&auto=format&fit=crop",
    date: "September 15, 2024",
  }
];

export default function JournalPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
        <h1 className="font-serif text-4xl md:text-5xl font-bold">Journal</h1>
        <p className="text-lg text-foreground/80">
          Stories from the loom, styling tips, and deep dives into Sri Lankan heritage.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {JOURNAL_POSTS.map((post, index) => (
          <article key={post.id} className="group cursor-pointer">
            <div className="relative h-64 mb-6 overflow-hidden rounded-2xl">
              {/* ⚡ Bolt: Performance Optimization
                  Eagerly load the first row of journal images to improve Largest Contentful Paint (LCP)
                  since these items are visible at the top of the viewport when the page loads. */}
              <Image 
                src={post.image}
                alt={post.title}
                fill sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                priority={index < 3}
              />
            </div>
            <div className="space-y-3">
              <p className="text-sm text-brand-orange font-medium">{post.date}</p>
              <h2 className="font-serif text-2xl font-semibold group-hover:text-brand-green transition-colors">
                {post.title}
              </h2>
              <p className="text-foreground/70 line-clamp-3">
                {post.excerpt}
              </p>
              <Link href="/journal" className="inline-block mt-4 font-medium hover:text-brand-orange transition-colors">
                Read More &rarr;
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
