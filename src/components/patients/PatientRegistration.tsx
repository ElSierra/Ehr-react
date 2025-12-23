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
import { PatientBasicInfo } from "./PatientBasicInfo";
import { PatientContactInfo } from "./PatientContactInfo";
import { PatientMedicalInfo } from "./PatientMedicalInfo";

interface PatientFormData {
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  gender: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  bloodType: string;
  allergies: string;
  medicalHistory: string;
  emergencyContact: string;
  emergencyPhone: string;
}

export function PatientRegistration() {
  const { user } = usePermission();
  const [formData, setFormData] = useState<PatientFormData>({
    firstName: "",
    lastName: "",
    dateOfBirth: "",
    gender: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zipCode: "",
    bloodType: "",
    allergies: "",
    medicalHistory: "",
    emergencyContact: "",
    emergencyPhone: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // TODO: API call to register patient
      console.log("Registering patient:", formData);
      console.log("Created by:", user?.name, "(", user?.role, ")");

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      alert("Patient registered successfully!");

      // Reset form
      setFormData({
        firstName: "",
        lastName: "",
        dateOfBirth: "",
        gender: "",
        email: "",
        phone: "",
        address: "",
        city: "",
        state: "",
        zipCode: "",
        bloodType: "",
        allergies: "",
        medicalHistory: "",
        emergencyContact: "",
        emergencyPhone: "",
      });
    } catch (error) {
      console.error("Error registering patient:", error);
      alert("Failed to register patient. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <PermissionGuard permission="patients:create">
      <Card>
        <CardHeader>
          <CardTitle>Patient Registration</CardTitle>
          <CardDescription>
            Register a new patient in the system
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <PatientBasicInfo
              formData={{
                firstName: formData.firstName,
                lastName: formData.lastName,
                dateOfBirth: formData.dateOfBirth,
                gender: formData.gender,
              }}
              onChange={handleChange}
            />

            <div className="border-t pt-6">
              <PatientContactInfo
                formData={{
                  email: formData.email,
                  phone: formData.phone,
                  address: formData.address,
                  city: formData.city,
                  state: formData.state,
                  zipCode: formData.zipCode,
                }}
                onChange={handleChange}
              />
            </div>

            <div className="border-t pt-6">
              <PatientMedicalInfo
                formData={{
                  bloodType: formData.bloodType,
                  allergies: formData.allergies,
                  medicalHistory: formData.medicalHistory,
                  emergencyContact: formData.emergencyContact,
                  emergencyPhone: formData.emergencyPhone,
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
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Registering..." : "Register Patient"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </PermissionGuard>
  );
}
