// Permission system types and utilities

export type Role = "doctor" | "nurse" | "admin";

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
}

// Permission definitions matching the backend structure
export const RolePermissions: Record<Role, Record<string, boolean>> = {
  doctor: {
    "prescription:create": true,
    "prescription:view": true,
    "patients:create": true,
    "encounters:create": true,
  },
  nurse: {
    "prescription:view": true,
    "patients:create": true,
    "encounters:create": true,
  },
  admin: {
    "*": true, // Admin has all permissions
  },
};

/**
 * Check if a user has a specific permission
 */
export function hasPermission(user: User | null, permission: string): boolean {
  if (!user) return false;

  const permissions = RolePermissions[user.role];

  // Admin has all permissions
  if (permissions["*"]) return true;

  return permissions[permission] === true;
}

/**
 * Check if a user has any of the specified permissions
 */
export function hasAnyPermission(
  user: User | null,
  permissions: string[]
): boolean {
  return permissions.some((permission) => hasPermission(user, permission));
}

/**
 * Check if a user has all of the specified permissions
 */
export function hasAllPermissions(
  user: User | null,
  permissions: string[]
): boolean {
  return permissions.every((permission) => hasPermission(user, permission));
}

/**
 * Get all permissions for a user
 */
export function getUserPermissions(user: User | null): string[] {
  if (!user) return [];

  const permissions = RolePermissions[user.role];

  // If admin, return wildcard
  if (permissions["*"]) return ["*"];

  return Object.keys(permissions).filter((key) => permissions[key]);
}
