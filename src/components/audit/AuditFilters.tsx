import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface AuditFiltersProps {
  filters: {
    action: string;
    resourceType: string;
    userId: string;
    dateFrom: string;
    dateTo: string;
  };
  onChange: (field: string, value: string) => void;
}

export function AuditFilters({ filters, onChange }: AuditFiltersProps) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 p-4 bg-gray-50 rounded-lg">
      <div>
        <Label htmlFor="action" className="text-xs">
          Action
        </Label>
        <select
          id="action"
          value={filters.action}
          onChange={(e) => onChange("action", e.target.value)}
          className="flex h-9 w-full rounded-md border border-input bg-white px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
        >
          <option value="">All Actions</option>
          <option value="create">Create</option>
          <option value="update">Update</option>
          <option value="delete">Delete</option>
          <option value="view">View</option>
          <option value="login">Login</option>
          <option value="logout">Logout</option>
        </select>
      </div>

      <div>
        <Label htmlFor="resourceType" className="text-xs">
          Resource Type
        </Label>
        <select
          id="resourceType"
          value={filters.resourceType}
          onChange={(e) => onChange("resourceType", e.target.value)}
          className="flex h-9 w-full rounded-md border border-input bg-white px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
        >
          <option value="">All Resources</option>
          <option value="patient">Patient</option>
          <option value="encounter">Encounter</option>
          <option value="prescription">Prescription</option>
          <option value="user">User</option>
          <option value="system">System</option>
        </select>
      </div>

      <div>
        <Label htmlFor="userId" className="text-xs">
          User ID
        </Label>
        <Input
          id="userId"
          value={filters.userId}
          onChange={(e) => onChange("userId", e.target.value)}
          placeholder="Filter by user"
          className="h-9"
        />
      </div>

      <div>
        <Label htmlFor="dateFrom" className="text-xs">
          From Date
        </Label>
        <Input
          id="dateFrom"
          type="date"
          value={filters.dateFrom}
          onChange={(e) => onChange("dateFrom", e.target.value)}
          className="h-9"
        />
      </div>

      <div>
        <Label htmlFor="dateTo" className="text-xs">
          To Date
        </Label>
        <Input
          id="dateTo"
          type="date"
          value={filters.dateTo}
          onChange={(e) => onChange("dateTo", e.target.value)}
          className="h-9"
        />
      </div>
    </div>
  );
}
