import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center space-y-8 px-4 py-20">
      <h1 className="text-8xl md:text-9xl font-serif text-brand-orange font-bold">
        404
      </h1>
      
      <div className="space-y-4 max-w-lg mx-auto">
        <h2 className="text-3xl font-serif text-foreground">
          Page Not Found
        </h2>
        <p className="text-foreground/70 leading-relaxed text-lg">
          The fabric of this page seems to have unravelled. The link you followed may be broken, or the page may have been removed.
        </p>
      </div>

      <div className="pt-6">
        <Link 
          href="/" 
          className="inline-flex items-center justify-center gap-2 bg-brand-green hover:bg-brand-green/90 text-white px-8 py-4 rounded-full font-medium transition-all hover:scale-105 focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:outline-none shadow-sm"
        >
          Return to Homepage
          <ArrowRight className="w-5 h-5" />
        </Link>
      </div>
    </div>
  );
}
