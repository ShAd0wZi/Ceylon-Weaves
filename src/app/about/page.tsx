import Image from "next/image";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | Ceylon Weaves",
  description: "Learn about the heritage, craftsmanship, and story behind Ceylon Weaves and our artisan communities.",
};

export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-24">
      {/* Intro */}
      <section className="text-center max-w-3xl mx-auto space-y-6">
        <h1 className="font-serif text-4xl md:text-5xl font-bold">Our Craft & Story</h1>
        <p className="text-lg text-foreground/80 leading-relaxed">
          Ceylon Weaves was born from a deep appreciation for the rich, vibrant heritage of Sri Lankan handloom textiles. We bring authentic, ethically sourced, and beautifully crafted pieces directly from the artisans&apos; looms to the UK.
        </p>
      </section>

      {/* The Weavers */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="relative h-[500px] rounded-2xl overflow-hidden">
          <Image 
            src="https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=2670&auto=format&fit=crop"
            alt="A Sri Lankan artisan weaver working at a traditional handloom"
            fill sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div className="space-y-6">
          <h2 className="font-serif text-3xl font-semibold">The Hands Behind the Fabric</h2>
          <p className="text-foreground/80 leading-relaxed">
            Every piece in our collection is a testament to the skill and dedication of Sri Lankan weavers. Handloom weaving is a generational craft, passed down through families who have mastered the art of interlacing vibrant threads into intricate patterns.
          </p>
          <p className="text-foreground/80 leading-relaxed">
            By partnering directly with these artisan communities, we ensure fair wages, sustainable working conditions, and the preservation of a beautiful cultural tradition.
          </p>
        </div>
      </section>

      {/* Sustainability */}
      <section className="bg-brand-sand/30 rounded-2xl p-12 text-center max-w-4xl mx-auto space-y-6">
        <h2 className="font-serif text-3xl font-semibold">Our Commitment to Sustainability</h2>
        <p className="text-foreground/80 leading-relaxed max-w-2xl mx-auto">
          Handloom weaving is inherently sustainable. It relies on human energy, traditional wooden looms, and natural fibers. We prioritize eco-friendly dyes and zero-waste production methods wherever possible, ensuring our footprint is as light as our fabrics.
        </p>
      </section>
    </div>
  );
}
