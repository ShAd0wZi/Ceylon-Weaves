import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

describe('stripe initialization', () => {
  const originalEnv = process.env;

  beforeEach(() => {
    vi.resetModules();
    process.env = { ...originalEnv };
  });

  afterEach(() => {
    process.env = originalEnv;
  });

  it('throws an error if STRIPE_SECRET_KEY is missing', async () => {
    delete process.env.STRIPE_SECRET_KEY;

    await expect(async () => {
      await import('./stripe');
    }).rejects.toThrow('STRIPE_SECRET_KEY is missing. Please set the environment variable.');
  });

  it('initializes Stripe correctly if STRIPE_SECRET_KEY is present', async () => {
    process.env.STRIPE_SECRET_KEY = 'sk_test_123';

    const { stripe } = await import('./stripe');

    expect(stripe).toBeDefined();
    expect(stripe).toBeInstanceOf(Object);
  });
});
