import { useState } from "react";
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
import { PrescriptionBasicInfo } from "./PrescriptionBasicInfo";
import { PrescriptionDetails } from "./PrescriptionDetails";

interface PrescriptionFormData {
  patientId: string;
  encounterId: string;
  medicationName: string;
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
  const canCreate = hasPermission("prescription:create");
  const canView = hasPermission("prescription:view");

  const [formData, setFormData] = useState<PrescriptionFormData>({
    patientId: "",
    encounterId: "",
    medicationName: "",
    dosage: "",
    frequency: "",
    route: "",
    duration: "",
    quantity: "",
    refills: "0",
    instructions: "",
    indication: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!canCreate) {
      alert("You do not have permission to create prescriptions");
      return;
    }

    setIsSubmitting(true);

    try {
      // TODO: API call to create prescription
      console.log("Creating prescription:", formData);
      console.log("Prescribed by:", user?.name, "(", user?.role, ")");

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      alert("Prescription created successfully!");

      // Reset form
      setFormData({
        patientId: "",
        encounterId: "",
        medicationName: "",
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
      alert("Failed to create prescription. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <PermissionGuard
      permission={["prescription:create", "prescription:view"]}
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
            <div>
              <CardTitle>New Prescription</CardTitle>
              <CardDescription>
                {canCreate
                  ? "Create a new prescription for a patient"
                  : "View-only mode"}
              </CardDescription>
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
                medicationName: formData.medicationName,
                dosage: formData.dosage,
                frequency: formData.frequency,
              }}
              onChange={handleChange}
            />

            <div className="border-t pt-6">
              <PrescriptionDetails
                formData={{
                  route: formData.route,
                  duration: formData.duration,
                  quantity: formData.quantity,
                  refills: formData.refills,
                  instructions: formData.instructions,
                  indication: formData.indication,
                }}
                onChange={handleChange}
              />
            </div>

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
    </PermissionGuard>
  );
}
