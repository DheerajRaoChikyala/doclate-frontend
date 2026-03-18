import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router";
import {
  ArrowLeft, ArrowRight, FileText, Users, Layout, Settings2, Send,
  CheckCircle2, Plus, Trash2, Info, AlertTriangle, Hash, Shield,
  Clock, Mail, X,
} from "lucide-react";
import { Button } from "./ui/button";
import { toast } from "sonner";
import { methodLabels, methodDescriptions, type SigningMethod, type SignerRole, type DocCategory } from "../data/signing-data";

interface WizardSigner {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: SignerRole;
  methods: SigningMethod[];
}

interface WizardData {
  docId: string;
  docTitle: string;
  docCategory: DocCategory;
  docVersionId: string;
  sha256: string;
  signers: WizardSigner[];
  fieldPlacements: Record<string, string[]>;
  expiryDays: number;
  reminderHours: number[];
  deliveryChannels: string[];
  message: string;
  requireReview: boolean;
}

const steps = [
  { id: "document", label: "Select Document", icon: FileText },
  { id: "signers", label: "Add Signers", icon: Users },
  { id: "fields", label: "Place Fields", icon: Layout },
  { id: "policies", label: "Policies & Delivery", icon: Settings2 },
  { id: "review", label: "Review & Send", icon: Send },
];

const availableDocs = [
  { id: "DOC-2026-001", title: "Tax Invoice - Webcraft Solutions", category: "Finance" as DocCategory, version: "v2", status: "issued", sha256: "a3f2b8c1d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1" },
  { id: "DOC-2026-003", title: "Employment Agreement - Rahul Verma", category: "HR" as DocCategory, version: "v1", status: "issued", sha256: "b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5" },
  { id: "DOC-2026-005", title: "Vendor Contract - Steelworks Ltd", category: "Legal" as DocCategory, version: "v1", status: "issued", sha256: "c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6" },
  { id: "DOC-2026-006", title: "Purchase Order - Office Supplies", category: "Finance" as DocCategory, version: "v1", status: "draft", sha256: "" },
  { id: "DOC-2026-008", title: "Board Resolution - Q2 Budget", category: "Board" as DocCategory, version: "v1", status: "issued", sha256: "d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7" },
];

const signerColors = ["#6366f1", "#ec4899", "#f59e0b", "#10b981", "#8b5cf6", "#ef4444"];

