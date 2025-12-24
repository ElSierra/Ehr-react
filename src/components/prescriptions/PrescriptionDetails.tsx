import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  useGetPatientRecords,
  type Encounter,
  type Prescription,
} from "@/lib/queries";
import { Loader2 } from "lucide-react";

interface PrescriptionDetailsProps {
  patientId: string;
}

interface PrescriptionWithDetails extends Prescription {
  encounterDate: string;
  clinicianRole: string;
  encounterNotes: string;
}

export function PrescriptionDetails({ patientId }: PrescriptionDetailsProps) {
  const {
    data: patientRecords,
    isLoading,
    error,
  } = useGetPatientRecords(patientId);

  const encounters = patientRecords?.data?.encounters || [];
  const prescriptions = encounters
    .filter((encounter: Encounter) => encounter.prescription)
    .map((encounter: Encounter) => ({
      ...encounter.prescription!,
      encounterDate: encounter.encounterCreatedAt,
      clinicianRole: encounter.clinicianRole,
      encounterNotes: encounter.notes,
    }));

  if (!patientId) {
    return (
      <div className="space-y-4">
        <h3 className="text-lg font-medium">Patient Prescriptions</h3>
        <p className="text-sm text-muted-foreground">
          Select a patient to view their prescriptions
        </p>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="space-y-4">
        <h3 className="text-lg font-medium">Patient Prescriptions</h3>
        <div className="flex items-center justify-center p-8">
          <Loader2 className="h-6 w-6 animate-spin text-primary" />
          <span className="ml-2 text-sm text-muted-foreground">
            Loading prescriptions...
          </span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-4">
        <h3 className="text-lg font-medium">Patient Prescriptions</h3>
        <p className="text-sm text-destructive">
          Error loading prescriptions. Please try again.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-medium">Patient Prescriptions</h3>

      {prescriptions.length === 0 ? (
        <p className="text-sm text-muted-foreground">
          No prescriptions found for this patient
        </p>
      ) : (
        <div className="grid gap-4">
          {prescriptions.map(
            (prescription: PrescriptionWithDetails, index: number) => (
              <Card key={prescription.prescriptionId || index}>
                <CardHeader>
                  <CardTitle className="text-base">
                    {prescription.drugName}
                  </CardTitle>
                  <CardDescription>
                    Prescribed on{" "}
                    {new Date(prescription.encounterDate).toLocaleDateString()}{" "}
                    by {prescription.clinicianRole}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="font-medium">Dosage:</span>{" "}
                      {prescription.dosage}
                    </div>
                    <div>
                      <span className="font-medium">Frequency:</span>{" "}
                      {prescription.frequency}
                    </div>
                    <div>
                      <span className="font-medium">Duration:</span>{" "}
                      {prescription.duration}
                    </div>
                    <div>
                      <span className="font-medium">Prescribed by:</span>{" "}
                      {prescription.createdByEmail}
                    </div>
                  </div>
                  {prescription.encounterNotes && (
                    <div className="pt-2 border-t">
                      <p className="text-xs font-medium text-muted-foreground mb-1">
                        Encounter Notes:
                      </p>
                      <p className="text-sm">{prescription.encounterNotes}</p>
                    </div>
                  )}
                  <div className="pt-2 border-t text-xs text-muted-foreground">
                    Created: {new Date(prescription.createdAt).toLocaleString()}
                    {prescription.updatedAt !== prescription.createdAt && (
                      <>
                        {" "}
                        • Updated:{" "}
                        {new Date(prescription.updatedAt).toLocaleString()}
                      </>
                    )}
                  </div>
                </CardContent>
              </Card>
            )
          )}
        </div>
      )}
    </div>
  );
}
