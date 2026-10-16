import { User } from '@supabase/supabase-js';

/**
 * Checks whether a given user has administrator privileges.
 * Supports checking:
 * 1. app_metadata.is_admin (standard Supabase RBAC claim)
 * 2. app_metadata.role === 'admin'
 *
 * 🛡️ Sentinel: Fix Privilege Escalation Risk
 * Removed fallback checks for user_metadata as it can be modified by the client API.
 * Relying solely on app_metadata which is server-authoritative.
 */
export function isUserAdmin(
  user:
    | User
    | {
        app_metadata?: Record<string, unknown>;
        user_metadata?: Record<string, unknown>;
      }
    | null
    | undefined
): boolean {
  if (!user) return false;

  const appMeta = user.app_metadata;

  return (
    appMeta?.is_admin === true ||
    appMeta?.is_admin === 'true' ||
    appMeta?.role === 'admin'
  );
}
