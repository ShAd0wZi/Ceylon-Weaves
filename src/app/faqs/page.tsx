import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQs | Ceylon Weaves",
  description: "Frequently asked questions about Ceylon Weaves handloom textiles, shipping, returns, and care.",
};

const faqs = [
  {
    question: "What is handloom weaving?",
    answer:
      "Handloom weaving is an ancient craft in which fabric is woven entirely by hand on a traditional wooden loom, without the use of electricity or industrial machinery. Every thread is interlaced manually by a skilled artisan, resulting in a unique textile that carries subtle variations in texture and character — the unmistakable mark of a human hand. Sri Lanka has a rich handloom heritage stretching back centuries, with regional traditions that produce everything from fine cotton sarees to lustrous silk shawls.",
  },
  {
    question: "Where are your products made?",
    answer:
      "All Ceylon Weaves products are handcrafted in Sri Lanka by independent artisan weavers and small family-run cooperatives. We work primarily with communities in the Kandy, Galle, and Jaffna regions, each renowned for distinct weaving traditions. Our team visits each partner workshop regularly to ensure quality, fair wages, and safe working conditions.",
  },
  {
    question: "How long does shipping take?",
    answer:
      "For customers in the UK, standard delivery typically takes 3–5 business days. We also offer expedited options at checkout. International orders generally arrive within 7–14 business days, depending on your location and local customs clearance. You will receive a tracking link by email once your order has been dispatched.",
  },
  {
    question: "What is your returns policy?",
    answer:
      "We want you to love what you receive. If for any reason you are not completely satisfied, you may return unworn, unwashed items in their original condition within 14 days of delivery for a full refund or exchange. Simply email us at hello@ceylonweaves.co.uk with your order number, and we will guide you through the process. Please note that bespoke or customised items cannot be returned unless they are faulty.",
  },
  {
    question: "How do I care for my handloom garment?",
    answer:
      "Handloom textiles are best cared for gently to preserve their natural fibres and colours. We recommend hand-washing in cool water with a mild detergent, or using the delicate cycle on your washing machine. Avoid bleach and tumble drying. Lay flat or hang to dry in the shade, as direct sunlight can fade natural dyes. Iron on a low setting while slightly damp, or use a pressing cloth. With proper care, your handloom piece will last for many years.",
  },
  {
    question: "Are your products ethically sourced?",
    answer:
      "Absolutely. Ethical sourcing is at the heart of everything we do. We pay all artisan partners above the local fair-trade benchmark, invest in safe workshop facilities, and support community programmes that provide weaving skills training to younger generations. We never use child labour and maintain full transparency about our supply chain. A portion of every sale goes directly to our Artisan Welfare Fund.",
  },
  {
    question: "Do you ship internationally?",
    answer:
      "Yes, we ship to most countries worldwide. International shipping rates and estimated delivery times are calculated at checkout based on your location. Please be aware that international orders may be subject to local customs duties and import taxes, which are the responsibility of the recipient. We declare the true value of all goods on customs documentation.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept all major credit and debit cards (Visa, Mastercard, American Express) as well as Apple Pay, Google Pay, and PayPal, all processed securely through Stripe. All prices are displayed in British Pounds Sterling (£) and include VAT where applicable. We do not store any card details on our servers.",
  },
  {
    question: "Can I track my order?",
    answer:
      "Yes. Once your order is dispatched, you will receive an email with a tracking number and a link to follow your parcel in real time. If you have an account with us, you can also view your order status at any time by visiting the My Account page.",
  },
  {
    question: "Do you offer gift wrapping or personalised messages?",
    answer:
      "Yes! We offer complimentary gift wrapping — just select the option at checkout. You can also include a personalised message card at no extra charge. Our packaging uses recycled and biodegradable materials wherever possible, because we care about the planet as much as we care about craft.",
  },
];

export default function FAQsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="text-center mb-14 space-y-4">
        <h1 className="font-serif text-4xl md:text-5xl font-bold">Frequently Asked Questions</h1>
        <p className="text-foreground/70 max-w-xl mx-auto">
          Everything you need to know about Ceylon Weaves, our products, and how we work. Can&apos;t find an answer?{" "}
          <Link href="/contact" className="text-brand-orange hover:underline">
            Get in touch
          </Link>
          .
        </p>
      </div>

      <div className="divide-y divide-brand-sand/30 bg-background rounded-2xl shadow-sm border border-brand-sand/30 overflow-hidden">
        {faqs.map((faq, index) => (
          <details key={index} className="group p-6">
            <summary className="font-semibold text-lg text-foreground cursor-pointer list-none flex justify-between items-center focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:outline-none rounded-sm">
              <h2>{faq.question}</h2>
              <span className="transition-transform group-open:rotate-180 text-brand-orange ml-4">▼</span>
            </summary>
            <p className="text-foreground/70 text-sm leading-relaxed mt-4">{faq.answer}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
