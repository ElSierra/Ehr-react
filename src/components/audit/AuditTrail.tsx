import { FileText, Loader2 } from "lucide-react";
import { useMemo } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useGetMyAuditLogs } from "@/lib/queries";
import { useAuth } from "@/contexts/AuthContext";
import { AuditEntryItem } from "./AuditEntryItem";

export function AuditTrail() {
  const { user } = useAuth();
  const { data, isLoading, error } = useGetMyAuditLogs();

  // Transform API response to match AuditEntry format
  const auditLogs = useMemo(() => {
    if (!data?.data?.logs) return [];

    return data.data.logs.map((log) => ({
      id: `${log.entityId}-${log.timestamp}`,
      timestamp: log.timestamp,
      userId: user?.id || "unknown",
      userName: user?.email || "Unknown User",
      userRole: user?.role || "unknown",
      action: log.action.toLowerCase(),
      resourceType: log.entityType,
      resourceId:
        log.entityId === "00000000-0000-0000-0000-000000000000"
          ? "N/A"
          : log.entityId,
      details: `${log.action} operation on ${log.entityType}`,
    }));
  }, [data, user]);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <FileText className="h-6 w-6 text-primary" />
          <div>
            <CardTitle>Audit Trail</CardTitle>
            <CardDescription>
              Complete history of all actions performed in the system
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="border rounded-lg">
          <div className="p-4 border-b bg-gray-50">
            <div className="text-sm text-gray-600">
              Showing <span className="font-medium">{auditLogs.length}</span>{" "}
              entries
            </div>
          </div>

          <div className="divide-y max-h-[600px] overflow-y-auto">
            {isLoading ? (
              <div className="p-8 flex items-center justify-center">
                <Loader2 className="h-6 w-6 animate-spin text-primary mr-2" />
                <span className="text-gray-600">Loading audit logs...</span>
              </div>
            ) : error ? (
              <div className="p-8 text-center text-red-600">
                Error loading audit logs: {error.message}
              </div>
            ) : auditLogs.length === 0 ? (
              <div className="p-8 text-center text-gray-500">
                No audit entries found
              </div>
            ) : (
              auditLogs.map((entry) => (
                <AuditEntryItem key={entry.id} entry={entry} />
              ))
            )}
          </div>
        </div>

        <div className="text-xs text-gray-500 italic">
          Audit logs are stored securely and cannot be modified or deleted. All
          actions are tracked for compliance and security purposes.
        </div>
      </CardContent>
    </Card>
  );
}
