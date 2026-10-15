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
  // 🛡️ Sentinel: Fix Privilege Escalation Risk
  // Supabase user_metadata is user-modifiable via the client API (e.g. supabase.auth.updateUser).
  // Relying on it for authorization allows any user to grant themselves admin privileges.
  // Only rely on app_metadata, which can only be modified securely by the server.
  return (
    appMeta?.is_admin === true ||
    appMeta?.is_admin === 'true' ||
    appMeta?.role === 'admin'
  );
}
