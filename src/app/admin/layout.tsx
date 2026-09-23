import { AdminSidebar } from "@/components/admin/AdminSidebar";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50">
      <AdminSidebar />
      <div className="md:pl-64 flex flex-col min-h-screen">
        <main className="p-4 md:p-8 flex-1 mt-16 md:mt-0">
          {children}
        </main>
      </div>
    </div>
  );
}
