export interface AuditEntry {
  id: string;
  timestamp: string;
  userId: string;
  userName: string;
  userRole: string;
  action: string;
  resourceType: string;
  resourceId: string;
  changes?: {
    field: string;
    oldValue: string;
    newValue: string;
  }[];
  ipAddress?: string;
  details?: string;
}

export type AuditAction =
  | "create"
  | "update"
  | "delete"
  | "view"
  | "login"
  | "logout";

export type ResourceType =
  | "patient"
  | "encounter"
  | "prescription"
  | "user"
  | "system";

/**
 * Create an audit log entry
 */
export function createAuditLog(
  user: { id: string; name: string; role: string },
  action: AuditAction,
  resourceType: ResourceType,
  resourceId: string,
  changes?: AuditEntry["changes"],
  details?: string
): AuditEntry {
  return {
    id: `audit-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    timestamp: new Date().toISOString(),
    userId: user.id,
    userName: user.name,
    userRole: user.role,
    action,
    resourceType,
    resourceId,
    changes,
    details,
  };
}

/**
 * Format an audit action for display
 */
export function formatAuditAction(entry: AuditEntry): string {
  const actionMap: Record<string, string> = {
    create: "Created",
    update: "Updated",
    delete: "Deleted",
    view: "Viewed",
    login: "Logged in",
    logout: "Logged out",
  };

  return actionMap[entry.action] || entry.action;
}

/**
 * Get audit log color based on action
 */
export function getAuditActionColor(action: string): string {
  const colorMap: Record<string, string> = {
    create: "text-green-600 bg-green-50",
    update: "text-blue-600 bg-blue-50",
    delete: "text-red-600 bg-red-50",
    view: "text-gray-600 bg-gray-50",
    login: "text-purple-600 bg-purple-50",
    logout: "text-orange-600 bg-orange-50",
  };

  return colorMap[action] || "text-gray-600 bg-gray-50";
}
