import { CheckCircle2, ClipboardList, Flame, Loader2, Mail, Printer, Truck, Zap } from "lucide-react";
import { useState } from "react";

import { FileUploader, type LocalFile } from "@/components/site/FileUploader";
import { TrustBanner } from "@/components/site/SiteFooter";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DatePicker } from "@/components/ui/date-picker";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  CONFIRMATION_COPY,
  SHARED_APPLICANT_FIELDS,
  SPEED_TIERS,
  type ServiceConfig,
  type ServiceField,
  type SpeedTier,
} from "@/data/mock-data";
import { submitServiceRequest, uploadDocuments } from "@/lib/backend-stubs";
import { sendClientIntakeEmail, sendAdminIntakeAlert } from "@/lib/email-service";

function Field({
  field,
  value,
  onChange,
}: {
  field: ServiceField;
  value: string;
  onChange: (v: string) => void;
}) {
  const id = `field-${field.name}`;
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>
        {field.label}
        {field.required && <span className="ml-1 text-destructive">*</span>}
      </Label>
      {field.type === "textarea" ? (
        <Textarea
          id={id}
          rows={4}
          required={field.required}
          placeholder={field.placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      ) : field.type === "select" ? (
        <Select value={value} onValueChange={onChange}>
          <SelectTrigger id={id} className="h-11 w-full">
            <SelectValue placeholder="Select an option" />
          </SelectTrigger>
          <SelectContent>
            {(field.options ?? []).map((opt) => (
              <SelectItem key={opt} value={opt}>
                {opt}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      ) : field.type === "date" ? (
        <DatePicker
          id={id}
          value={value}
          onChange={onChange}
          required={field.required}
          placeholder={field.placeholder || "Select date..."}
        />
      ) : (
        <Input
          id={id}
          type={field.type}
          required={field.required}
          placeholder={field.placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="h-11"
        />
      )}
    </div>
  );
}

const defaultTier: SpeedTier = SPEED_TIERS[0] ?? {
  id: "normal-processing",
  name: "Normal Processing",
  turnaround: "Standard Government Queue",
  description: "Standard government processing with full 27-point document pre-audit and zero-rejection filing. Standard government fee applies.",
};

import { PrintableChecklistModal } from "@/components/site/PrintableChecklistModal";

export function ServiceIntakeForm({ service }: { service: ServiceConfig }) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [files, setFiles] = useState<LocalFile[]>([]);
  const [selectedTier, setSelectedTier] = useState<SpeedTier>(defaultTier);
  const [status, setStatus] = useState<"idle" | "saving" | "done" | "error">("idle");
  const [reference, setReference] = useState("");
  const [showChecklistModal, setShowChecklistModal] = useState(false);

  const set = (name: string, v: string) => setValues((prev) => ({ ...prev, [name]: v }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("saving");
    try {
      await uploadDocuments([]);
      const res = await submitServiceRequest({
        category: "Passport & Visa Services",
        service: service.title,
        fields: {
          ...values,
          speedTier: selectedTier.name,
          shippingMethod: "direct-embassy-dispatch",
        },
        fileNames: files.map((f) => f.name),
      });

      const clientEmail = values["email"] || "";
      if (clientEmail) {
        const emailPayload = {
          clientName: values["fullName"] || "Valued Client",
          clientEmail: clientEmail,
          clientPhone: values["phoneUsa"] || values["phone"] || "",
          serviceTitle: service.title,
          serviceCategory: "Passport & Consular Services",
          trackingId: res.reference,
          details: `Speed Tier: ${selectedTier.name} | Shipping: Direct Embassy Dispatch`,
        };
        sendClientIntakeEmail(emailPayload).catch(() => {});
        sendAdminIntakeAlert(emailPayload).catch(() => {});
      }

      setReference(res.reference);
      setStatus("done");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setStatus("error");
    }
  };

  const handlePrintChecklist = () => {
    setShowChecklistModal(true);
  };

  if (status === "done") {
    return (
      <div className="space-y-6">
        <div className="surface-card p-6 text-center sm:p-10">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-success/10">
            <CheckCircle2 className="h-7 w-7 text-success" />
          </span>
          <h2 className="mt-5 text-2xl font-bold">Request received</h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
            {CONFIRMATION_COPY}
          </p>
          <div className="mx-auto mt-6 inline-flex flex-col gap-1 items-center">
            <span className="rounded-full bg-primary-soft px-4 py-2 text-sm font-semibold text-primary">
              Reference {reference}
            </span>
            <span className="text-xs text-muted-foreground mt-1">
              Selected Speed Tier: <strong>{selectedTier.name}</strong>
            </span>
          </div>
        </div>

        <div className="surface-card overflow-hidden">
          <div className="flex items-center gap-2 border-b border-border bg-muted/50 px-5 py-3 text-sm font-medium text-muted-foreground">
            <Mail className="h-4 w-4" /> Confirmation email preview
          </div>
          <div className="space-y-3 p-5 text-sm">
            <p className="text-muted-foreground">
              <strong className="text-foreground">To:</strong> {values['email'] || "you@example.com"}
            </p>
            <p className="text-muted-foreground">
              <strong className="text-foreground">Subject:</strong> {service.title} request {reference}{" "}
              received
            </p>
            <div className="rounded-lg bg-muted/50 p-4 leading-relaxed text-muted-foreground">
              <p>Hi {values['fullName'] || "there"},</p>
              <p className="mt-3">{CONFIRMATION_COPY}</p>
              <p className="mt-3">— One World Solutions</p>
            </div>
          </div>
        </div>

        <TrustBanner />
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-6">
      {/* 1. Required Document Checklist */}
      <section className="surface-card p-5 sm:p-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="flex items-center gap-2 text-lg font-bold">
              <ClipboardList className="h-5 w-5 text-primary" /> Documents You'll Need
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Prepare these documents for online submission or virtual consultation.
            </p>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handlePrintChecklist}
            className="hidden sm:inline-flex gap-1.5 text-xs"
          >
            <Printer className="h-3.5 w-3.5" /> Print Checklist
          </Button>
        </div>

        <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
          {service.checklist.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 rounded-lg bg-muted/50 px-3 py-2.5 text-sm"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span className="min-w-0">{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 2. Processing Service Type Selector */}
      <section className="surface-card p-5 sm:p-6">
        <div className="flex items-center gap-2 mb-1">
          <Zap className="h-5 w-5 text-accent" />
          <h2 className="text-lg font-bold">Select Processing Service</h2>
        </div>
        <p className="text-sm text-muted-foreground">
          Choose between Normal Processing and Premium Processing. Both services carry different official government processing fees.
        </p>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {SPEED_TIERS.map((tier) => {
            const isSelected = selectedTier.id === tier.id;
            const isPremium = tier.id === "premium-processing";
            return (
              <button
                key={tier.id}
                type="button"
                onClick={() => setSelectedTier(tier)}
                className={`relative flex flex-col justify-between rounded-xl border p-4 text-left transition-all cursor-pointer ${
                  isSelected
                    ? "border-primary bg-primary-soft/60 ring-2 ring-primary/20 shadow-xs"
                    : "border-border bg-background hover:border-muted-foreground/30"
                }`}
              >
                {isPremium && (
                  <span className="mb-2 inline-block self-start rounded bg-primary px-2 py-0.5 text-[10px] font-bold text-primary-foreground uppercase tracking-wide">
                    Priority Handling
                  </span>
                )}
                <div>
                  <div className="font-bold text-base text-foreground">{tier.name}</div>
                  <div className="mt-1 text-xs text-primary font-bold">
                    {isPremium ? "Premium Government & Service Fee" : "Standard Government & Service Fee"}
                  </div>
                  <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                    {tier.description}
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between text-xs font-semibold text-muted-foreground border-t border-border/50 pt-2.5">
                  <span>Queue: <span className="text-foreground">{tier.turnaround}</span></span>
                  <span className="text-[11px] text-primary font-medium">Finalized in Consultation</span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <TrustBanner />

      {/* 3. Applicant Details & Fields */}
      <section className="surface-card p-5 sm:p-6">
        <h2 className="text-lg font-bold">Applicant details</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {SHARED_APPLICANT_FIELDS.map((f) => (
            <Field key={f.name} field={f} value={values[f.name] ?? ""} onChange={(v) => set(f.name, v)} />
          ))}
        </div>

        {service.extraFields.length > 0 && (
          <>
            <div className="mt-8 flex items-center gap-3">
              <h3 className="text-base font-semibold">{service.title} details</h3>
              {service.urgent && <Badge variant="destructive">Urgent</Badge>}
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {service.extraFields.map((f) => (
                <div key={f.name} className={f.type === "textarea" ? "sm:col-span-2" : undefined}>
                  <Field field={f} value={values[f.name] ?? ""} onChange={(v) => set(f.name, v)} />
                </div>
              ))}
            </div>
          </>
        )}

        {/* Direct Embassy Delivery Note */}
        <div className="mt-8 rounded-2xl border border-blue-100 bg-blue-50/60 p-4 text-xs flex items-center gap-3">
          <Truck className="h-5 w-5 text-primary shrink-0" />
          <p className="text-slate-700 leading-relaxed font-medium">
            <strong>Direct Embassy Delivery Notice:</strong> Completed passport &amp; visa documents are dispatched directly to your registered address by the official embassy / consulate courier.
          </p>
        </div>

        {/* 5. Document Upload */}
        <div className="mt-8">
          <h3 className="text-base font-semibold">Upload supporting documents</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Optional now — we'll confirm the exact documents after reviewing your request.
          </p>
          <div className="mt-4">
            <FileUploader files={files} onChange={setFiles} />
          </div>
        </div>

        {status === "error" && (
          <p className="mt-5 rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">
            We couldn't submit your request. Please try again.
          </p>
        )}

        <Button type="submit" className="mt-8 h-12 w-full text-base font-bold" disabled={status === "saving"}>
          {status === "saving" && <Loader2 className="h-4 w-4 animate-spin" />}
          Submit request ({selectedTier.name})
        </Button>
      </section>

      <PrintableChecklistModal
        open={showChecklistModal}
        onOpenChange={setShowChecklistModal}
        serviceTitle={service.title}
        checklistItems={service.checklist}
        applicantInfo={{
          ...(values["fullName"] ? { name: values["fullName"] } : {}),
          ...(values["email"] ? { email: values["email"] } : {}),
          ...(values["phoneUsa"] || values["phone"] ? { phone: values["phoneUsa"] || values["phone"] } : {}),
          speedTier: selectedTier.name,
        }}
      />
    </form>
  );
}
