import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface PatientMedicalInfoProps {
  formData: {
    bloodType: string;
    allergies: string;
    medicalHistory: string;
    emergencyContact: string;
    emergencyPhone: string;
  };
  onChange: (field: string, value: string) => void;
}

export function PatientMedicalInfo({
  formData,
  onChange,
}: PatientMedicalInfoProps) {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-medium">Medical Information</h3>

      <div>
        <Label htmlFor="bloodType">Blood Type</Label>
        <select
          id="bloodType"
          value={formData.bloodType}
          onChange={(e) => onChange("bloodType", e.target.value)}
          className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
        >
          <option value="">Select blood type</option>
          <option value="A+">A+</option>
          <option value="A-">A-</option>
          <option value="B+">B+</option>
          <option value="B-">B-</option>
          <option value="AB+">AB+</option>
          <option value="AB-">AB-</option>
          <option value="O+">O+</option>
          <option value="O-">O-</option>
        </select>
      </div>

      <div>
        <Label htmlFor="allergies">Known Allergies</Label>
        <Textarea
          id="allergies"
          value={formData.allergies}
          onChange={(e) => onChange("allergies", e.target.value)}
          placeholder="List any known allergies (medications, foods, etc.)"
          rows={3}
        />
      </div>

      <div>
        <Label htmlFor="medicalHistory">Medical History</Label>
        <Textarea
          id="medicalHistory"
          value={formData.medicalHistory}
          onChange={(e) => onChange("medicalHistory", e.target.value)}
          placeholder="Previous diagnoses, surgeries, chronic conditions, etc."
          rows={4}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="emergencyContact">Emergency Contact Name</Label>
          <Input
            id="emergencyContact"
            value={formData.emergencyContact}
            onChange={(e) => onChange("emergencyContact", e.target.value)}
            placeholder="Jane Doe"
          />
        </div>

        <div>
          <Label htmlFor="emergencyPhone">Emergency Contact Phone</Label>
          <Input
            id="emergencyPhone"
            type="tel"
            value={formData.emergencyPhone}
            onChange={(e) => onChange("emergencyPhone", e.target.value)}
            placeholder="(555) 987-6543"
          />
        </div>
      </div>
    </div>
  );
}
