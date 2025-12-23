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
import { EncounterBasicInfo } from "./EncounterBasicInfo";
import { EncounterClinicalData } from "./EncounterClinicalData";

interface EncounterFormData {
  patientId: string;
  encounterDate: string;
  encounterType: string;
  chiefComplaint: string;
  vitals: {
    temperature: string;
    bloodPressure: string;
    heartRate: string;
    respiratoryRate: string;
    oxygenSaturation: string;
    weight: string;
    height: string;
  };
  symptoms: string;
  assessment: string;
  plan: string;
}

export function EncounterForm() {
  const { user } = usePermission();
  const [formData, setFormData] = useState<EncounterFormData>({
    patientId: "",
    encounterDate: new Date().toISOString().slice(0, 16),
    encounterType: "",
    chiefComplaint: "",
    vitals: {
      temperature: "",
      bloodPressure: "",
      heartRate: "",
      respiratoryRate: "",
      oxygenSaturation: "",
      weight: "",
      height: "",
    },
    symptoms: "",
    assessment: "",
    plan: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (field: string, value: string | object) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // TODO: API call to create encounter
      console.log("Creating clinical encounter:", formData);
      console.log("Created by:", user?.name, "(", user?.role, ")");

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      alert("Clinical encounter created successfully!");

      // Reset form
      setFormData({
        patientId: "",
        encounterDate: new Date().toISOString().slice(0, 16),
        encounterType: "",
        chiefComplaint: "",
        vitals: {
          temperature: "",
          bloodPressure: "",
          heartRate: "",
          respiratoryRate: "",
          oxygenSaturation: "",
          weight: "",
          height: "",
        },
        symptoms: "",
        assessment: "",
        plan: "",
      });
    } catch (error) {
      console.error("Error creating encounter:", error);
      alert("Failed to create encounter. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <PermissionGuard permission="encounters:create">
      <Card>
        <CardHeader>
          <CardTitle>Clinical Encounter</CardTitle>
          <CardDescription>
            Document a clinical encounter with a patient
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <EncounterBasicInfo
              formData={{
                patientId: formData.patientId,
                encounterDate: formData.encounterDate,
                encounterType: formData.encounterType,
                chiefComplaint: formData.chiefComplaint,
              }}
              onChange={handleChange}
            />

            <div className="border-t pt-6">
              <EncounterClinicalData
                formData={{
                  vitals: formData.vitals,
                  symptoms: formData.symptoms,
                  assessment: formData.assessment,
                  plan: formData.plan,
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
                {isSubmitting ? "Saving..." : "Save Encounter"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </PermissionGuard>
  );
}
