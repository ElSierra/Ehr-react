import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface EncounterClinicalDataProps {
  formData: {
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
  };
  onChange: (field: string, value: string | object) => void;
}

export function EncounterClinicalData({
  formData,
  onChange,
}: EncounterClinicalDataProps) {
  const handleVitalChange = (field: string, value: string) => {
    onChange("vitals", {
      ...formData.vitals,
      [field]: value,
    });
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-medium">Clinical Data</h3>

      {/* Vitals */}
      <div>
        <Label className="text-base">Vital Signs</Label>
        <div className="grid grid-cols-3 gap-4 mt-2">
          <div>
            <Label htmlFor="temperature" className="text-xs">
              Temperature (°F)
            </Label>
            <Input
              id="temperature"
              type="number"
              step="0.1"
              value={formData.vitals.temperature}
              onChange={(e) => handleVitalChange("temperature", e.target.value)}
              placeholder="98.6"
            />
          </div>

          <div>
            <Label htmlFor="bloodPressure" className="text-xs">
              Blood Pressure
            </Label>
            <Input
              id="bloodPressure"
              value={formData.vitals.bloodPressure}
              onChange={(e) =>
                handleVitalChange("bloodPressure", e.target.value)
              }
              placeholder="120/80"
            />
          </div>

          <div>
            <Label htmlFor="heartRate" className="text-xs">
              Heart Rate (bpm)
            </Label>
            <Input
              id="heartRate"
              type="number"
              value={formData.vitals.heartRate}
              onChange={(e) => handleVitalChange("heartRate", e.target.value)}
              placeholder="72"
            />
          </div>

          <div>
            <Label htmlFor="respiratoryRate" className="text-xs">
              Respiratory Rate
            </Label>
            <Input
              id="respiratoryRate"
              type="number"
              value={formData.vitals.respiratoryRate}
              onChange={(e) =>
                handleVitalChange("respiratoryRate", e.target.value)
              }
              placeholder="16"
            />
          </div>

          <div>
            <Label htmlFor="oxygenSaturation" className="text-xs">
              O2 Saturation (%)
            </Label>
            <Input
              id="oxygenSaturation"
              type="number"
              value={formData.vitals.oxygenSaturation}
              onChange={(e) =>
                handleVitalChange("oxygenSaturation", e.target.value)
              }
              placeholder="98"
            />
          </div>

          <div>
            <Label htmlFor="weight" className="text-xs">
              Weight (lbs)
            </Label>
            <Input
              id="weight"
              type="number"
              step="0.1"
              value={formData.vitals.weight}
              onChange={(e) => handleVitalChange("weight", e.target.value)}
              placeholder="150"
            />
          </div>
        </div>
      </div>

      {/* SOAP Notes */}
      <div>
        <Label htmlFor="symptoms">Subjective (Symptoms)</Label>
        <Textarea
          id="symptoms"
          value={formData.symptoms}
          onChange={(e) => onChange("symptoms", e.target.value)}
          placeholder="Patient reported symptoms, history of present illness..."
          rows={3}
        />
      </div>

      <div>
        <Label htmlFor="assessment">Assessment & Diagnosis</Label>
        <Textarea
          id="assessment"
          value={formData.assessment}
          onChange={(e) => onChange("assessment", e.target.value)}
          placeholder="Clinical assessment, differential diagnosis, final diagnosis..."
          rows={3}
        />
      </div>

      <div>
        <Label htmlFor="plan">Treatment Plan</Label>
        <Textarea
          id="plan"
          value={formData.plan}
          onChange={(e) => onChange("plan", e.target.value)}
          placeholder="Treatment recommendations, medications, follow-up instructions..."
          rows={3}
        />
      </div>
    </div>
  );
}
