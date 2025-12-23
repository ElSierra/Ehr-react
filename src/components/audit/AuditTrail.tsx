import { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { AuditEntry } from "@/lib/audit";
import { AuditEntryItem } from "./AuditEntryItem";
import { AuditFilters } from "./AuditFilters";

// Mock data for demonstration
const mockAuditLogs: AuditEntry[] = [
  {
    id: "audit-1",
    timestamp: new Date().toISOString(),
    userId: "1",
    userName: "Dr. Smith",
    userRole: "doctor",
    action: "create",
    resourceType: "prescription",
    resourceId: "RX-12345",
    details: "Created prescription for Lisinopril 10mg",
  },
  {
    id: "audit-2",
    timestamp: new Date(Date.now() - 3600000).toISOString(),
    userId: "2",
    userName: "Nurse Johnson",
    userRole: "nurse",
    action: "create",
    resourceType: "encounter",
    resourceId: "ENC-67890",
    details: "Documented routine check-up",
  },
  {
    id: "audit-3",
    timestamp: new Date(Date.now() - 7200000).toISOString(),
    userId: "1",
    userName: "Dr. Smith",
    userRole: "doctor",
    action: "update",
    resourceType: "patient",
    resourceId: "PAT-54321",
    changes: [
      { field: "Phone", oldValue: "555-1234", newValue: "555-5678" },
      { field: "Address", oldValue: "123 Main St", newValue: "456 Oak Ave" },
    ],
  },
  {
    id: "audit-4",
    timestamp: new Date(Date.now() - 10800000).toISOString(),
    userId: "2",
    userName: "Nurse Johnson",
    userRole: "nurse",
    action: "view",
    resourceType: "prescription",
    resourceId: "RX-11111",
    details: "Viewed prescription details for patient",
  },
  {
    id: "audit-5",
    timestamp: new Date(Date.now() - 14400000).toISOString(),
    userId: "3",
    userName: "Admin User",
    userRole: "admin",
    action: "create",
    resourceType: "patient",
    resourceId: "PAT-99999",
    details: "Registered new patient: John Doe",
  },
];

export function AuditTrail() {
  const [auditLogs, setAuditLogs] = useState<AuditEntry[]>(mockAuditLogs);
  const [filters, setFilters] = useState({
    action: "",
    resourceType: "",
    userId: "",
    dateFrom: "",
    dateTo: "",
  });

  const handleFilterChange = (field: string, value: string) => {
    setFilters((prev) => ({ ...prev, [field]: value }));
  };

  // Filter audit logs based on filters
  const filteredLogs = auditLogs.filter((log) => {
    if (filters.action && log.action !== filters.action) return false;
    if (filters.resourceType && log.resourceType !== filters.resourceType)
      return false;
    if (filters.userId && !log.userId.includes(filters.userId)) return false;
    if (
      filters.dateFrom &&
      new Date(log.timestamp) < new Date(filters.dateFrom)
    )
      return false;
    if (filters.dateTo && new Date(log.timestamp) > new Date(filters.dateTo))
      return false;
    return true;
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle>Audit Trail</CardTitle>
        <CardDescription>
          Complete history of all actions performed in the system
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <AuditFilters filters={filters} onChange={handleFilterChange} />

        <div className="border rounded-lg">
          <div className="p-4 border-b bg-gray-50">
            <div className="text-sm text-gray-600">
              Showing <span className="font-medium">{filteredLogs.length}</span>{" "}
              entries
            </div>
          </div>

          <div className="divide-y max-h-[600px] overflow-y-auto">
            {filteredLogs.length === 0 ? (
              <div className="p-8 text-center text-gray-500">
                No audit entries found matching the filters
              </div>
            ) : (
              filteredLogs.map((entry) => (
                <AuditEntryItem key={entry.id} entry={entry} />
              ))
            )}
          </div>
        </div>

        <div className="text-xs text-gray-500 italic">
          Note: In production, audit logs would be stored securely and cannot be
          modified or deleted.
        </div>
      </CardContent>
    </Card>
  );
}
