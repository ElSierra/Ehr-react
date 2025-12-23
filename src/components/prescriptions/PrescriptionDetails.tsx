import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface PrescriptionDetailsProps {
  formData: {
    route: string;
    duration: string;
    quantity: string;
    refills: string;
    instructions: string;
    indication: string;
  };
  onChange: (field: string, value: string) => void;
}

export function PrescriptionDetails({
  formData,
  onChange,
}: PrescriptionDetailsProps) {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-medium">Additional Details</h3>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="route">Route of Administration *</Label>
          <select
            id="route"
            value={formData.route}
            onChange={(e) => onChange("route", e.target.value)}
            className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            required
          >
            <option value="">Select route</option>
            <option value="oral">Oral</option>
            <option value="sublingual">Sublingual</option>
            <option value="topical">Topical</option>
            <option value="injection">Injection</option>
            <option value="intravenous">Intravenous</option>
            <option value="intramuscular">Intramuscular</option>
            <option value="subcutaneous">Subcutaneous</option>
            <option value="inhalation">Inhalation</option>
            <option value="rectal">Rectal</option>
            <option value="ophthalmic">Ophthalmic (Eye)</option>
            <option value="otic">Otic (Ear)</option>
          </select>
        </div>

        <div>
          <Label htmlFor="duration">Duration *</Label>
          <Input
            id="duration"
            value={formData.duration}
            onChange={(e) => onChange("duration", e.target.value)}
            placeholder="e.g., 7 days, 30 days, ongoing"
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="quantity">Quantity *</Label>
          <Input
            id="quantity"
            type="number"
            value={formData.quantity}
            onChange={(e) => onChange("quantity", e.target.value)}
            placeholder="Number of units"
            required
          />
        </div>

        <div>
          <Label htmlFor="refills">Refills Allowed *</Label>
          <Input
            id="refills"
            type="number"
            min="0"
            value={formData.refills}
            onChange={(e) => onChange("refills", e.target.value)}
            placeholder="0"
            required
          />
        </div>
      </div>

      <div>
        <Label htmlFor="indication">Indication (Reason for Prescription)</Label>
        <Input
          id="indication"
          value={formData.indication}
          onChange={(e) => onChange("indication", e.target.value)}
          placeholder="e.g., Hypertension, Type 2 Diabetes, Bacterial infection"
        />
      </div>

      <div>
        <Label htmlFor="instructions">Special Instructions</Label>
        <Textarea
          id="instructions"
          value={formData.instructions}
          onChange={(e) => onChange("instructions", e.target.value)}
          placeholder="e.g., Take with food, Avoid alcohol, Take at bedtime..."
          rows={3}
        />
      </div>
    </div>
  );
}
