import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Size Guide | Ceylon Weaves",
  description: "Size guide for Ceylon Weaves handloom garments. Women's and men's sizing in inches and centimetres.",
};

export default function SizeGuidePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-14">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="font-serif text-4xl md:text-5xl font-bold">Size Guide</h1>
        <p className="text-foreground/70 max-w-2xl mx-auto">
          Our handloom garments are crafted by hand, so slight variations in dimensions are a natural feature of authentic textile production. We recommend measuring yourself carefully and referring to the tables below before ordering.
        </p>
      </div>

      {/* Measurement Tips */}
      <section className="bg-brand-sand/20 border border-brand-sand rounded-2xl p-6 space-y-4">
        <h2 className="font-serif text-2xl font-semibold">How to Measure Yourself</h2>
        <ul className="list-disc list-inside text-foreground/70 text-sm space-y-2 leading-relaxed">
          <li><strong>Chest / Bust:</strong> Measure around the fullest part of your chest, keeping the tape parallel to the ground.</li>
          <li><strong>Waist:</strong> Measure around your natural waistline, the narrowest part of your torso.</li>
          <li><strong>Hips:</strong> Measure around the fullest part of your hips, approximately 20 cm below your waist.</li>
          <li>Stand straight and breathe normally while measuring. Do not pull the tape too tight.</li>
          <li>If you are between sizes, we recommend sizing up for a more relaxed, traditional drape.</li>
          <li>For sarees and lungis, sizing is generally one-size-fits-most; contact us if you need specific measurements.</li>
        </ul>
        <p className="text-foreground/60 text-xs">
          * Due to the handmade nature of our garments, finished measurements may vary by up to ±2 cm / 1 inch from the size chart.
        </p>
      </section>

      {/* Women's Size Table */}
      <section className="space-y-6">
        <h2 className="font-serif text-2xl font-semibold">Women&apos;s Sizing</h2>
        <div className="overflow-x-auto rounded-2xl border border-brand-sand">
          <table className="min-w-full text-sm text-left">
            <caption className="sr-only">Women&apos;s Garment Size Chart (inches and centimetres)</caption>
            <thead className="bg-brand-sand/30">
              <tr>
                <th scope="col" className="px-5 py-4 font-semibold text-foreground">Size</th>
                <th scope="colgroup" className="px-5 py-4 font-semibold text-foreground text-center" colSpan={2}>Chest / Bust</th>
                <th scope="colgroup" className="px-5 py-4 font-semibold text-foreground text-center" colSpan={2}>Waist</th>
                <th scope="colgroup" className="px-5 py-4 font-semibold text-foreground text-center" colSpan={2}>Hips</th>
              </tr>
              <tr className="bg-brand-sand/10 text-foreground/60 text-xs">
                <th scope="col" className="px-5 py-2"></th>
                <th scope="col" className="px-4 py-2 text-center">in</th>
                <th scope="col" className="px-4 py-2 text-center">cm</th>
                <th scope="col" className="px-4 py-2 text-center">in</th>
                <th scope="col" className="px-4 py-2 text-center">cm</th>
                <th scope="col" className="px-4 py-2 text-center">in</th>
                <th scope="col" className="px-4 py-2 text-center">cm</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-sand">
              {[
                { size: "XS",  chest: ["31–32", "79–81"],  waist: ["24–25", "61–64"],  hips: ["33–34", "84–86"]  },
                { size: "S",   chest: ["33–34", "84–86"],  waist: ["26–27", "66–69"],  hips: ["35–36", "89–91"]  },
                { size: "M",   chest: ["35–36", "89–91"],  waist: ["28–29", "71–74"],  hips: ["37–38", "94–97"]  },
                { size: "L",   chest: ["37–39", "94–99"],  waist: ["30–32", "76–81"],  hips: ["39–41", "99–104"] },
                { size: "XL",  chest: ["40–42", "102–107"], waist: ["33–35", "84–89"], hips: ["42–44", "107–112"]},
                { size: "XXL", chest: ["43–45", "109–114"], waist: ["36–38", "91–97"], hips: ["45–47", "114–119"]},
              ].map((row, i) => (
                <tr key={row.size} className={i % 2 === 0 ? "bg-brand-sand/5" : "bg-brand-sand/5"}>
                  <td className="px-5 py-4 font-semibold text-foreground">{row.size}</td>
                  <td className="px-4 py-4 text-center text-foreground/70">{row.chest[0]}</td>
                  <td className="px-4 py-4 text-center text-foreground/70">{row.chest[1]}</td>
                  <td className="px-4 py-4 text-center text-foreground/70">{row.waist[0]}</td>
                  <td className="px-4 py-4 text-center text-foreground/70">{row.waist[1]}</td>
                  <td className="px-4 py-4 text-center text-foreground/70">{row.hips[0]}</td>
                  <td className="px-4 py-4 text-center text-foreground/70">{row.hips[1]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Men's Size Table */}
      <section className="space-y-6">
        <h2 className="font-serif text-2xl font-semibold">Men&apos;s Sizing</h2>
        <div className="overflow-x-auto rounded-2xl border border-brand-sand">
          <table className="min-w-full text-sm text-left">
            <caption className="sr-only">Men&apos;s Garment Size Chart (inches and centimetres)</caption>
            <thead className="bg-brand-sand/30">
              <tr>
                <th scope="col" className="px-5 py-4 font-semibold text-foreground">Size</th>
                <th scope="colgroup" className="px-5 py-4 font-semibold text-foreground text-center" colSpan={2}>Chest</th>
                <th scope="colgroup" className="px-5 py-4 font-semibold text-foreground text-center" colSpan={2}>Waist</th>
                <th scope="colgroup" className="px-5 py-4 font-semibold text-foreground text-center" colSpan={2}>Hips</th>
              </tr>
              <tr className="bg-brand-sand/10 text-foreground/60 text-xs">
                <th scope="col" className="px-5 py-2"></th>
                <th scope="col" className="px-4 py-2 text-center">in</th>
                <th scope="col" className="px-4 py-2 text-center">cm</th>
                <th scope="col" className="px-4 py-2 text-center">in</th>
                <th scope="col" className="px-4 py-2 text-center">cm</th>
                <th scope="col" className="px-4 py-2 text-center">in</th>
                <th scope="col" className="px-4 py-2 text-center">cm</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-sand">
              {[
                { size: "XS",  chest: ["33–35", "84–89"],  waist: ["27–29", "69–74"],  hips: ["33–35", "84–89"]  },
                { size: "S",   chest: ["36–38", "91–97"],  waist: ["30–32", "76–81"],  hips: ["36–38", "91–97"]  },
                { size: "M",   chest: ["39–41", "99–104"], waist: ["33–35", "84–89"],  hips: ["39–41", "99–104"] },
                { size: "L",   chest: ["42–44", "107–112"], waist: ["36–38", "91–97"], hips: ["42–44", "107–112"]},
                { size: "XL",  chest: ["45–47", "114–119"], waist: ["39–41", "99–104"], hips: ["45–47", "114–119"]},
                { size: "XXL", chest: ["48–50", "122–127"], waist: ["42–44", "107–112"], hips: ["48–50", "122–127"]},
              ].map((row, i) => (
                <tr key={row.size} className={i % 2 === 0 ? "bg-white" : "bg-brand-sand/5"}>
                  <td className="px-5 py-4 font-semibold text-foreground">{row.size}</td>
                  <td className="px-4 py-4 text-center text-foreground/70">{row.chest[0]}</td>
                  <td className="px-4 py-4 text-center text-foreground/70">{row.chest[1]}</td>
                  <td className="px-4 py-4 text-center text-foreground/70">{row.waist[0]}</td>
                  <td className="px-4 py-4 text-center text-foreground/70">{row.waist[1]}</td>
                  <td className="px-4 py-4 text-center text-foreground/70">{row.hips[0]}</td>
                  <td className="px-4 py-4 text-center text-foreground/70">{row.hips[1]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Care Tips */}
      <section className="space-y-4">
        <h2 className="font-serif text-2xl font-semibold">Garment Care</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { icon: "🫧", tip: "Hand wash or gentle machine cycle in cool water (30°C max)." },
            { icon: "🚫", tip: "Do not bleach. Bleaching destroys natural fibres and dyes." },
            { icon: "🌿", tip: "Air dry in the shade. Avoid direct sunlight to preserve colour." },
            { icon: "👕", tip: "Iron on a low–medium heat while slightly damp, or use a pressing cloth." },
            { icon: "🧴", tip: "Use a gentle, pH-neutral detergent suitable for delicates." },
            { icon: "📦", tip: "Store folded in a cool, dry place. Avoid hanging for long periods to prevent stretching." },
          ].map(({ icon, tip }) => (
            <div key={tip} className="flex gap-3 border border-brand-sand rounded-xl p-4">
              <span className="text-2xl shrink-0">{icon}</span>
              <p className="text-foreground/70 text-sm leading-relaxed">{tip}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Still unsure */}
      <section className="text-center space-y-3 pt-4">
        <p className="text-foreground/70 text-sm">
          Not sure about your size? Our team is happy to advise.
        </p>
        <Link
          href="/contact"
          className="inline-block bg-brand-orange hover:bg-brand-orange/90 text-white px-6 py-3 rounded-full font-medium transition-colors text-sm focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:outline-none"
        >
          Ask for Help
        </Link>
      </section>
    </div>
  );
}
