import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { usePermission } from "@/hooks/usePermission";
import type { Encounter, Patient } from "@/lib/queries";

interface PrescriptionBasicInfoProps {
  formData: {
    patientId: string;
    encounterId: string;
    drugName: string;
    dosage: string;
    frequency: string;
    duration: string;
  };
  onChange: (field: string, value: string) => void;
  patients: Patient[];
  patientRecords?: { data?: { encounters?: Encounter[] } };
  isLoadingPatients?: boolean;
  isLoadingRecords?: boolean;
}

export function PrescriptionBasicInfo({
  formData,
  onChange,
  patients,
  patientRecords,
  isLoadingPatients,
  isLoadingRecords,
}: PrescriptionBasicInfoProps) {
  const encounters = patientRecords?.data?.encounters || [];
  const { user, hasPermission } = usePermission();

  const canCreate = hasPermission("prescription:create");
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-medium">Prescription Information</h3>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="patientId">Patient *</Label>
          <Select
            value={formData.patientId}
            onValueChange={(value) => onChange("patientId", value)}
            disabled={isLoadingPatients}
          >
            <SelectTrigger className="w-full">
              <SelectValue
                placeholder={
                  isLoadingPatients ? "Loading patients..." : "Select patient"
                }
              />
            </SelectTrigger>
            <SelectContent>
              {patients.map((patient) => (
                <SelectItem key={patient.id} value={patient.id}>
                  {patient.fullName} - {patient.dob} ({patient.gender})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {canCreate &&<div>
          <Label htmlFor="encounterId">Encounter *</Label>
          <Select
            value={formData.encounterId}
            onValueChange={(value) => onChange("encounterId", value)}
            disabled={!formData.patientId || isLoadingRecords}
          >
            <SelectTrigger className="w-full">
              <SelectValue
                placeholder={
                  !formData.patientId
                    ? "Select patient first"
                    : isLoadingRecords
                    ? "Loading encounters..."
                    : "Select encounter"
                }
              />
            </SelectTrigger>
            <SelectContent>
              {encounters.map((encounter) => (
                <SelectItem
                  key={encounter.encounterId}
                  value={encounter.encounterId}
                >
                  {new Date(encounter.encounterCreatedAt).toLocaleDateString()}{" "}
                  - {encounter.notes.substring(0, 50)}
                  {encounter.notes.length > 50 ? "..." : ""}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>}
      </div>

      {canCreate &&< >
        <div>
          <Label htmlFor="drugName">Drug Name *</Label>
          <Input
            id="drugName"
            value={formData.drugName}
            onChange={(e) => onChange("drugName", e.target.value)}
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
            <Select
              value={formData.frequency}
              onValueChange={(value) => onChange("frequency", value)}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select frequency" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="once_daily">Once daily</SelectItem>
                <SelectItem value="twice_daily">Twice daily</SelectItem>
                <SelectItem value="three_times_daily">
                  Three times daily
                </SelectItem>
                <SelectItem value="four_times_daily">Four times daily</SelectItem>
                <SelectItem value="every_4_hours">Every 4 hours</SelectItem>
                <SelectItem value="every_6_hours">Every 6 hours</SelectItem>
                <SelectItem value="every_8_hours">Every 8 hours</SelectItem>
                <SelectItem value="as_needed">As needed</SelectItem>
                <SelectItem value="weekly">Weekly</SelectItem>
                <SelectItem value="monthly">Monthly</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
  
        <div>
          <Label htmlFor="duration">Duration *</Label>
          <Input
            id="duration"
            value={formData.duration}
            onChange={(e) => onChange("duration", e.target.value)}
            placeholder="e.g., 7 days, 2 weeks, 30 days"
            required
          />
        </div>
      </ >}
    </div>
  );
}
