"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  Users, 
  Mail, 
  MessageSquare,
  LogOut,
  Menu,
  X,
  Store
} from "lucide-react";
import { createClient } from "@/lib/supabase-browser";
import { useRouter } from "next/navigation";

const navigation = [
  { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { name: "Products", href: "/admin/products", icon: Package },
  { name: "Orders", href: "/admin/orders", icon: ShoppingCart },
  { name: "Customers", href: "/admin/customers", icon: Users },
  { name: "Newsletter", href: "/admin/newsletter", icon: Mail },
  { name: "Enquiries", href: "/admin/enquiries", icon: MessageSquare },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);

  const handleSignOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/login");
  };

  const renderSidebarContent = () => (
    <>
      <div className="h-16 flex items-center justify-between px-6 border-b border-brand-sand/30 shrink-0">
        <Link href="/admin" className="font-serif text-xl font-bold text-gray-900" onClick={() => setIsOpen(false)}>
          Ceylon <span className="text-brand-magenta">Weaves</span>
        </Link>
        {/* Close button for mobile inside sidebar */}
        <button
          className="md:hidden text-gray-500 hover:text-gray-900"
          onClick={() => setIsOpen(false)}
          aria-label="Close menu"
        >
          <X className="h-6 w-6" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto py-4">
        <nav className="space-y-1 px-3">
          {navigation.map((item) => {
            // Exact match for dashboard, startsWith for others to keep active state on nested routes
            const isActive = item.href === "/admin" 
              ? pathname === item.href 
              : pathname.startsWith(item.href);

            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={`
                  group flex items-center px-3 py-2 text-sm font-medium rounded-md
                  ${isActive 
                    ? "bg-brand-sand/40 text-brand-orange border-l-4 border-brand-orange" 
                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900 border-l-4 border-transparent"}
                `}
              >
                <item.icon
                  className={`
                    mr-3 flex-shrink-0 h-5 w-5
                    ${isActive ? "text-brand-orange" : "text-gray-400 group-hover:text-gray-500"}
                  `}
                  aria-hidden="true"
                />
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="p-4 border-t border-brand-sand/30 shrink-0 space-y-1">
        <Link
          href="/"
          className="flex w-full items-center px-3 py-2 text-sm font-medium text-gray-600 rounded-md hover:bg-gray-50 hover:text-gray-900 transition-colors"
        >
          <Store className="mr-3 h-5 w-5 text-gray-400" />
          View Storefront
        </Link>
        <button
          onClick={handleSignOut}
          className="flex w-full items-center px-3 py-2 text-sm font-medium text-gray-600 rounded-md hover:bg-gray-50 hover:text-gray-900 transition-colors"
        >
          <LogOut className="mr-3 h-5 w-5 text-gray-400" />
          Sign Out
        </button>
      </div>
    </>
  );

  return (
    <>
      {/* Mobile Top Navigation Bar */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-16 bg-white border-b border-brand-sand/30 flex items-center justify-between px-4 z-40">
        <Link href="/admin" className="font-serif text-xl font-bold text-gray-900">
          Ceylon <span className="text-brand-magenta">Weaves</span>
        </Link>
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="flex items-center gap-1 text-xs font-medium text-brand-orange hover:underline px-2 py-1 rounded bg-brand-orange/10"
          >
            <Store className="w-3.5 h-3.5" />
            <span>Store</span>
          </Link>
          <button
            onClick={() => setIsOpen(true)}
            className="text-gray-500 hover:text-gray-900 focus:outline-none"
            aria-label="Open menu"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </div>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setIsOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar Desktop & Mobile Overlay */}
      <div className={`
        fixed top-0 left-0 z-50 h-screen w-64 bg-white border-r border-brand-sand/30 flex flex-col
        transition-transform duration-300 ease-in-out
        ${isOpen ? "translate-x-0" : "-translate-x-full"}
        md:translate-x-0 md:flex
      `}>
        {renderSidebarContent()}
      </div>
    </>
  );
}
