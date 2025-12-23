import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface PrescriptionBasicInfoProps {
  formData: {
    patientId: string;
    encounterId: string;
    medicationName: string;
    dosage: string;
    frequency: string;
  };
  onChange: (field: string, value: string) => void;
}

export function PrescriptionBasicInfo({
  formData,
  onChange,
}: PrescriptionBasicInfoProps) {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-medium">Prescription Information</h3>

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
        </div>

        <div>
          <Label htmlFor="encounterId">Encounter ID</Label>
          <Input
            id="encounterId"
            value={formData.encounterId}
            onChange={(e) => onChange("encounterId", e.target.value)}
            placeholder="Link to encounter (optional)"
          />
        </div>
      </div>

      <div>
        <Label htmlFor="medicationName">Medication Name *</Label>
        <Input
          id="medicationName"
          value={formData.medicationName}
          onChange={(e) => onChange("medicationName", e.target.value)}
          placeholder="e.g., Lisinopril, Metformin, Amoxicillin"
          required
        />
        <p className="text-xs text-gray-500 mt-1">
          In production, this would search a medication database
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="dosage">Dosage *</Label>
          <Input
            id="dosage"
            value={formData.dosage}
            onChange={(e) => onChange("dosage", e.target.value)}
            placeholder="e.g., 10mg, 500mg"
            required
          />
        </div>

        <div>
          <Label htmlFor="frequency">Frequency *</Label>
          <select
            id="frequency"
            value={formData.frequency}
            onChange={(e) => onChange("frequency", e.target.value)}
            className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            required
          >
            <option value="">Select frequency</option>
            <option value="once_daily">Once daily</option>
            <option value="twice_daily">Twice daily</option>
            <option value="three_times_daily">Three times daily</option>
            <option value="four_times_daily">Four times daily</option>
            <option value="every_4_hours">Every 4 hours</option>
            <option value="every_6_hours">Every 6 hours</option>
            <option value="every_8_hours">Every 8 hours</option>
            <option value="as_needed">As needed</option>
            <option value="weekly">Weekly</option>
            <option value="monthly">Monthly</option>
          </select>
        </div>
      </div>
    </div>
  );
}
