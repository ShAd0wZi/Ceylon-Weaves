import { Mail, MapPin, Phone } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
        <h1 className="font-serif text-4xl md:text-5xl font-bold">Contact Us</h1>
        <p className="text-lg text-foreground/80">
          Have a question about our products, an order, or our craft? We'd love to hear from you.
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
                <a href="tel:+447951324601" className="hover:text-brand-orange transition-colors">+44 7951 324601</a>
              </p>
              <p className="text-sm text-foreground/50 mt-1">Mon-Fri, 9am - 5pm GMT</p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <Mail className="w-6 h-6 text-brand-orange mt-1" />
            <div>
              <h3 className="font-medium text-lg">Email</h3>
              <p className="text-foreground/70 mt-1">
                <a href="mailto:hello@ceylonweaves.co.uk" className="hover:text-brand-orange transition-colors">hello@ceylonweaves.co.uk</a>
              </p>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-brand-sand/50">
          <h2 className="font-serif text-2xl font-semibold mb-6">Send a Message</h2>
          <form className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="firstName" className="text-sm font-medium">First Name</label>
                <input type="text" id="firstName" className="w-full px-4 py-3 rounded-lg border border-brand-sand focus:outline-none focus:ring-2 focus:ring-brand-orange" required />
              </div>
              <div className="space-y-2">
                <label htmlFor="lastName" className="text-sm font-medium">Last Name</label>
                <input type="text" id="lastName" className="w-full px-4 py-3 rounded-lg border border-brand-sand focus:outline-none focus:ring-2 focus:ring-brand-orange" required />
              </div>
            </div>
            
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium">Email Address</label>
              <input type="email" id="email" className="w-full px-4 py-3 rounded-lg border border-brand-sand focus:outline-none focus:ring-2 focus:ring-brand-orange" required />
            </div>

            <div className="space-y-2">
              <label htmlFor="message" className="text-sm font-medium">Message</label>
              <textarea id="message" rows={5} className="w-full px-4 py-3 rounded-lg border border-brand-sand focus:outline-none focus:ring-2 focus:ring-brand-orange resize-none" required></textarea>
            </div>

            <button type="submit" className="w-full bg-brand-green hover:bg-brand-green/90 text-white font-medium py-4 rounded-lg transition-colors">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
