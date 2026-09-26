import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/layout/ContactForm";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | Ceylon Weaves",
  description: "Get in touch with Ceylon Weaves for any questions, order updates, or styling advice.",
};


export default function ContactPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
        <h1 className="font-serif text-4xl md:text-5xl font-bold">Contact Us</h1>
        <p className="text-lg text-foreground/80">
          Have a question about our products, an order, or our craft? We&apos;d love to hear from you.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Contact Info */}
        <div className="space-y-8 bg-brand-sand/20 p-8 rounded-2xl">
          <h2 className="font-serif text-2xl font-semibold mb-6">Get in Touch</h2>
          
          <div className="flex items-start space-x-4">
            <MapPin className="w-6 h-6 text-brand-orange mt-1" />
            <div>
              <h3 className="font-medium text-lg">Our Office</h3>
              <p className="text-foreground/70 mt-1">
                Ceylon Weaves<br/>
                No 22 Chapman Close<br/>
                Kempston, Bedford<br/>
                MK42 8RU, UK
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <Phone className="w-6 h-6 text-brand-orange mt-1" />
            <div>
              <h3 className="font-medium text-lg">Phone</h3>
              <p className="text-foreground/70 mt-1">
                <Link href="tel:+447951324601" className="hover:text-brand-orange transition-colors">+44 7951 324601</Link>
              </p>
              <p className="text-sm text-foreground/50 mt-1">Mon-Fri, 9am - 5pm GMT</p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <Mail className="w-6 h-6 text-brand-orange mt-1" />
            <div>
              <h3 className="font-medium text-lg">Email</h3>
              <p className="text-foreground/70 mt-1">
                <Link href="mailto:hello@ceylonweaves.co.uk" className="hover:text-brand-orange transition-colors">hello@ceylonweaves.co.uk</Link>
              </p>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <ContactForm />
      </div>
    </div>
  );
}
