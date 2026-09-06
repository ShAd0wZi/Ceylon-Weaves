"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import { User } from "@supabase/supabase-js";

export default function AccountPage() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const fetchUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        router.push('/login');
      } else {
        setUser(user);
      }
      setLoading(false);
    };

    fetchUser();
  }, [router]);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.push('/login');
  };

  if (loading) {
    return <div className="max-w-7xl mx-auto px-4 py-24 text-center">Loading...</div>;
  }

  if (!user) {
    return null; // Will redirect
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="flex justify-between items-center mb-12 border-b border-brand-sand pb-6">
        <h1 className="font-serif text-4xl font-bold">My Account</h1>
        <button 
          onClick={handleSignOut}
          className="text-foreground/70 hover:text-brand-orange transition-colors"
        >
          Sign Out
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        <div className="md:col-span-1 space-y-6">
          <div className="bg-brand-sand/10 p-6 rounded-2xl border border-brand-sand">
            <h2 className="font-serif text-2xl font-semibold mb-4">Profile</h2>
            <p className="text-foreground/80 mb-1">{user.user_metadata?.full_name || "Valued Customer"}</p>
            <p className="text-foreground/60 text-sm mb-4">{user.email}</p>
          </div>
        </div>

        <div className="md:col-span-2 space-y-6">
          <div className="bg-brand-sand/10 p-8 rounded-2xl border border-brand-sand">
            <h2 className="font-serif text-2xl font-semibold mb-6">Order History</h2>
            <p className="text-foreground/70 text-center py-8">
              You haven't placed any orders yet.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
