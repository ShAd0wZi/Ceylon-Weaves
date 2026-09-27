import { User } from '@supabase/supabase-js';

/**
 * Checks whether a given user has administrator privileges.
 * Supports checking:
 * 1. app_metadata.is_admin (standard Supabase RBAC claim)
 * 2. app_metadata.role === 'admin'
 * 3. user_metadata.is_admin (fallback for accounts with metadata stored in user_metadata)
 * 4. user_metadata.role === 'admin'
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
  const userMeta = user.user_metadata;

  return (
    appMeta?.is_admin === true ||
    appMeta?.is_admin === 'true' ||
    appMeta?.role === 'admin' ||
    userMeta?.is_admin === true ||
    userMeta?.is_admin === 'true' ||
    userMeta?.role === 'admin'
  );
}
