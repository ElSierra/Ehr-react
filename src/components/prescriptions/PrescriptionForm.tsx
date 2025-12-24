import { Pill } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { PermissionGuard } from "@/components/permissions/PermissionGuard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { usePermission } from "@/hooks/usePermission";
import {
  useGetPatients,
  useGetPatientRecords,
  useCreatePrescription,
} from "@/lib/queries";
import { PrescriptionBasicInfo } from "./PrescriptionBasicInfo";
import { PrescriptionDetails } from "./PrescriptionDetails";

interface PrescriptionFormData {
  patientId: string;
  encounterId: string;
  drugName: string;
  dosage: string;
  frequency: string;
  route: string;
  duration: string;
  quantity: string;
  refills: string;
  instructions: string;
  indication: string;
}

export function PrescriptionForm() {
  const { user, hasPermission } = usePermission();

  const canView = hasPermission("prescription:view");
  const canCreate = hasPermission("prescription:create");

  // Fetch patients list
  const { data: patientsData, isLoading: isLoadingPatients } = useGetPatients();
  const patients = patientsData?.data?.patients || [];

  // Create prescription mutation
  const createPrescription = useCreatePrescription();

  const [formData, setFormData] = useState<PrescriptionFormData>({
    patientId: "",
    encounterId: "",
    drugName: "",
    dosage: "",
    frequency: "",
    route: "",
    duration: "",
    quantity: "",
    refills: "0",
    instructions: "",
    indication: "",
  });

  // Fetch patient records when a patient is selected
  const { data: patientRecords, isLoading: isLoadingRecords } =
    useGetPatientRecords(formData.patientId);

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (field: string, value: string) => {
    // If patient changes, reset encounter
    if (field === "patientId") {
      setFormData((prev) => ({ ...prev, [field]: value, encounterId: "" }));
    } else {
      setFormData((prev) => ({ ...prev, [field]: value }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!canCreate) {
      toast.error("You do not have permission to create prescriptions");
      return;
    }

    if (
      !formData.encounterId ||
      !formData.drugName ||
      !formData.dosage ||
      !formData.frequency ||
      !formData.duration
    ) {
      toast.error("Please fill in all required fields");
      return;
    }

    setIsSubmitting(true);

    try {
      await createPrescription.mutateAsync({
        encounterId: formData.encounterId,
        drugName: formData.drugName,
        dosage: formData.dosage,
        frequency: formData.frequency,
        duration: formData.duration,
      });

      toast.success("Prescription created successfully!");

      // Reset form
      setFormData({
        patientId: "",
        encounterId: "",
        drugName: "",
        dosage: "",
        frequency: "",
        route: "",
        duration: "",
        quantity: "",
        refills: "0",
        instructions: "",
        indication: "",
      });
    } catch (error) {
      console.error("Error creating prescription:", error);
      toast.error("Failed to create prescription. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <>
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Pill className="h-6 w-6 text-primary" />
                <div>
                  <CardTitle>New Prescription</CardTitle>
                  <CardDescription>
                    {canCreate
                      ? "Create a new prescription for a patient"
                      : "View-only mode"}
                  </CardDescription>
                </div>
              </div>
              <div className="flex gap-2">
                {canView && (
                  <Badge variant="outline" className="bg-blue-50">
                    Can View
                  </Badge>
                )}
                {canCreate && (
                  <Badge variant="outline" className="bg-green-50">
                    Can Create
                  </Badge>
                )}
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <PrescriptionBasicInfo
                formData={{
                  patientId: formData.patientId,
                  encounterId: formData.encounterId,
                  drugName: formData.drugName,
                  dosage: formData.dosage,
                  frequency: formData.frequency,
                  duration: formData.duration,
                }}
                onChange={handleChange}
                patients={patients}
                patientRecords={patientRecords}
                isLoadingPatients={isLoadingPatients}
                isLoadingRecords={isLoadingRecords}
              />

              <div className="border-t pt-6"></div>

              <div className="flex justify-end gap-4 pt-6 border-t">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => window.history.back()}
                >
                  Cancel
                </Button>
                <PermissionGuard permission="prescription:create">
                  <Button type="submit" disabled={isSubmitting}>
                    {isSubmitting ? "Creating..." : "Create Prescription"}
                  </Button>
                </PermissionGuard>
              </div>
            </form>
          </CardContent>
        </Card>
      </>
      <PermissionGuard
        permission={["prescription:view"]}
        fallback={
          <Card>
            <CardContent className="pt-6">
              <div className="text-center text-gray-500">
                You do not have permission to view or create prescriptions.
              </div>
            </CardContent>
          </Card>
        }
      >
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Pill className="h-6 w-6 text-primary" />
                <div>
                  <CardTitle>View All Prescriptions</CardTitle>
                  <CardDescription>
                    View prescriptions for the selected patient
                  </CardDescription>
                </div>
              </div>
              <div className="flex gap-2">
                {canView && (
                  <Badge variant="outline" className="bg-blue-50">
                    Can View
                  </Badge>
                )}
                {canCreate && (
                  <Badge variant="outline" className="bg-green-50">
                    Can Create
                  </Badge>
                )}
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <PrescriptionDetails patientId={formData.patientId} />
          </CardContent>
        </Card>
      </PermissionGuard>
    </>
  );
}
