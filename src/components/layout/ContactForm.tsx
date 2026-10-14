"use client";

import { useState } from "react";
import { Send, CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import { Turnstile } from "@marsidev/react-turnstile";

type Status = "idle" | "loading" | "success" | "error";

export function ContactForm() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState<Status>("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setStatusMessage("");

    try {
      const payload = { ...form, cfTurnstileResponse: turnstileToken };

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Something went wrong.");
      }

      setStatus("success");
      setStatusMessage(
        "Thanks for reaching out! We'll get back to you within 1–2 business days."
      );
      setForm({ firstName: "", lastName: "", email: "", message: "" });
    } catch (err: unknown) {
      setStatus("error");
      setStatusMessage(
        err instanceof Error ? err.message : "Something went wrong. Please try again."
      );
    }
  };

  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

  return (
    <div className="bg-white p-8 rounded-2xl shadow-sm border border-brand-sand/50">
      <h2 className="font-serif text-2xl font-semibold mb-6">Send a Message</h2>

      {/* Success / Error banner */}
      {status === "success" && (
        <div className="flex items-start gap-3 bg-brand-green/10 border border-brand-green/30 text-brand-green rounded-xl p-4 mb-6" role="status" aria-live="polite">
          <CheckCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
          <p className="text-sm">{statusMessage}</p>
        </div>
      )}
      {status === "error" && (
        <div className="flex items-start gap-3 bg-brand-terracotta/10 border border-brand-terracotta/30 text-brand-terracotta rounded-xl p-4 mb-6" role="alert" aria-live="polite">
          <AlertCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
          <p className="text-sm">{statusMessage}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label htmlFor="firstName" className="text-sm font-medium">
              First Name
            </label>
            <input
              type="text"
              id="firstName"
              name="firstName"
              value={form.firstName}
              onChange={handleChange}
              required
              disabled={status === "loading"}
              className="w-full px-4 py-3 rounded-lg border border-brand-sand focus:outline-none focus:ring-2 focus:ring-brand-orange disabled:opacity-60"
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="lastName" className="text-sm font-medium">
              Last Name
            </label>
            <input
              type="text"
              id="lastName"
              name="lastName"
              value={form.lastName}
              onChange={handleChange}
              required
              disabled={status === "loading"}
              className="w-full px-4 py-3 rounded-lg border border-brand-sand focus:outline-none focus:ring-2 focus:ring-brand-orange disabled:opacity-60"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label htmlFor="email" className="text-sm font-medium">
            Email Address
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
            disabled={status === "loading"}
            className="w-full px-4 py-3 rounded-lg border border-brand-sand focus:outline-none focus:ring-2 focus:ring-brand-orange disabled:opacity-60"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="message" className="text-sm font-medium">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            value={form.message}
            onChange={handleChange}
            rows={5}
            required
            disabled={status === "loading"}
            className="w-full px-4 py-3 rounded-lg border border-brand-sand focus:outline-none focus:ring-2 focus:ring-brand-orange resize-none disabled:opacity-60"
          />
        </div>

        {siteKey && (
          <div className="flex justify-center pt-2">
            <Turnstile siteKey={siteKey} onSuccess={(token) => setTurnstileToken(token)} />
          </div>
        )}

        <button
          type="submit"
          disabled={status === "loading" || status === "success"}
          className="w-full flex items-center justify-center gap-2 bg-brand-green hover:bg-brand-green/90 text-white font-medium py-4 rounded-lg transition-colors disabled:opacity-70 disabled:cursor-not-allowed focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-2 focus-visible:outline-none"
        >
          {status === "loading" ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Sending…
            </>
          ) : status === "success" ? (
            <>
              <CheckCircle className="w-4 h-4" />
              Message Sent!
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              Send Message
            </>
          )}
        </button>
      </form>
    </div>
  );
}
