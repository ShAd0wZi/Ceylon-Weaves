"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase-browser";
import { Loader2 } from "lucide-react";
import { isUserAdmin } from "@/lib/auth-utils";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const msg = params.get("message");
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (msg) setSuccessMessage(msg);

    // If user is already logged in, redirect them immediately
    const checkUser = async () => {
      try {
        const supabase = createClient();
        const { data: { user } } = await supabase.auth.getUser();
        if (user) {
          const redirectParam = params.get("redirect");

          // 🛡️ Sentinel: Fix Open Redirect Vulnerability
          // Validate that the redirect URL is a relative path to prevent attackers
          // from redirecting users to malicious external sites after login.
          const isValidRedirect = redirectParam && redirectParam.startsWith('/') && !redirectParam.startsWith('//');

          if (isUserAdmin(user)) {
            window.location.href = isValidRedirect ? redirectParam : "/admin";
          } else {
            window.location.href = (isValidRedirect && !redirectParam.startsWith('/admin')) ? redirectParam : "/account";
          }
        }
      } catch (e) {
        console.error("Auth check error:", e);
      }
    };

    checkUser();
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;
      
      const { data: { user } } = await supabase.auth.getUser();
      const params = new URLSearchParams(window.location.search);
      const redirectParam = params.get("redirect");

      // 🛡️ Sentinel: Fix Open Redirect Vulnerability
      // Validate that the redirect URL is a relative path to prevent attackers
      // from redirecting users to malicious external sites after login.
      const isValidRedirect = redirectParam && redirectParam.startsWith('/') && !redirectParam.startsWith('//');

      if (isUserAdmin(user)) {
        window.location.href = isValidRedirect ? redirectParam : "/admin";
      } else {
        window.location.href = (isValidRedirect && !redirectParam.startsWith('/admin')) ? redirectParam : "/account";
      }
    } catch (err: unknown) {
      console.error("Login error:", err); // Log the actual error for debugging
      // 🛡️ Sentinel: Fix User Enumeration Risk
      // Always use a generic error message to prevent leaking whether an account exists.
      setError("Invalid email or password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 min-h-[calc(100vh-80px)] flex flex-col justify-center py-12">
      <h1 className="font-serif text-3xl font-bold text-center mb-8">Welcome Back</h1>
      
      {error && (
        <div className="bg-brand-terracotta/10 text-brand-terracotta border border-brand-terracotta/30 p-4 rounded-lg text-sm mb-6" role="alert" aria-live="polite">
          {error}
        </div>
      )}
      
      {successMessage && (
        <div className="bg-brand-green/10 text-brand-green border border-brand-green/30 p-4 rounded-lg text-sm mb-6" role="status" aria-live="polite">
          {successMessage}
        </div>
      )}

      <form onSubmit={handleLogin} className="space-y-6">
        <div>
          <label htmlFor="email" className="block text-sm font-medium mb-2">Email Address</label>
          <input 
            id="email"
            type="email" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 rounded-lg border border-brand-sand focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:outline-none outline-none" 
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
              Signing in...
            </>
          ) : (
            "Sign In"
          )}
        </button>
      </form>

      <div className="text-center mt-8 text-sm text-foreground/70">
        Don&apos;t have an account? <Link href="/signup" className="text-brand-orange font-medium hover:underline">Create one</Link>
      </div>
    </div>
  );
}
