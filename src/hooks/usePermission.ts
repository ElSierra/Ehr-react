import { useAuth } from "@/contexts/AuthContext";
import {
  getUserPermissions,
  hasAllPermissions,
  hasAnyPermission,
  hasPermission,
} from "@/lib/permissions";

/**
 * Hook to check permissions for the current user
 */
export function usePermission() {
  const { user } = useAuth();

  return {
    user,
    hasPermission: (permission: string) => hasPermission(user, permission),
    hasAnyPermission: (permissions: string[]) =>
      hasAnyPermission(user, permissions),
    hasAllPermissions: (permissions: string[]) =>
      hasAllPermissions(user, permissions),
    getUserPermissions: () => getUserPermissions(user),
  };
}
