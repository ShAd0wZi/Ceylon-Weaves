import { User } from '@supabase/supabase-js';

/**
 * Checks whether a given user has administrator privileges.
 * Supports checking:
 * 1. app_metadata.is_admin (standard Supabase RBAC claim)
 * 2. app_metadata.role === 'admin'
 *
 * 🛡️ Sentinel: Removed checks for user_metadata as they can be manipulated by users via the client API,
 * allowing privilege escalation to admin. Always rely on app_metadata for authorization.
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
