"use client";

import Link from "next/link";
import { useState } from "react";
import { createClient } from "@/lib/supabase-browser";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";

export default function SignupPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: fullName
          }
        }
      });

      if (error) throw error;
      
      // Changed to redirect to login so they can verify email/login properly
      router.push('/login?message=Check your email to confirm your account.');
    } catch (err: unknown) {
      console.error("Signup error:", err); // Log the actual error for debugging
      // 🛡️ Sentinel: Fix User Enumeration Risk
      // Always use a generic error message to prevent leaking whether an account exists.
      setError("Failed to create account. Please try again or sign in if you already have an account.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-24">
      <h1 className="font-serif text-3xl font-bold text-center mb-8">Create an Account</h1>
      
      {error && (
        <div className="bg-brand-terracotta/10 text-brand-terracotta border border-brand-terracotta/30 p-4 rounded-lg text-sm mb-6" role="alert" aria-live="polite">
          {error}
        </div>
      )}

      <form onSubmit={handleSignup} className="space-y-6">
        <div>
          <label htmlFor="fullName" className="block text-sm font-medium mb-2">Full Name</label>
          <input 
            id="fullName"
            type="text" 
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full px-4 py-3 rounded-lg border border-brand-sand focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:outline-none outline-none" 
            required 
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium mb-2">Email Address</label>
          <input 
            id="email"
            type="email" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 rounded-lg border border-brand-sand focus:ring-2 focus:ring-brand-orange outline-none" 
            required 
          />
        </div>
        <div>
          <label htmlFor="password" className="block text-sm font-medium mb-2">Password</label>
          <input 
            id="password"
            type="password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3 rounded-lg border border-brand-sand focus:ring-2 focus:ring-brand-orange outline-none" 
            required 
          />
        </div>
        
        <button 
          type="submit" 
          disabled={loading}
          className="w-full flex items-center justify-center gap-2 bg-brand-green hover:bg-brand-green/90 text-white py-4 rounded-full font-medium transition-colors disabled:opacity-70"
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Creating Account...
            </>
          ) : (
            "Create Account"
          )}
        </button>
      </form>

      <div className="text-center mt-8 text-sm text-foreground/70">
        Already have an account? <Link href="/login" className="text-brand-orange font-medium hover:underline">Sign in</Link>
      </div>
    </div>
  );
}
