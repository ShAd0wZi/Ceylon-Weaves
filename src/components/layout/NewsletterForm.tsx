'use client';

import { useState, FormEvent } from 'react';
import { Turnstile } from '@marsidev/react-turnstile';

export default function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');
  const [turnstileToken, setTurnstileToken] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('loading');
    setMessage('');

    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, cfTurnstileResponse: turnstileToken }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || data.message || 'Something went wrong. Please try again.');
      }

      setStatus('success');
      setMessage('Thank you for subscribing! Check your inbox for your 10% off code.');
      setEmail('');
    } catch (err: unknown) {
      setStatus('error');
      setMessage(
        err instanceof Error ? err.message : 'Something went wrong. Please try again.'
      );
    }
  };

  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

  return (
    <div className="space-y-4">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto"
      >
        <input
          type="email"
          placeholder="Your email address"
          aria-label="Your email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="flex-grow px-6 py-4 rounded-full border border-brand-sand focus:outline-none focus:ring-2 focus:ring-brand-orange bg-background"
          required
          disabled={status === 'loading' || status === 'success'}
        />
        <button
          type="submit"
          disabled={status === 'loading' || status === 'success'}
          className="bg-brand-green hover:bg-brand-green/90 disabled:opacity-60 disabled:cursor-not-allowed text-white px-8 py-4 rounded-full font-medium transition-colors flex items-center justify-center gap-2 focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-2 focus-visible:outline-none"
        >
          {status === 'loading' ? (
            <>
              <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Subscribing…
            </>
          ) : status === 'success' ? (
            'Subscribed!'
          ) : (
            'Subscribe'
          )}
        </button>
      </form>

      {siteKey && (
        <div className="flex justify-center pt-2">
          <Turnstile siteKey={siteKey} onSuccess={(token) => setTurnstileToken(token)} />
        </div>
      )}

      {status === 'success' && message && (
        <p className="text-brand-green font-medium text-sm text-center" role="status" aria-live="polite">{message}</p>
      )}
      {status === 'error' && message && (
        <p className="text-brand-terracotta font-medium text-sm text-center" role="alert" aria-live="polite">{message}</p>
      )}
    </div>
  );
}
