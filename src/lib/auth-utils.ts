import { User } from '@supabase/supabase-js';

/**
 * Checks whether a given user has administrator privileges.
 * Supports checking:
 * 1. app_metadata.is_admin (standard Supabase RBAC claim)
 * 2. app_metadata.role === 'admin'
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

  // 🛡️ Sentinel: Fix Privilege Escalation Vulnerability
  // Removed checks for `user_metadata.is_admin` and `user_metadata.role`.
  // `user_metadata` is modifiable by users via the client API (`supabase.auth.updateUser()`),
  // which would allow any user to escalate their privileges to admin.
  // We must strictly rely on `app_metadata` which can only be modified by the service_role key.
  return (
    appMeta?.is_admin === true ||
    appMeta?.is_admin === 'true' ||
    appMeta?.role === 'admin'
  );
}