export function SigningWizard() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [currentStep, setCurrentStep] = useState(0);
  const [sending, setSending] = useState(false);

  const [data, setData] = useState<WizardData>({
    docId: "",
    docTitle: "",
    docCategory: "Finance",
    docVersionId: "",
    sha256: "",
    signers: [],
    fieldPlacements: {},
    expiryDays: 7,
    reminderHours: [24, 48],
    deliveryChannels: ["email"],
    message: "",
    requireReview: false,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  // Auto-select document from query param (when navigating from editor)
  useEffect(() => {
    const docIdParam = searchParams.get("docId");
    if (docIdParam && !data.docId) {
      const doc = availableDocs.find((d) => d.id === docIdParam);
      if (doc && doc.status === "issued") {
        setData((prev) => ({
          ...prev,
          docId: doc.id,
          docTitle: doc.title,
          docCategory: doc.category,
          docVersionId: doc.version,
          sha256: doc.sha256,
        }));
        toast.info(`Pre-selected "${doc.title}"`, { description: "Add signers to continue." });
      }
    }
  }, [searchParams]); // eslint-disable-line react-hooks/exhaustive-deps

  const canProceed = () => {
    switch (currentStep) {
      case 0: return !!data.docId;
      case 1: return data.signers.length > 0 && data.signers.every((s) => s.name && s.email && s.methods.length > 0);
      case 2: return data.signers.every((s) => (data.fieldPlacements[s.id] || []).includes("signature"));
      case 3: return data.expiryDays > 0;
      default: return true;
    }
  };

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSend = () => {
    setSending(true);
    setTimeout(() => {
      setSending(false);
      toast.success("Signing request sent", { description: "We'll notify signers and track progress." });
      navigate("/signing");
    }, 1500);
  };

  const addSigner = () => {
    const newSigner: WizardSigner = {
      id: `ws-${Date.now()}`,
      name: "",
      email: "",
      phone: "",
      role: "signer",
      methods: ["otp_verified"],
    };
    setData({ ...data, signers: [...data.signers, newSigner] });
  };

  const updateSigner = (id: string, updates: Partial<WizardSigner>) => {
    setData({
      ...data,
      signers: data.signers.map((s) => (s.id === id ? { ...s, ...updates } : s)),
    });
  };

  const removeSigner = (id: string) => {
    setData({
      ...data,
      signers: data.signers.filter((s) => s.id !== id),
      fieldPlacements: Object.fromEntries(Object.entries(data.fieldPlacements).filter(([k]) => k !== id)),
    });
  };

  const toggleField = (signerId: string, fieldType: string) => {
    const current = data.fieldPlacements[signerId] || [];
    const newFields = current.includes(fieldType) ? current.filter((f) => f !== fieldType) : [...current, fieldType];
    setData({ ...data, fieldPlacements: { ...data.fieldPlacements, [signerId]: newFields } });
  };

  const getMethodsForCategory = (category: DocCategory): { method: SigningMethod; allowed: boolean; reason?: string }[] => {
    const legal = category === "Legal" || category === "Board" || category === "Vendor";
    return [
      { method: "aadhaar_esign", allowed: true },
      { method: "dsc", allowed: category !== "HR" },
      { method: "otp_verified", allowed: !legal, reason: legal ? `Disabled by policy for ${category} documents.` : undefined },
    ];
  };

  const renderDocumentStep = () => (
    <div className="space-y-4">
      <div className="flex items-start gap-3 bg-amber-50 border border-amber-100 rounded-xl p-3">
        <Info className="w-4 h-4 text-amber-600 mt-0.5 shrink-0" />
        <p className="text-[12px] text-amber-800">Signing locks the document content. We'll create a signing snapshot.</p>
      </div>

      <div className="space-y-2">
        {availableDocs.map((doc) => {
          const isSelected = data.docId === doc.id;
          const isIssued = doc.status === "issued";
          return (
            <button
              key={doc.id}
              onClick={() => {
                if (isIssued) {
                  setData({ ...data, docId: doc.id, docTitle: doc.title, docCategory: doc.category, docVersionId: doc.version, sha256: doc.sha256 });
                } else {
                  toast.warning("Document not issued", { description: "Only issued documents can be sent for signing. Issue this document first." });
                }
              }}
              className={`w-full flex items-center gap-3 p-4 rounded-xl border text-left transition-all ${
                isSelected ? "border-indigo-300 bg-indigo-50/50 ring-2 ring-indigo-500/20" : isIssued ? "border-gray-200 bg-white hover:bg-gray-50" : "border-gray-100 bg-gray-50 opacity-60"
              }`}
            >
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${isSelected ? "bg-indigo-100" : "bg-gray-100"}`}>
                <FileText className={`w-5 h-5 ${isSelected ? "text-indigo-600" : "text-gray-400"}`} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[13px] text-gray-900 truncate" style={{ fontWeight: 500 }}>{doc.title}</p>
                <p className="text-[11px] text-muted-foreground">{doc.id} &middot; {doc.category} &middot; {doc.version}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className={`text-[10px] px-2 py-0.5 rounded ${isIssued ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`} style={{ fontWeight: 500 }}>
                  {doc.status === "issued" ? "Issued" : "Draft"}
                </span>
                {isSelected && <CheckCircle2 className="w-5 h-5 text-indigo-600" />}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );

  const renderSignersStep = () => (
    <div className="space-y-4">
      {data.signers.map((signer, idx) => {
        const categoryMethods = getMethodsForCategory(data.docCategory);
        return (
          <div key={signer.id} className="bg-white rounded-xl border border-gray-200 p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full flex items-center justify-center text-white text-[10px]" style={{ backgroundColor: signerColors[idx % signerColors.length], fontWeight: 600 }}>
                  {idx + 1}
                </div>
                <span className="text-[13px] text-gray-900" style={{ fontWeight: 500 }}>Signer {idx + 1}</span>
              </div>
              <button onClick={() => removeSigner(signer.id)} className="text-gray-400 hover:text-red-500">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
              <div>
                <label className="text-[11px] text-gray-600 mb-1 block" style={{ fontWeight: 500 }}>Full Name *</label>
                <input
                  value={signer.name}
                  onChange={(e) => updateSigner(signer.id, { name: e.target.value })}
                  placeholder="Enter full name"
                  className="w-full h-9 px-3 bg-[#f8f9fb] rounded-lg text-[13px] border border-gray-200 outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>
              <div>
                <label className="text-[11px] text-gray-600 mb-1 block" style={{ fontWeight: 500 }}>Email *</label>
                <input
                  type="email"
                  value={signer.email}
                  onChange={(e) => updateSigner(signer.id, { email: e.target.value })}
                  placeholder="signer@email.com"
                  className="w-full h-9 px-3 bg-[#f8f9fb] rounded-lg text-[13px] border border-gray-200 outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>
              <div>
                <label className="text-[11px] text-gray-600 mb-1 block" style={{ fontWeight: 500 }}>Phone (optional)</label>
                <input
                  value={signer.phone}
                  onChange={(e) => updateSigner(signer.id, { phone: e.target.value })}
                  placeholder="+91 XXXXX XXXXX"
                  className="w-full h-9 px-3 bg-[#f8f9fb] rounded-lg text-[13px] border border-gray-200 outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>
              <div>
                <label className="text-[11px] text-gray-600 mb-1 block" style={{ fontWeight: 500 }}>Role</label>
                <select
                  value={signer.role}
                  onChange={(e) => updateSigner(signer.id, { role: e.target.value as SignerRole })}
                  className="w-full h-9 px-3 bg-[#f8f9fb] rounded-lg text-[13px] border border-gray-200 outline-none"
                >
                  <option value="signer">Signer</option>
                  <option value="approver">Approver</option>
                  <option value="cc">CC (copy only)</option>
                </select>
              </div>
            </div>

            {/* Signing Methods */}
            <div>
              <label className="text-[11px] text-gray-600 mb-2 block" style={{ fontWeight: 500 }}>Allowed Signing Methods</label>
              <div className="flex flex-wrap gap-2">
                {categoryMethods.map(({ method, allowed, reason }) => {
                  const isSelected = signer.methods.includes(method);
                  return (
                    <button
                      key={method}
                      disabled={!allowed}
                      title={reason || methodDescriptions[method]}
                      onClick={() => {
                        if (!allowed) return;
                        const methods = isSelected ? signer.methods.filter((m) => m !== method) : [...signer.methods, method];
                        updateSigner(signer.id, { methods });
                      }}
                      className={`text-[11px] px-3 py-1.5 rounded-lg border transition-all ${
                        !allowed ? "border-gray-100 bg-gray-50 text-gray-300 cursor-not-allowed" :
                        isSelected ? "border-indigo-300 bg-indigo-50 text-indigo-700" : "border-gray-200 bg-white text-gray-600 hover:border-gray-300"
                      }`}
                      style={{ fontWeight: isSelected ? 500 : 400 }}
                    >
                      {methodLabels[method]}
                      {!allowed && " (policy)"}
                    </button>
                  );
                })}
              </div>
              {data.docCategory === "Legal" && (
                <p className="text-[10px] text-amber-600 mt-1.5">
                  <AlertTriangle className="w-3 h-3 inline mr-1" />
                  OTP Verified is disabled by policy for Legal documents.
                </p>
              )}
            </div>

            {/* Method microcopy */}
            {signer.methods.includes("aadhaar_esign") && (
              <p className="text-[10px] text-indigo-600 mt-2 bg-indigo-50/50 px-2 py-1 rounded">
                Aadhaar eSign is provided via licensed eSign services.
              </p>
            )}
            {signer.methods.includes("otp_verified") && signer.methods.length === 1 && (
              <p className="text-[10px] text-blue-600 mt-2 bg-blue-50/50 px-2 py-1 rounded">
                OTP Verified is recommended for internal approvals and low-risk documents.
              </p>
            )}
          </div>
        );
      })}

      <Button variant="outline" className="w-full border-dashed" onClick={addSigner}>
        <Plus className="w-4 h-4 mr-1.5" /> Add Signer
      </Button>

      <p className="text-[11px] text-muted-foreground mt-2">
        Signing order: Parallel (all signers receive links simultaneously).
      </p>
    </div>
  );

  const renderFieldsStep = () => {
    const fieldTypes = [
      { id: "signature", label: "Signature", required: true },
      { id: "name", label: "Name (auto)", required: false },
      { id: "datetime", label: "Date/Time (auto)", required: false },
      { id: "purpose", label: "Purpose/Reason", required: false },
      { id: "location", label: "Location", required: false },
    ];

    return (
      <div className="space-y-4">
        <div className="bg-gray-100 rounded-xl p-6 text-center mb-4 min-h-[200px] flex items-center justify-center">
          <div>
            <Layout className="w-8 h-8 text-gray-300 mx-auto mb-2" />
            <p className="text-[13px] text-gray-500" style={{ fontWeight: 500 }}>Document Preview</p>
            <p className="text-[11px] text-muted-foreground">Place fields below for each signer. (Visual placement in full build)</p>
          </div>
        </div>

        {data.signers.map((signer, idx) => {
          const fields = data.fieldPlacements[signer.id] || [];
          const hasSignature = fields.includes("signature");
          return (
            <div key={signer.id} className={`rounded-xl border p-4 ${!hasSignature ? "border-red-200 bg-red-50/30" : "border-gray-200 bg-white"}`}>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-5 h-5 rounded-full flex items-center justify-center text-white text-[9px]" style={{ backgroundColor: signerColors[idx % signerColors.length], fontWeight: 600 }}>
                  {idx + 1}
                </div>
                <span className="text-[12px] text-gray-900" style={{ fontWeight: 500 }}>{signer.name || `Signer ${idx + 1}`}</span>
                {!hasSignature && (
                  <span className="text-[10px] text-red-600 ml-auto" style={{ fontWeight: 500 }}>Missing signature field</span>
                )}
              </div>
              <div className="flex flex-wrap gap-2">
                {fieldTypes.map((ft) => {
                  const isActive = fields.includes(ft.id);
                  return (
                    <button
                      key={ft.id}
                      onClick={() => toggleField(signer.id, ft.id)}
                      className={`text-[11px] px-3 py-1.5 rounded-lg border transition-all ${
                        isActive ? "border-indigo-300 bg-indigo-50 text-indigo-700" : "border-gray-200 bg-white text-gray-600 hover:border-gray-300"
                      }`}
                      style={{ fontWeight: isActive ? 500 : 400 }}
                    >
                      {ft.label} {ft.required && "*"}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}

        {data.signers.some((s) => {
          const overlap = data.signers.filter((o) => o.id !== s.id).some((o) => {
            const sf = data.fieldPlacements[s.id] || [];
            const of2 = data.fieldPlacements[o.id] || [];
            return false; // Visual overlap check would happen in full build
          });
          return overlap;
        }) && (
          <div className="text-[11px] text-red-600 flex items-center gap-1.5">
            <AlertTriangle className="w-3.5 h-3.5" /> Overlapping fields not allowed.
          </div>
        )}
      </div>
    );
  };

  const renderPoliciesStep = () => (
    <div className="space-y-4">
      {/* Expiry */}
      <div className="bg-white rounded-xl border border-gray-200 p-4">
        <label className="text-[12px] text-gray-700 mb-2 block" style={{ fontWeight: 500 }}>
          <Clock className="w-3.5 h-3.5 inline mr-1.5 text-gray-400" />
          Link Expiry
        </label>
        <div className="flex items-center gap-3">
          <input
            type="number"
            value={data.expiryDays}
            onChange={(e) => setData({ ...data, expiryDays: parseInt(e.target.value) || 7 })}
            min={1}
            max={30}
            className="w-20 h-9 px-3 bg-[#f8f9fb] rounded-lg text-[13px] border border-gray-200 outline-none focus:ring-2 focus:ring-indigo-500/20 text-center"
          />
          <span className="text-[12px] text-gray-600">days</span>
        </div>
      </div>

      {/* Reminders */}
      <div className="bg-white rounded-xl border border-gray-200 p-4">
        <label className="text-[12px] text-gray-700 mb-2 block" style={{ fontWeight: 500 }}>
          <Mail className="w-3.5 h-3.5 inline mr-1.5 text-gray-400" />
          Reminder Schedule
        </label>
        <div className="flex flex-wrap gap-2">
          {[24, 48, 72].map((h) => {
            const isActive = data.reminderHours.includes(h);
            return (
              <button
                key={h}
                onClick={() => {
                  const hrs = isActive ? data.reminderHours.filter((r) => r !== h) : [...data.reminderHours, h];
                  setData({ ...data, reminderHours: hrs });
                }}
                className={`text-[11px] px-3 py-1.5 rounded-lg border transition-all ${
                  isActive ? "border-indigo-300 bg-indigo-50 text-indigo-700" : "border-gray-200 bg-white text-gray-600"
                }`}
              >
                After {h}h
              </button>
            );
          })}
        </div>
        <p className="text-[10px] text-muted-foreground mt-2">Resend reminders capped at 3 per day per signer to prevent abuse.</p>
      </div>

      {/* Delivery */}
      <div className="bg-white rounded-xl border border-gray-200 p-4">
        <label className="text-[12px] text-gray-700 mb-2 block" style={{ fontWeight: 500 }}>Delivery Channels</label>
        <div className="flex gap-2">
          {["email", "whatsapp", "sms"].map((ch) => {
            const isActive = data.deliveryChannels.includes(ch);
            const isEmail = ch === "email";
            return (
              <button
                key={ch}
                onClick={() => {
                  if (isEmail) return; // email always required
                  const chs = isActive ? data.deliveryChannels.filter((c) => c !== ch) : [...data.deliveryChannels, ch];
                  setData({ ...data, deliveryChannels: chs });
                }}
                className={`text-[11px] px-3 py-1.5 rounded-lg border capitalize transition-all ${
                  isActive ? "border-indigo-300 bg-indigo-50 text-indigo-700" : "border-gray-200 bg-white text-gray-600"
                } ${isEmail ? "cursor-default" : ""}`}
              >
                {ch} {isEmail && "(default)"}
              </button>
            );
          })}
        </div>
      </div>

      {/* Message */}
      <div className="bg-white rounded-xl border border-gray-200 p-4">
        <label className="text-[12px] text-gray-700 mb-2 block" style={{ fontWeight: 500 }}>Message to Signers</label>
        <textarea
          value={data.message}
          onChange={(e) => setData({ ...data, message: e.target.value })}
          placeholder="Add a message that signers will see alongside the signing request..."
          rows={3}
          className="w-full px-3 py-2 bg-[#f8f9fb] rounded-lg text-[13px] border border-gray-200 outline-none focus:ring-2 focus:ring-indigo-500/20 resize-none"
        />
      </div>

      {/* Require Review */}
      <div className="bg-white rounded-xl border border-gray-200 p-4">
        <label className="flex items-center gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={data.requireReview}
            onChange={(e) => setData({ ...data, requireReview: e.target.checked })}
            className="rounded border-gray-300"
          />
          <div>
            <p className="text-[12px] text-gray-900" style={{ fontWeight: 500 }}>Require "I have reviewed the document" checkbox</p>
            <p className="text-[10px] text-muted-foreground">Signers must confirm they reviewed before signing</p>
          </div>
        </label>
      </div>
    </div>
  );

  const renderReviewStep = () => {
    const selectedDoc = availableDocs.find((d) => d.id === data.docId);
    return (
      <div className="space-y-4">
        {/* Document Summary */}
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h3 className="text-[13px] text-gray-900 mb-3" style={{ fontWeight: 600 }}>Document</h3>
          <div className="grid grid-cols-2 gap-2 text-[12px]">
            <div className="p-2 bg-[#f8f9fb] rounded"><span className="text-gray-500">Title: </span><span className="text-gray-900" style={{ fontWeight: 500 }}>{data.docTitle}</span></div>
            <div className="p-2 bg-[#f8f9fb] rounded"><span className="text-gray-500">ID: </span><span className="text-gray-900" style={{ fontWeight: 500 }}>{data.docId}</span></div>
            <div className="p-2 bg-[#f8f9fb] rounded"><span className="text-gray-500">Version: </span><span className="text-gray-900" style={{ fontWeight: 500 }}>{data.docVersionId}</span></div>
            <div className="p-2 bg-[#f8f9fb] rounded"><span className="text-gray-500">Category: </span><span className="text-gray-900" style={{ fontWeight: 500 }}>{data.docCategory}</span></div>
          </div>
          {data.sha256 && (
            <div className="mt-2 p-2 bg-gray-50 rounded flex items-center gap-2">
              <Hash className="w-3.5 h-3.5 text-gray-400" />
              <code className="text-[10px] text-gray-600 font-mono truncate">{data.sha256.slice(0, 12)}...{data.sha256.slice(-12)}</code>
            </div>
          )}
        </div>

        {/* Signers Summary */}
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h3 className="text-[13px] text-gray-900 mb-3" style={{ fontWeight: 600 }}>Signers ({data.signers.length})</h3>
          <div className="space-y-2">
            {data.signers.map((s, i) => (
              <div key={s.id} className="flex items-center gap-3 p-2 bg-[#f8f9fb] rounded-lg">
                <div className="w-6 h-6 rounded-full flex items-center justify-center text-white text-[10px]" style={{ backgroundColor: signerColors[i % signerColors.length], fontWeight: 600 }}>
                  {i + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[12px] text-gray-900" style={{ fontWeight: 500 }}>{s.name}</p>
                  <p className="text-[10px] text-muted-foreground">{s.email} &middot; {s.role} &middot; {s.methods.map((m) => methodLabels[m]).join(", ")}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Policies Summary */}
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h3 className="text-[13px] text-gray-900 mb-3" style={{ fontWeight: 600 }}>Policies & Delivery</h3>
          <div className="grid grid-cols-2 gap-2 text-[12px]">
            <div className="p-2 bg-[#f8f9fb] rounded"><span className="text-gray-500">Expiry: </span><span className="text-gray-900" style={{ fontWeight: 500 }}>{data.expiryDays} days</span></div>
            <div className="p-2 bg-[#f8f9fb] rounded"><span className="text-gray-500">Reminders: </span><span className="text-gray-900" style={{ fontWeight: 500 }}>{data.reminderHours.map((h) => `${h}h`).join(", ")}</span></div>
            <div className="p-2 bg-[#f8f9fb] rounded"><span className="text-gray-500">Channels: </span><span className="text-gray-900 capitalize" style={{ fontWeight: 500 }}>{data.deliveryChannels.join(", ")}</span></div>
            <div className="p-2 bg-[#f8f9fb] rounded"><span className="text-gray-500">Review: </span><span className="text-gray-900" style={{ fontWeight: 500 }}>{data.requireReview ? "Required" : "Optional"}</span></div>
          </div>
          {data.message && (
            <div className="mt-2 p-2 bg-[#f8f9fb] rounded">
              <p className="text-[10px] text-gray-500 mb-1">Message to signers:</p>
              <p className="text-[12px] text-gray-700">{data.message}</p>
            </div>
          )}
        </div>

        {/* Legal note */}
        <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-4">
          <p className="text-[11px] text-indigo-800">
            <Shield className="w-3.5 h-3.5 inline mr-1.5" />
            Electronic signatures have legal recognition when applied as prescribed under applicable law. This platform provides audit evidence of signing actions.
          </p>
        </div>
      </div>
    );
  };

  return (
    <div className="p-4 lg:p-8 max-w-[900px] mx-auto">
      {/* Back */}
      <button onClick={() => navigate("/signing")} className="flex items-center gap-1.5 text-[12px] text-gray-500 hover:text-gray-700 mb-4">
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Signing
      </button>

      <h1 className="text-[20px] text-gray-900 mb-6" style={{ fontWeight: 600 }}>Create Signing Request</h1>

      {/* Stepper */}
      <div className="flex items-center gap-1 mb-8 overflow-x-auto scrollbar-hide">
        {steps.map((step, idx) => {
          const Icon = step.icon;
          const isActive = idx === currentStep;
          const isDone = idx < currentStep;
          return (
            <div key={step.id} className="flex items-center gap-1">
              {idx > 0 && <div className={`w-6 h-px ${isDone ? "bg-indigo-400" : "bg-gray-200"}`} />}
              <button
                onClick={() => idx <= currentStep && setCurrentStep(idx)}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] whitespace-nowrap transition-all ${
                  isActive ? "bg-indigo-100 text-indigo-700" : isDone ? "bg-emerald-50 text-emerald-700" : "text-gray-400"
                }`}
                style={{ fontWeight: isActive || isDone ? 500 : 400 }}
              >
                {isDone ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Icon className="w-3.5 h-3.5" />}
                <span className="hidden sm:inline">{step.label}</span>
              </button>
            </div>
          );
        })}
      </div>

      {/* Step Content */}
      <div className="mb-6">
        {currentStep === 0 && renderDocumentStep()}
        {currentStep === 1 && renderSignersStep()}
        {currentStep === 2 && renderFieldsStep()}
        {currentStep === 3 && renderPoliciesStep()}
        {currentStep === 4 && renderReviewStep()}
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between pt-4 border-t border-gray-200">
        <Button variant="ghost" onClick={handleBack} disabled={currentStep === 0}>
          <ArrowLeft className="w-4 h-4 mr-1.5" /> Back
        </Button>
        {currentStep < steps.length - 1 ? (
          <Button onClick={handleNext} disabled={!canProceed()}>
            Next <ArrowRight className="w-4 h-4 ml-1.5" />
          </Button>
        ) : (
          <Button onClick={handleSend} disabled={sending}>
            {sending ? "Sending..." : "Send Signing Request"}
            {!sending && <Send className="w-4 h-4 ml-1.5" />}
          </Button>
        )}
      </div>
    </div>
  );
}