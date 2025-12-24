import { UserPlus } from "lucide-react";
import { useState } from "react";
import { PermissionGuard } from "@/components/permissions/PermissionGuard";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { usePermission } from "@/hooks/usePermission";
import { useCreatePatient } from "@/lib/queries";
import { PatientBasicInfo } from "./PatientBasicInfo";
import { toast } from "sonner";

interface PatientFormData {
  fullName: string;
  dob: string;
  gender: string;
  phone: string;
}

export function PatientRegistration() {
  const { user } = usePermission();
  const createPatient = useCreatePatient();
  const [formData, setFormData] = useState<PatientFormData>({
    fullName: "",
    dob: "",
    gender: "",
    phone: "",
  });

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await createPatient.mutateAsync(formData);

      toast.success("Patient registered successfully!");

      // Reset form
      setFormData({
        fullName: "",
        dob: "",
        gender: "",
        phone: "",
      });
    } catch (error) {
      console.error("Error registering patient:", error);
      toast.error("Failed to register patient. Please try again.");
    }
  };

  return (
    <PermissionGuard permission="patients:create">
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <UserPlus className="h-6 w-6 text-primary" />
            <div>
              <CardTitle>Patient Registration</CardTitle>
              <CardDescription>
                Register a new patient in the system
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <PatientBasicInfo
              formData={{
                fullName: formData.fullName,
                dob: formData.dob,
                gender: formData.gender,
                phone: formData.phone,
              }}
              onChange={handleChange}
            />

            <div className="flex justify-end gap-4 pt-6 border-t">
              <Button
                type="button"
                variant="outline"
                onClick={() => window.history.back()}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={createPatient.isPending}>
                {createPatient.isPending
                  ? "Registering..."
                  : "Register Patient"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </PermissionGuard>
  );
}
