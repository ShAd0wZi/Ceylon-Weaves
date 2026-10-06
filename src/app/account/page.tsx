"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase-browser";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { User } from "@supabase/supabase-js";
import { ShieldCheck, LayoutDashboard, ArrowRight } from "lucide-react";
import { isUserAdmin } from "@/lib/auth-utils";

interface Order {
  id: string;
  created_at: string;
  total_amount: number;
  status: string;
}

const STATUS_STYLES: Record<string, string> = {
  pending:    "bg-yellow-100 text-yellow-800",
  processing: "bg-blue-100 text-blue-800",
  shipped:    "bg-brand-blue/10 text-brand-blue",
  delivered:  "bg-green-100 text-green-800",
  cancelled:  "bg-red-100 text-red-800",
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function truncateId(id: string) {
  return `#${id.substring(0, 8).toUpperCase()}`;
}

export default function AccountPage() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [orders, setOrders] = useState<Order[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const fetchUser = async () => {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        router.push('/login');
      } else {
        setUser(user);
        // Fetch orders after we have the user
        setOrdersLoading(true);
        try {
          const { data: { session } } = await supabase.auth.getSession();
          const res = await fetch('/api/orders', {
            headers: session?.access_token ? {
              Authorization: `Bearer ${session.access_token}`
            } : undefined
          });
          if (res.ok) {
            const data = await res.json();
            setOrders(Array.isArray(data) ? data : data.orders ?? []);
          }
        } catch {
          // silently fail — orders just won't show
        } finally {
          setOrdersLoading(false);
        }
      }
      setLoading(false);
    };

    fetchUser();
  }, [router]);

  const handleSignOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push('/login');
  };

  if (loading) {
    return <div className="max-w-7xl mx-auto px-4 py-24 text-center">Loading...</div>;
  }

  if (!user) {
    return null; // Will redirect
  }

  const isAdmin = isUserAdmin(user);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="flex justify-between items-center mb-8 border-b border-brand-sand pb-6">
        <h1 className="font-serif text-4xl font-bold">My Account</h1>
        <button 
          onClick={handleSignOut}
          className="text-foreground/70 hover:text-brand-orange transition-colors focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:outline-none rounded-sm"
        >
          Sign Out
        </button>
      </div>

      {isAdmin && (
        <div className="mb-10 p-6 rounded-2xl bg-gradient-to-r from-brand-sand/40 via-amber-500/10 to-brand-orange/15 border border-brand-orange/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-brand-orange text-white flex items-center justify-center shrink-0 shadow-sm">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h2 className="font-serif text-xl font-bold text-foreground">Administrator Privileges</h2>
                <span className="text-[11px] font-semibold tracking-wider uppercase px-2.5 py-0.5 rounded-full bg-brand-orange text-white">
                  Admin
                </span>
              </div>
              <p className="text-sm text-foreground/75">
                You are authenticated as an administrator. You can manage products, view orders, customers, and store metrics.
              </p>
            </div>
          </div>
          <Link
            href="/admin"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-brand-orange hover:bg-brand-orange/90 text-white font-medium rounded-full transition-all shrink-0 shadow-sm hover:scale-[1.02] active:scale-[0.98]"
          >
            <LayoutDashboard className="w-4 h-4" />
            <span>Go to Admin Dashboard</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        <div className="md:col-span-1 space-y-6">
          <div className="bg-brand-sand/10 p-6 rounded-2xl border border-brand-sand space-y-4">
            <div>
              <h2 className="font-serif text-2xl font-semibold mb-3">Profile</h2>
              <div className="flex items-center gap-2 mb-1">
                <p className="text-foreground/80 font-medium">
                  {user.app_metadata?.full_name || user.user_metadata?.full_name || "Valued Customer"}
                </p>
                {isAdmin && (
                  <span className="text-xs px-2 py-0.5 font-semibold bg-brand-orange/15 text-brand-orange border border-brand-orange/30 rounded-full">
                    Admin
                  </span>
                )}
              </div>
              <p className="text-foreground/60 text-sm">{user.email}</p>
            </div>

            {isAdmin && (
              <div className="pt-3 border-t border-brand-sand/40">
                <Link
                  href="/admin"
                  className="w-full inline-flex items-center justify-center gap-2 text-sm font-medium py-2.5 px-4 rounded-xl bg-brand-orange/10 text-brand-orange hover:bg-brand-orange hover:text-white border border-brand-orange/30 transition-colors"
                >
                  <LayoutDashboard className="w-4 h-4" />
                  Admin Dashboard
                </Link>
              </div>
            )}
          </div>
        </div>

        <div className="md:col-span-2 space-y-6">
          <div className="bg-brand-sand/10 p-8 rounded-2xl border border-brand-sand">
            <h2 className="font-serif text-2xl font-semibold mb-6">Order History</h2>

            {ordersLoading ? (
              <div className="flex items-center justify-center py-12 gap-3 text-foreground/60">
                <span className="inline-block w-5 h-5 border-2 border-brand-orange border-t-transparent rounded-full animate-spin" />
                Loading orders…
              </div>
            ) : orders.length === 0 ? (
              <p className="text-foreground/70 text-center py-8">
                You haven&apos;t placed any orders yet.
              </p>
            ) : (
              <div className="space-y-4">
                {orders.map((order) => {
                  const badgeClass =
                    STATUS_STYLES[order.status?.toLowerCase()] ??
                    "bg-gray-100 text-gray-700";

                  return (
                    <div
                      key={order.id}
                      className="border border-brand-sand rounded-xl p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
                    >
                      <div className="space-y-1">
                        <p className="font-semibold text-foreground font-mono">
                          {truncateId(order.id)}
                        </p>
                        <p className="text-sm text-foreground/60">
                          {formatDate(order.created_at)}
                        </p>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="font-semibold text-foreground">
                          £{(order.total_amount / 100).toFixed(2)}
                        </span>
                        <span
                          className={`text-xs font-medium px-3 py-1 rounded-full capitalize ${badgeClass}`}
                        >
                          {order.status ?? "processing"}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
