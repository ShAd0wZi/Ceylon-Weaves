import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col space-y-24 pb-24">
      {/* Hero Section */}
      <section className="relative h-[80vh] w-full flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          {/* Placeholder Hero Image */}
          <Image 
            src="https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?q=80&w=2574&auto=format&fit=crop" 
            alt="Handloom weaving process"
            fill
            className="object-cover brightness-50"
            priority
          />
        </div>
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto text-white space-y-6">
          <h1 className="font-serif text-5xl md:text-7xl font-bold leading-tight">
            Authentic Sri Lankan <br/> Handloom Craftsmanship
          </h1>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto">
            Discover our curated collection of heritage textiles, handwoven by skilled artisans using generations-old techniques.
          </p>
          <div className="pt-4">
            <Link 
              href="/shop" 
              className="inline-flex items-center justify-center bg-brand-orange hover:bg-brand-orange/90 text-white px-8 py-4 rounded-full font-medium transition-transform hover:scale-105"
            >
              Shop the Collection
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Collections */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <h2 className="font-serif text-3xl md:text-4xl text-center mb-12">Shop by Category</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { name: "Sarees", image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=2574&auto=format&fit=crop" },
            { name: "Kurthas & Blouses", image: "https://images.unsplash.com/photo-1583391733958-d19f0b36e2f1?q=80&w=2670&auto=format&fit=crop" },
            { name: "Sarongs & Lungis", image: "https://images.unsplash.com/photo-1596455607563-ad6193f76b19?q=80&w=2670&auto=format&fit=crop" },
            { name: "Handloom Shirts", image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=2670&auto=format&fit=crop" },
            { name: "Jewelry", image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=2670&auto=format&fit=crop" },
            { name: "Home Textiles", image: "https://images.unsplash.com/photo-1584992236310-6edddc08acff?q=80&w=2574&auto=format&fit=crop" },
          ].map((category) => (
            <Link key={category.name} href={`/shop?category=${encodeURIComponent(category.name)}`} className="group relative h-96 overflow-hidden rounded-2xl flex items-end">
              <Image
                src={category.image}
                alt={category.name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="relative z-10 p-8 w-full flex justify-between items-center">
                <h3 className="text-white font-serif text-2xl">{category.name}</h3>
                <ArrowRight className="text-white opacity-0 group-hover:opacity-100 transition-opacity transform translate-x-[-10px] group-hover:translate-x-0 duration-300" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Craft Section */}
      <section className="bg-brand-sand/30 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative h-[600px] rounded-2xl overflow-hidden">
              <Image 
                src="https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=2670&auto=format&fit=crop"
                alt="Weaver at work"
                fill
                className="object-cover"
              />
            </div>
            <div className="space-y-8">
              <h2 className="font-serif text-4xl leading-tight">Preserving a Heritage,<br/>Empowering Artisans</h2>
              <p className="text-lg text-foreground/80 leading-relaxed">
                Our handloom pieces are more than just fabric—they are woven stories of Sri Lankan heritage. Every thread is meticulously interlaced by skilled weavers who have inherited their craft through generations.
              </p>
              <p className="text-lg text-foreground/80 leading-relaxed">
                By choosing Ceylon Weaves, you are supporting ethical fashion, sustainable practices, and the livelihood of rural artisan communities in Sri Lanka.
              </p>
              <Link 
                href="/about"
                className="inline-flex items-center text-brand-green font-semibold hover:text-brand-orange transition-colors"
              >
                Read Our Story <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="max-w-4xl mx-auto px-4 text-center space-y-8">
        <h2 className="font-serif text-3xl">Join the Ceylon Weaves Family</h2>
        <p className="text-foreground/70">
          Subscribe to our newsletter to receive 10% off your first order, plus updates on new collections and artisan stories.
        </p>
        <form className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
          <input 
            type="email" 
            placeholder="Your email address" 
            className="flex-grow px-6 py-4 rounded-full border border-brand-sand focus:outline-none focus:ring-2 focus:ring-brand-orange bg-white"
            required
          />
          <button 
            type="submit"
            className="bg-brand-green hover:bg-brand-green/90 text-white px-8 py-4 rounded-full font-medium transition-colors"
          >
            Subscribe
          </button>
        </form>
      </section>

    </div>
  );
}
