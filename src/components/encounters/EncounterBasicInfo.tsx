import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface EncounterBasicInfoProps {
  formData: {
    patientId: string;
    encounterDate: string;
    encounterType: string;
    chiefComplaint: string;
  };
  onChange: (field: string, value: string) => void;
}

export function EncounterBasicInfo({
  formData,
  onChange,
}: EncounterBasicInfoProps) {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-medium">Encounter Details</h3>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="patientId">Patient ID *</Label>
          <Input
            id="patientId"
            value={formData.patientId}
            onChange={(e) => onChange("patientId", e.target.value)}
            placeholder="Search or enter patient ID"
            required
          />
          <p className="text-xs text-gray-500 mt-1">
            In production, this would be a searchable dropdown
          </p>
        </div>

        <div>
          <Label htmlFor="encounterDate">Encounter Date *</Label>
          <Input
            id="encounterDate"
            type="datetime-local"
            value={formData.encounterDate}
            onChange={(e) => onChange("encounterDate", e.target.value)}
            required
          />
        </div>
      </div>

      <div>
        <Label htmlFor="encounterType">Encounter Type *</Label>
        <select
          id="encounterType"
          value={formData.encounterType}
          onChange={(e) => onChange("encounterType", e.target.value)}
          className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          required
        >
          <option value="">Select encounter type</option>
          <option value="routine">Routine Check-up</option>
          <option value="emergency">Emergency Visit</option>
          <option value="followup">Follow-up</option>
          <option value="consultation">Consultation</option>
          <option value="surgery">Surgery</option>
          <option value="lab">Lab Work</option>
        </select>
      </div>

      <div>
        <Label htmlFor="chiefComplaint">Chief Complaint *</Label>
        <Input
          id="chiefComplaint"
          value={formData.chiefComplaint}
          onChange={(e) => onChange("chiefComplaint", e.target.value)}
          placeholder="e.g., Chest pain, Fever, Follow-up on hypertension"
          required
        />
      </div>
    </div>
  );
}
