import { ClipboardPlus } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { PermissionGuard } from "@/components/permissions/PermissionGuard";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Combobox,
  ComboboxInput,
  ComboboxContent,
  ComboboxList,
  ComboboxItem,
  ComboboxEmpty,
} from "@/components/ui/combobox";
import { usePermission } from "@/hooks/usePermission";
import {
  useGetPatients,
  useCreateEncounter,
  type CreateEncounterData,
} from "@/lib/queries";

export function EncounterForm() {
  const { user } = usePermission();
  const { data: patientsData, isLoading: isLoadingPatients } = useGetPatients();
  const createEncounter = useCreateEncounter();
  const [formData, setFormData] = useState<CreateEncounterData>({
    patientId: "",
    notes: "",
  });

  const patients = patientsData?.data?.patients || [];

  const selectedPatient = patients.find((p) => p.id === formData.patientId);

  const handleChange = (field: keyof CreateEncounterData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await createEncounter.mutateAsync(formData);
      toast.success("Clinical encounter created successfully!");

      // Reset form
      setFormData({
        patientId: "",
        notes: "",
      });
    } catch (error) {
      console.error("Error creating encounter:", error);
      toast.error("Failed to create encounter. Please try again.");
    }
  };

  return (
    <PermissionGuard permission="encounters:create">
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <ClipboardPlus className="h-6 w-6 text-primary" />
            <div>
              <CardTitle>Clinical Encounter</CardTitle>
              <CardDescription>
                Document a new patient encounter
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="patient">Patient *</Label>
                <Combobox
                  value={formData.patientId}
                  onValueChange={(value) => {
                    handleChange("patientId", value);
                  }}
                  items={patients}
                >
                  <ComboboxInput
                    placeholder={
                      isLoadingPatients
                        ? "Loading patients..."
                        : "Search by name or phone..."
                    }
                    disabled={isLoadingPatients}
                    showClear
                  />
                  <ComboboxContent>
                    <ComboboxList>
                      <ComboboxEmpty>No patients found</ComboboxEmpty>
                      {patients.map((patient) => (
                        <ComboboxItem key={patient.id} value={patient.id}>
                          <div className="flex flex-col">
                            <span className="font-medium">
                              {patient.fullName}
                            </span>
                            <span className="text-xs text-muted-foreground">
                              {patient.phone} • {patient.gender}
                            </span>
                          </div>
                        </ComboboxItem>
                      ))}
                    </ComboboxList>
                  </ComboboxContent>
                </Combobox>
                {selectedPatient && (
                  <p className="text-sm text-muted-foreground">
                    Selected: {selectedPatient.fullName} (
                    {selectedPatient.phone})
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="notes">Notes *</Label>
                <Textarea
                  id="notes"
                  value={formData.notes}
                  onChange={(e) => handleChange("notes", e.target.value)}
                  placeholder="Enter encounter notes"
                  rows={8}
                  required
                />
              </div>
            </div>

            <div className="flex justify-end gap-4 pt-6 border-t">
              <Button
                type="button"
                variant="outline"
                onClick={() => window.history.back()}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={createEncounter.isPending}>
                {createEncounter.isPending ? "Saving..." : "Save Encounter"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </PermissionGuard>
  );
}
