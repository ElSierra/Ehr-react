import { Edit, Eye, PlusCircle, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  type AuditEntry,
  formatAuditAction,
  getAuditActionColor,
} from "@/lib/audit";

interface AuditEntryItemProps {
  entry: AuditEntry;
}

const getActionIcon = (action: string) => {
  switch (action) {
    case "create":
      return <PlusCircle className="h-3 w-3 mr-1" />;
    case "update":
      return <Edit className="h-3 w-3 mr-1" />;
    case "delete":
      return <Trash2 className="h-3 w-3 mr-1" />;
    case "view":
      return <Eye className="h-3 w-3 mr-1" />;
    default:
      return null;
  }
};

export function AuditEntryItem({ entry }: AuditEntryItemProps) {
  const formattedDate = new Date(entry.timestamp).toLocaleString();
  const actionText = formatAuditAction(entry);
  const actionColor = getAuditActionColor(entry.action);

  return (
    <div className="border-l-4 border-gray-300 pl-4 py-3 hover:bg-gray-50 transition-colors">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <Badge className={`${actionColor} font-medium flex items-center`}>
              {getActionIcon(entry.action)}
              {actionText}
            </Badge>
            <span className="text-sm font-medium text-gray-900">
              {entry.resourceType}
            </span>
            <span className="text-xs text-gray-500">#{entry.resourceId}</span>
          </div>

          <div className="text-sm text-gray-600 mb-1">
            <span className="font-medium">{entry.userName}</span>
            <span className="text-gray-400 mx-2">•</span>
            <Badge variant="outline" className="text-xs">
              {entry.userRole}
            </Badge>
          </div>

          <div className="text-xs text-gray-500">{formattedDate}</div>

          {entry.details && (
            <div className="mt-2 text-sm text-gray-700">{entry.details}</div>
          )}

          {entry.changes && entry.changes.length > 0 && (
            <div className="mt-2 space-y-1">
              {entry.changes.map((change, index) => (
                <div
                  key={index}
                  className="text-xs bg-gray-100 rounded px-2 py-1"
                >
                  <span className="font-medium">{change.field}:</span>
                  <span className="text-red-600 line-through mx-1">
                    {change.oldValue}
                  </span>
                  →
                  <span className="text-green-600 mx-1">{change.newValue}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
