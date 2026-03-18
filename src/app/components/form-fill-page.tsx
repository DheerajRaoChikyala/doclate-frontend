import { useState } from "react";
import { useParams, useNavigate } from "react-router";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  AlertCircle,
  Building2,
  Users,
  Table,
  Calculator,
  Landmark,
  Eye,
  BadgeCheck,
  Sparkles,
  Plus,
  Trash2,
} from "lucide-react";
import { Button } from "./ui/button";
import { templates } from "../data/mock-data";
import { useAppState } from "../data/app-context";
import { toast } from "sonner";

const steps = [
  { id: "header", label: "Header", icon: Building2 },
  { id: "party", label: "Party Details", icon: Users },
  { id: "items", label: "Line Items", icon: Table },
  { id: "totals", label: "Totals", icon: Calculator },
  { id: "bank", label: "Bank Details", icon: Landmark },
  { id: "review", label: "Review", icon: Eye },
];

interface LineItem {
  id: string;
  description: string;
  hsn: string;
  qty: string;
  rate: string;
}

export function FormFillPage() {
  const { templateId } = useParams();
  const navigate = useNavigate();
  const { createDocumentFromTemplate, issueDocument } = useAppState();
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<Record<string, string>>({
    companyName: "Aiyug Corp Private Limited",
    gstin: "29AABCU9603R1ZM",
    cin: "U72200KA2024PTC012345",
    address: "123 Tech Park, Bengaluru, Karnataka 560001",
  });
  const [lineItems, setLineItems] = useState<LineItem[]>([
    { id: "li1", description: "", hsn: "", qty: "1", rate: "" },
  ]);

  const template = templates.find((t) => t.id === templateId);
  const templateName = template?.name || "New Doclate";
  const filledCount = Object.values(formData).filter(Boolean).length;

  const handleFieldChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleAutoFill = () => {
    setFormData((prev) => ({
      ...prev,
      companyName: "Aiyug Corp Private Limited",
      gstin: "29AABCU9603R1ZM",
      cin: "U72200KA2024PTC012345",
      address: "123 Tech Park, Bengaluru, Karnataka 560001",
      invoiceNo: `INV-2026-${String(Math.floor(Math.random() * 900) + 100).padStart(4, "0")}`,
      invoiceDate: new Date().toISOString().split("T")[0],
      accountName: "Aiyug Corp Private Limited",
      accountNo: "1234567890",
      ifsc: "HDFC0001234",
      bankName: "HDFC Bank, Koramangala Branch",
    }));
    toast.success("Auto-filled from company profile", { description: "Company details, invoice number, and bank details populated" });
  };

  const addLineItem = () => {
    setLineItems((prev) => [...prev, { id: `li-${Date.now()}`, description: "", hsn: "", qty: "1", rate: "" }]);
    toast.success("Line item added");
  };

  const removeLineItem = (id: string) => {
    if (lineItems.length <= 1) {
      toast.error("Cannot remove", { description: "At least one line item is required" });
      return;
    }
    setLineItems((prev) => prev.filter((li) => li.id !== id));
  };

  const updateLineItem = (id: string, field: keyof LineItem, value: string) => {
    setLineItems((prev) => prev.map((li) => li.id === id ? { ...li, [field]: value } : li));
  };

  const handleIssue = () => {
    const docTitle = `${templateName} - ${formData.clientName || "New Client"}`;
    const docId = createDocumentFromTemplate(templateId || "t1", docTitle);
    issueDocument(docId);
    navigate(`/documents/${docId}`);
  };

  const handleOpenInEditor = () => {
    const docTitle = `${templateName} - ${formData.clientName || "New Client"}`;
    const docId = createDocumentFromTemplate(templateId || "t1", docTitle);
    navigate(`/editor/${docId}`);
  };

  return (
    <div className="flex flex-col h-full bg-[#f8f9fb]">
      {/* Top Bar */}
      <div className="bg-white border-b border-gray-200 px-4 lg:px-6 py-3 shrink-0">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <button onClick={() => navigate(-1)} className="p-1.5 hover:bg-gray-100 rounded-lg">
              <ArrowLeft className="w-4 h-4 text-gray-500" />
            </button>
            <div>
              <h1 className="text-[15px] text-gray-900" style={{ fontWeight: 600 }}>{templateName}</h1>
              <p className="text-[11px] text-muted-foreground">Form-fill mode · {filledCount}/17 fields completed</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="text-[11px] gap-1.5" onClick={handleAutoFill}>
              <Sparkles className="w-3 h-3 text-amber-500" />
              Auto-fill from profile
            </Button>
            <span className="text-[11px] text-emerald-600 flex items-center gap-1">
              <Check className="w-3 h-3" />
              Saved
            </span>
          </div>
        </div>

        {/* Stepper */}
        <div className="flex items-center gap-1 overflow-x-auto pb-1">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            const isActive = idx === currentStep;
            const isCompleted = idx < currentStep;
            return (
              <button
                key={step.id}
                onClick={() => setCurrentStep(idx)}
                className="flex items-center gap-1.5 shrink-0"
              >
                <div
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] transition-all ${
                    isActive
                      ? "bg-[#030213] text-white"
                      : isCompleted
                      ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                      : "bg-gray-100 text-gray-500"
                  }`}
                  style={{ fontWeight: isActive ? 500 : 400 }}
                >
                  {isCompleted ? (
                    <Check className="w-3 h-3" />
                  ) : (
                    <Icon className="w-3 h-3" />
                  )}
                  <span className="hidden sm:inline">{step.label}</span>
                  <span className="sm:hidden">{idx + 1}</span>
                </div>
                {idx < steps.length - 1 && (
                  <div className={`w-4 h-px ${isCompleted ? "bg-emerald-300" : "bg-gray-200"}`} />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Form Content */}
      <div className="flex-1 overflow-y-auto p-4 lg:p-8">
        <div className="max-w-[700px] mx-auto">
          {currentStep === 0 && (
            <FormSection title="Company / Issuer Details" description="These details appear on the Doclate header.">
              <FormField label="Company Legal Name" required value={formData.companyName} onChange={(v) => handleFieldChange("companyName", v)} hint="Auto-filled from company profile" />
              <FormField label="GSTIN" required value={formData.gstin} onChange={(v) => handleFieldChange("gstin", v)} pattern="15-character alphanumeric" />
              <FormField label="CIN" value={formData.cin} onChange={(v) => handleFieldChange("cin", v)} />
              <FormField label="Address" required value={formData.address} onChange={(v) => handleFieldChange("address", v)} multiline />
              <FormField label="Invoice Number" required value={formData.invoiceNo || ""} onChange={(v) => handleFieldChange("invoiceNo", v)} placeholder="e.g., INV-2026-0042" />
              <FormField label="Invoice Date" required value={formData.invoiceDate || ""} onChange={(v) => handleFieldChange("invoiceDate", v)} type="date" />
            </FormSection>
          )}

          {currentStep === 1 && (
            <FormSection title="Party Details" description="Recipient / client information for this document.">
              <FormField label="Client Name" required value={formData.clientName || ""} onChange={(v) => handleFieldChange("clientName", v)} placeholder="e.g., Webcraft Solutions Pvt Ltd" />
              <FormField label="Client GSTIN" required value={formData.clientGstin || ""} onChange={(v) => handleFieldChange("clientGstin", v)} pattern="15-character alphanumeric" />
              <FormField label="Client Address" required value={formData.clientAddress || ""} onChange={(v) => handleFieldChange("clientAddress", v)} multiline />
              <FormField label="Place of Supply" required value={formData.placeOfSupply || ""} onChange={(v) => handleFieldChange("placeOfSupply", v)} placeholder="e.g., Maharashtra (27)" />
            </FormSection>
          )}

          {currentStep === 2 && (
            <FormSection title="Line Items" description="Add items, services, and their HSN/SAC codes.">
              <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                <table className="w-full text-[12px]">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-200">
                      <th className="text-left px-3 py-2 text-[10px] text-muted-foreground" style={{ fontWeight: 600 }}>Description</th>
                      <th className="text-left px-3 py-2 text-[10px] text-muted-foreground" style={{ fontWeight: 600 }}>HSN/SAC</th>
                      <th className="text-right px-3 py-2 text-[10px] text-muted-foreground" style={{ fontWeight: 600 }}>Qty</th>
                      <th className="text-right px-3 py-2 text-[10px] text-muted-foreground" style={{ fontWeight: 600 }}>Rate (₹)</th>
                      <th className="w-8"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {lineItems.map((li, idx) => (
                      <tr key={li.id} className="border-b border-gray-100">
                        <td className="px-3 py-2">
                          <input
                            className="w-full h-7 px-2 bg-gray-50 rounded border border-gray-200 text-[11px] outline-none focus:ring-1 focus:ring-[#030213]/20"
                            placeholder="Service description"
                            value={li.description}
                            onChange={(e) => updateLineItem(li.id, "description", e.target.value)}
                          />
                        </td>
                        <td className="px-3 py-2">
                          <input
                            className="w-full h-7 px-2 bg-gray-50 rounded border border-gray-200 text-[11px] outline-none focus:ring-1 focus:ring-[#030213]/20"
                            placeholder="998314"
                            value={li.hsn}
                            onChange={(e) => updateLineItem(li.id, "hsn", e.target.value)}
                          />
                        </td>
                        <td className="px-3 py-2">
                          <input
                            className="w-16 h-7 px-2 bg-gray-50 rounded border border-gray-200 text-[11px] outline-none text-right focus:ring-1 focus:ring-[#030213]/20"
                            placeholder="1"
                            value={li.qty}
                            onChange={(e) => updateLineItem(li.id, "qty", e.target.value)}
                          />
                        </td>
                        <td className="px-3 py-2">
                          <input
                            className="w-24 h-7 px-2 bg-gray-50 rounded border border-gray-200 text-[11px] outline-none text-right focus:ring-1 focus:ring-[#030213]/20"
                            placeholder="0.00"
                            value={li.rate}
                            onChange={(e) => updateLineItem(li.id, "rate", e.target.value)}
                          />
                        </td>
                        <td className="px-1 py-2">
                          <button
                            onClick={() => removeLineItem(li.id)}
                            className="p-1 hover:bg-red-50 rounded text-gray-400 hover:text-red-500 transition-colors"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <Button variant="outline" size="sm" className="mt-3 text-[11px]" onClick={addLineItem}>
                <Plus className="w-3 h-3" />
                Add line item
              </Button>
            </FormSection>
          )}

          {currentStep === 3 && (
            <FormSection title="Tax & Totals" description="Tax rates and total computation.">
              <FormField label="Tax Type" required value={formData.taxType || ""} onChange={(v) => handleFieldChange("taxType", v)} placeholder="IGST / CGST+SGST" />
              <FormField label="Tax Rate (%)" required value={formData.taxRate || ""} onChange={(v) => handleFieldChange("taxRate", v)} placeholder="18" />
              <FormField label="Reverse Charge" value={formData.reverseCharge || ""} onChange={(v) => handleFieldChange("reverseCharge", v)} placeholder="Yes / No" />
            </FormSection>
          )}

          {currentStep === 4 && (
            <FormSection title="Bank Details" description="Payment information for the document.">
              <FormField label="Account Name" value={formData.accountName || ""} onChange={(v) => handleFieldChange("accountName", v)} placeholder="Aiyug Corp Private Limited" />
              <FormField label="Account Number" value={formData.accountNo || ""} onChange={(v) => handleFieldChange("accountNo", v)} placeholder="1234567890" />
              <FormField label="IFSC Code" value={formData.ifsc || ""} onChange={(v) => handleFieldChange("ifsc", v)} placeholder="HDFC0001234" />
              <FormField label="Bank Name" value={formData.bankName || ""} onChange={(v) => handleFieldChange("bankName", v)} placeholder="HDFC Bank" />
            </FormSection>
          )}

          {currentStep === 5 && (
            <FormSection title="Review & Preview" description="Check all details before issuing.">
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-4">
                <div className="flex items-center gap-2 mb-2">
                  <AlertCircle className="w-4 h-4 text-amber-600" />
                  <p className="text-[12px] text-amber-800" style={{ fontWeight: 500 }}>Issuing locks this version for signing and verification.</p>
                </div>
                <p className="text-[11px] text-amber-700">
                  If you need changes later, create a new version.
                </p>
              </div>

              <div className="bg-white rounded-xl border border-gray-200 p-4 space-y-3">
                {Object.entries(formData).filter(([_, v]) => v).map(([key, value]) => (
                  <div key={key} className="flex items-center justify-between py-1">
                    <span className="text-[12px] text-muted-foreground capitalize">{key.replace(/([A-Z])/g, " $1")}</span>
                    <span className="text-[12px] text-gray-900" style={{ fontWeight: 500 }}>{value}</span>
                  </div>
                ))}
                {lineItems.filter(li => li.description).length > 0 && (
                  <div className="pt-2 border-t border-gray-100">
                    <p className="text-[11px] text-muted-foreground mb-1">Line Items</p>
                    {lineItems.filter(li => li.description).map((li, i) => (
                      <p key={li.id} className="text-[12px] text-gray-900">
                        {i + 1}. {li.description} {li.rate ? `— ₹${li.rate}` : ""}
                      </p>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex gap-2 mt-4">
                <Button className="flex-1 text-[12px]" onClick={handleIssue}>
                  <BadgeCheck className="w-3.5 h-3.5" />
                  Issue Doclate
                </Button>
                <Button variant="outline" className="text-[12px]" onClick={handleOpenInEditor}>
                  Open in editor
                </Button>
              </div>
            </FormSection>
          )}

          {/* Navigation */}
          <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-200">
            <Button
              variant="outline"
              size="sm"
              className="text-[12px]"
              disabled={currentStep === 0}
              onClick={() => setCurrentStep((s) => Math.max(0, s - 1))}
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Previous
            </Button>
            {currentStep < steps.length - 1 ? (
              <Button
                size="sm"
                className="text-[12px]"
                onClick={() => setCurrentStep((s) => Math.min(steps.length - 1, s + 1))}
              >
                Next
                <ArrowRight className="w-3.5 h-3.5" />
              </Button>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}

function FormSection({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h2 className="text-[16px] text-gray-900 mb-1" style={{ fontWeight: 600 }}>{title}</h2>
      <p className="text-[12px] text-muted-foreground mb-5">{description}</p>
      <div className="space-y-4">{children}</div>
    </div>
  );
}

function FormField({
  label,
  required,
  value,
  onChange,
  placeholder,
  hint,
  pattern,
  multiline,
  type = "text",
}: {
  label: string;
  required?: boolean;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  hint?: string;
  pattern?: string;
  multiline?: boolean;
  type?: string;
}) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4">
      <div className="flex items-center gap-1.5 mb-2">
        <label className="text-[12px] text-gray-900" style={{ fontWeight: 500 }}>{label}</label>
        {required && <span className="text-red-500 text-[11px]">*</span>}
        {pattern && <span className="text-[10px] text-muted-foreground ml-auto">({pattern})</span>}
      </div>
      {hint && <p className="text-[10px] text-emerald-600 mb-2">{hint}</p>}
      {multiline ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full h-20 px-3 py-2 bg-[#f8f9fb] rounded-lg text-[12px] border border-gray-200 outline-none focus:ring-2 focus:ring-[#030213]/10 resize-none"
        />
      ) : (
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full h-9 px-3 bg-[#f8f9fb] rounded-lg text-[12px] border border-gray-200 outline-none focus:ring-2 focus:ring-[#030213]/10"
        />
      )}
    </div>
  );
}