import { describe, it, expect } from 'vitest';
import { isUserAdmin } from '../auth-utils';
import { User } from '@supabase/supabase-js';

describe('isUserAdmin', () => {
  it('returns false for null or undefined user', () => {
    expect(isUserAdmin(null)).toBe(false);
    expect(isUserAdmin(undefined)).toBe(false);
  });

  it('returns false for regular customer without admin metadata', () => {
    const regularUser: Partial<User> = {
      id: '123',
      email: 'customer@example.com',
      app_metadata: {},
      user_metadata: { full_name: 'Customer' },
    };
    expect(isUserAdmin(regularUser as User)).toBe(false);
  });

  it('returns true when app_metadata.is_admin is true (boolean)', () => {
    const adminUser = {
      app_metadata: { is_admin: true },
      user_metadata: {},
    };
    expect(isUserAdmin(adminUser)).toBe(true);
  });

  it('returns true when app_metadata.is_admin is "true" (string)', () => {
    const adminUser = {
      app_metadata: { is_admin: 'true' },
      user_metadata: {},
    };
    expect(isUserAdmin(adminUser)).toBe(true);
  });

  it('returns true when app_metadata.role is "admin"', () => {
    const adminUser = {
      app_metadata: { role: 'admin' },
      user_metadata: {},
    };
    expect(isUserAdmin(adminUser)).toBe(true);
  });

  it('returns false when user_metadata.is_admin is true (prevents privilege escalation)', () => {
    const maliciousUser = {
      app_metadata: {},
      user_metadata: { is_admin: true },
    };
    expect(isUserAdmin(maliciousUser)).toBe(false);
  });

  it('returns false when user_metadata.role is "admin" (prevents privilege escalation)', () => {
    const maliciousUser = {
      app_metadata: {},
      user_metadata: { role: 'admin' },
    };
    expect(isUserAdmin(maliciousUser)).toBe(false);
  });
});
