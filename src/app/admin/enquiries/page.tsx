"use client";

import { useEffect, useState } from "react";
import { MailOpen, Mail } from "lucide-react";

interface Enquiry {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  message: string;
  is_read: boolean;
  submitted_at?: string;
  created_at: string;
}

export default function EnquiriesPage() {
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchEnquiries() {
      try {
        const res = await fetch("/api/admin/enquiries");
        if (res.ok) {
          const data = await res.json();
          setEnquiries(data.enquiries || []);
        }
      } catch (error) {
        console.error("Failed to load enquiries", error);
      } finally {
        setLoading(false);
      }
    }

    fetchEnquiries();
  }, []);

  async function toggleReadStatus(id: string, currentStatus: boolean) {
    try {
      const res = await fetch(`/api/admin/enquiries/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ is_read: !currentStatus }),
      });
      if (res.ok) {
        setEnquiries(enquiries.map(e => e.id === id ? { ...e, is_read: !currentStatus } : e));
      }
    } catch (error) {
      console.error("Failed to update enquiry status", error);
    }
  }

  if (loading) {
    return <div className="text-gray-500">Loading enquiries...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-semibold text-gray-900">Contact Enquiries</h1>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {enquiries.map((enquiry) => (
          <div 
            key={enquiry.id} 
            className={`bg-white p-6 rounded-xl border shadow-sm transition-colors ${
              enquiry.is_read ? 'border-gray-100' : 'border-brand-orange/50 bg-orange-50/10'
            }`}
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-lg font-medium text-gray-900">
                  {enquiry.first_name} {enquiry.last_name}
                </h3>
                <a href={`mailto:${enquiry.email}`} className="text-sm text-brand-orange hover:underline">
                  {enquiry.email}
                </a>
              </div>
              <div className="flex items-center gap-4 text-sm text-gray-500">
                <span>{new Date(enquiry.submitted_at || enquiry.created_at).toLocaleString()}</span>
                <button
                  onClick={() => toggleReadStatus(enquiry.id, enquiry.is_read)}
                  className={`p-2 rounded-full hover:bg-gray-100 ${
                    enquiry.is_read ? 'text-gray-400' : 'text-brand-orange'
                  }`}
                  title={enquiry.is_read ? "Mark as unread" : "Mark as read"}
                >
                  {enquiry.is_read ? <MailOpen className="w-5 h-5" /> : <Mail className="w-5 h-5" />}
                </button>
              </div>
            </div>
            
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-gray-700 whitespace-pre-wrap">{enquiry.message}</p>
            </div>
          </div>
        ))}

        {enquiries.length === 0 && (
          <div className="text-center py-12 text-gray-500 bg-white rounded-xl border border-gray-100">
            No contact enquiries found.
          </div>
        )}
      </div>
    </div>
  );
}
