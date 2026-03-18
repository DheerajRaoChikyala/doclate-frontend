import { useState, useCallback } from "react";
import { fingerprintDocument } from "../services/pdf-export";
import {
  X,
  BadgeCheck,
  AlertTriangle,
  Check,
  XCircle,
  Shield,
  FileText,
  Hash,
  Building2,
  MapPin,
  Calendar,
  ChevronDown,
  ChevronUp,
  Loader2,
  Info,
} from "lucide-react";
import { Button } from "./ui/button";

interface ValidationItem {
  id: string;
  field: string;
  category: "gst" | "ss" | "general";
  status: "pass" | "warning" | "error";
  message: string;
  detail?: string;
  rule?: string;
}

const validationChecks: ValidationItem[] = [
  // GST Rule 46 mandatory fields
  {
    id: "v1",
    field: "Supplier GSTIN",
    category: "gst",
    status: "pass",
    message: "Valid 15-character GSTIN format",
    detail: "29AABCU9603R1ZM — checksum verified",
    rule: "Rule 46(a)",
  },
  {
    id: "v2",
    field: "Recipient GSTIN",
    category: "gst",
    status: "pass",
    message: "Valid GSTIN format for recipient",
    detail: "27AADCW2345F1ZP — checksum verified",
    rule: "Rule 46(b)",
  },
  {
    id: "v3",
    field: "Invoice Number",
    category: "gst",
    status: "pass",
    message: "Sequential, unique invoice number present",
    detail: "INV-2026-0042 — within FY sequence",
    rule: "Rule 46(b)",
  },
  {
    id: "v4",
    field: "Invoice Date",
    category: "gst",
    status: "pass",
    message: "Date present and within current FY",
    detail: "02 Mar 2026",
    rule: "Rule 46(c)",
  },
  {
    id: "v5",
    field: "Place of Supply",
    category: "gst",
    status: "pass",
    message: "Place of supply specified with state code",
    detail: "Maharashtra (27)",
    rule: "Rule 46(e)",
  },
  {
    id: "v6",
    field: "HSN/SAC Codes",
    category: "gst",
    status: "pass",
    message: "All line items have valid HSN/SAC codes",
    detail: "3 items with code 998314",
    rule: "Rule 46(f)",
  },
  {
    id: "v7",
    field: "Tax Rate & Amount",
    category: "gst",
    status: "pass",
    message: "Tax rate and computed amount are consistent",
    detail: "IGST 18% on ₹3,50,000 = ₹63,000",
    rule: "Rule 46(i)",
  },
  {
    id: "v8",
    field: "Reverse Charge",
    category: "gst",
    status: "warning",
    message: "Reverse charge indicator not specified",
    detail: "If applicable under Section 9(3)/9(4), this field is mandatory. Add 'Reverse Charge: Yes/No' to the invoice.",
    rule: "Rule 46(p)",
  },
  {
    id: "v9",
    field: "E-Invoice / IRN",
    category: "gst",
    status: "warning",
    message: "No IRN generated yet",
    detail: "If turnover exceeds ₹5 Cr threshold, e-invoicing with IRN from IRP is mandatory. Generate after issuance.",
    rule: "Rule 48(4)",
  },
  {
    id: "v10",
    field: "Supplier Address",
    category: "gst",
    status: "pass",
    message: "Supplier address present",
    detail: "123 Tech Park, Bengaluru, Karnataka 560001",
    rule: "Rule 46(a)",
  },
  {
    id: "v11",
    field: "Recipient Address",
    category: "gst",
    status: "pass",
    message: "Recipient address present",
    detail: "456 Innovation Hub, Mumbai, Maharashtra 400001",
    rule: "Rule 46(b)",
  },
  // SS-1 / SS-2 checks (for secretarial docs, shown as info for invoice)
  {
    id: "v12",
    field: "Authorized Signatory",
    category: "general",
    status: "pass",
    message: "Signature placeholder present",
    detail: "Authorized signatory block included",
  },
  {
    id: "v13",
    field: "Total in Words",
    category: "gst",
    status: "error",
    message: "Amount in words is missing",
    detail: "Rule 46 requires total invoice value in both figures and words. Add 'Total (in words): Four Lakh Thirteen Thousand Rupees Only'.",
    rule: "Rule 46(m)",
  },
  {
    id: "v14",
    field: "Bank Details",
    category: "general",
    status: "pass",
    message: "Bank account details present",
    detail: "HDFC Bank — Account, IFSC included",
  },
];

interface IssueModalProps {
  isOpen: boolean;
  onClose: () => void;
  documentTitle: string;
  docId?: string;
  docType?: string;
}

export function IssueModal({ isOpen, onClose, documentTitle, docId, docType }: IssueModalProps) {
  const [step, setStep] = useState<"validation" | "confirm" | "issuing" | "done">("validation");
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    gst: true,
    general: true,
  });
  const [acknowledgedWarnings, setAcknowledgedWarnings] = useState<Set<string>>(new Set());
  const [issuedFingerprint, setIssuedFingerprint] = useState<string | null>(null);

  if (!isOpen) return null;

  const errors = validationChecks.filter((v) => v.status === "error");
  const warnings = validationChecks.filter((v) => v.status === "warning");
  const passed = validationChecks.filter((v) => v.status === "pass");

  const allWarningsAcknowledged = warnings.every((w) => acknowledgedWarnings.has(w.id));
  const hasErrors = errors.length > 0;
  const canProceed = !hasErrors && allWarningsAcknowledged;

  const toggleSection = (key: string) => {
    setExpandedSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleWarningAck = (id: string) => {
    setAcknowledgedWarnings((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleIssue = useCallback(async () => {
    setStep("issuing");
    try {
      const fp = await fingerprintDocument({
        docId: docId || "unknown",
        title: documentTitle,
        docType: docType || "Tax Invoice",
      });
      setIssuedFingerprint(fp.sha256);
    } catch {
      setIssuedFingerprint(null);
    }
    setStep("done");
  }, [docId, documentTitle, docType]);

  const handleClose = () => {
    setStep("validation");
    setAcknowledgedWarnings(new Set());
    setIssuedFingerprint(null);
    onClose();
  };

  const gstChecks = validationChecks.filter((v) => v.category === "gst");
  const generalChecks = validationChecks.filter((v) => v.category === "general");

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pass":
        return <Check className="w-3.5 h-3.5 text-emerald-600" />;
      case "warning":
        return <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />;
      case "error":
        return <XCircle className="w-3.5 h-3.5 text-red-500" />;
      default:
        return null;
    }
  };

  const getStatusBg = (status: string) => {
    switch (status) {
      case "pass":
        return "bg-emerald-50 border-emerald-200";
      case "warning":
        return "bg-amber-50 border-amber-200";
      case "error":
        return "bg-red-50 border-red-200";
      default:
        return "bg-gray-50 border-gray-200";
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={handleClose} />

      {/* Modal — slides up from bottom on mobile, centered card on desktop */}
      <div className="relative bg-white shadow-2xl w-full max-w-[640px] flex flex-col mx-0 sm:mx-4 rounded-t-2xl sm:rounded-2xl max-h-[90vh] sm:max-h-[85vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-gray-100 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-[#030213] rounded-xl flex items-center justify-center">
              <BadgeCheck className="w-4.5 h-4.5 text-white" />
            </div>
            <div>
              <h2 className="text-[15px] text-gray-900" style={{ fontWeight: 600 }}>
                {step === "done" ? "Doclate Issued" : "Issue Doclate"}
              </h2>
              <p className="text-[11px] text-muted-foreground mt-0.5">{documentTitle}</p>
            </div>
          </div>
          <button onClick={handleClose} className="p-1.5 hover:bg-gray-100 rounded-lg">
            <X className="w-4 h-4 text-gray-500" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-4">
          {step === "validation" && (
            <>
              {/* Summary Bar */}
              <div className="flex items-center gap-3 mb-5">
                <div className="flex items-center gap-1.5 px-2.5 py-1.5 bg-emerald-50 rounded-lg border border-emerald-200">
                  <Check className="w-3 h-3 text-emerald-600" />
                  <span className="text-[11px] text-emerald-700" style={{ fontWeight: 500 }}>
                    {passed.length} passed
                  </span>
                </div>
                <div className="flex items-center gap-1.5 px-2.5 py-1.5 bg-amber-50 rounded-lg border border-amber-200">
                  <AlertTriangle className="w-3 h-3 text-amber-500" />
                  <span className="text-[11px] text-amber-700" style={{ fontWeight: 500 }}>
                    {warnings.length} warnings
                  </span>
                </div>
                {errors.length > 0 && (
                  <div className="flex items-center gap-1.5 px-2.5 py-1.5 bg-red-50 rounded-lg border border-red-200">
                    <XCircle className="w-3 h-3 text-red-500" />
                    <span className="text-[11px] text-red-700" style={{ fontWeight: 500 }}>
                      {errors.length} errors
                    </span>
                  </div>
                )}
              </div>

              {/* Errors Section (always first) */}
              {errors.length > 0 && (
                <div className="mb-4">
                  <div className="flex items-center gap-2 mb-2">
                    <XCircle className="w-4 h-4 text-red-500" />
                    <span className="text-[12px] text-red-700" style={{ fontWeight: 600 }}>
                      Blocking Errors — Must fix before issuing
                    </span>
                  </div>
                  <div className="space-y-2">
                    {errors.map((item) => (
                      <div key={item.id} className={`p-3 rounded-lg border ${getStatusBg(item.status)}`}>
                        <div className="flex items-start gap-2.5">
                          {getStatusIcon(item.status)}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="text-[12px] text-red-900" style={{ fontWeight: 500 }}>
                                {item.field}
                              </span>
                              {item.rule && (
                                <span className="text-[9px] text-red-600 bg-red-100 px-1.5 py-0.5 rounded uppercase" style={{ fontWeight: 500 }}>
                                  {item.rule}
                                </span>
                              )}
                            </div>
                            <p className="text-[11px] text-red-800 mt-0.5">{item.message}</p>
                            {item.detail && (
                              <p className="text-[10px] text-red-700 mt-1 leading-relaxed">{item.detail}</p>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Warnings Section */}
              {warnings.length > 0 && (
                <div className="mb-4">
                  <div className="flex items-center gap-2 mb-2">
                    <AlertTriangle className="w-4 h-4 text-amber-500" />
                    <span className="text-[12px] text-amber-700" style={{ fontWeight: 600 }}>
                      Warnings — Acknowledge to proceed
                    </span>
                  </div>
                  <div className="space-y-2">
                    {warnings.map((item) => (
                      <div key={item.id} className={`p-3 rounded-lg border ${getStatusBg(item.status)}`}>
                        <div className="flex items-start gap-2.5">
                          {getStatusIcon(item.status)}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="text-[12px] text-amber-900" style={{ fontWeight: 500 }}>
                                {item.field}
                              </span>
                              {item.rule && (
                                <span className="text-[9px] text-amber-600 bg-amber-100 px-1.5 py-0.5 rounded uppercase" style={{ fontWeight: 500 }}>
                                  {item.rule}
                                </span>
                              )}
                            </div>
                            <p className="text-[11px] text-amber-800 mt-0.5">{item.message}</p>
                            {item.detail && (
                              <p className="text-[10px] text-amber-700 mt-1 leading-relaxed">{item.detail}</p>
                            )}
                          </div>
                        </div>
                        <div className="mt-2.5 ml-6">
                          <label className="flex items-center gap-2 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={acknowledgedWarnings.has(item.id)}
                              onChange={() => toggleWarningAck(item.id)}
                              className="w-3.5 h-3.5 rounded border-amber-300 text-amber-600 accent-amber-600"
                            />
                            <span className="text-[11px] text-amber-700">
                              I acknowledge this warning and wish to proceed
                            </span>
                          </label>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* GST Rule 46 Fields */}
              <div className="mb-3">
                <button
                  onClick={() => toggleSection("gst")}
                  className="flex items-center justify-between w-full py-2"
                >
                  <div className="flex items-center gap-2">
                    <Shield className="w-4 h-4 text-emerald-600" />
                    <span className="text-[12px] text-gray-900" style={{ fontWeight: 600 }}>
                      GST Rule 46 Compliance
                    </span>
                    <span className="text-[10px] text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">
                      {gstChecks.filter((c) => c.status === "pass").length}/{gstChecks.length} passed
                    </span>
                  </div>
                  {expandedSections.gst ? (
                    <ChevronUp className="w-3.5 h-3.5 text-gray-400" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
                  )}
                </button>
                {expandedSections.gst && (
                  <div className="space-y-1.5 mt-1">
                    {gstChecks
                      .filter((c) => c.status === "pass")
                      .map((item) => (
                        <div key={item.id} className="flex items-center gap-2.5 px-3 py-2 bg-gray-50 rounded-lg">
                          {getStatusIcon(item.status)}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="text-[11px] text-gray-700" style={{ fontWeight: 500 }}>
                                {item.field}
                              </span>
                              {item.rule && (
                                <span className="text-[9px] text-muted-foreground bg-gray-200 px-1 py-0.5 rounded">
                                  {item.rule}
                                </span>
                              )}
                            </div>
                            <p className="text-[10px] text-muted-foreground">{item.message}</p>
                          </div>
                        </div>
                      ))}
                  </div>
                )}
              </div>

              {/* General Checks */}
              <div className="mb-3">
                <button
                  onClick={() => toggleSection("general")}
                  className="flex items-center justify-between w-full py-2"
                >
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-gray-500" />
                    <span className="text-[12px] text-gray-900" style={{ fontWeight: 600 }}>
                      General Checks
                    </span>
                    <span className="text-[10px] text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">
                      {generalChecks.filter((c) => c.status === "pass").length}/{generalChecks.length} passed
                    </span>
                  </div>
                  {expandedSections.general ? (
                    <ChevronUp className="w-3.5 h-3.5 text-gray-400" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
                  )}
                </button>
                {expandedSections.general && (
                  <div className="space-y-1.5 mt-1">
                    {generalChecks
                      .filter((c) => c.status === "pass")
                      .map((item) => (
                        <div key={item.id} className="flex items-center gap-2.5 px-3 py-2 bg-gray-50 rounded-lg">
                          {getStatusIcon(item.status)}
                          <div className="flex-1 min-w-0">
                            <span className="text-[11px] text-gray-700" style={{ fontWeight: 500 }}>
                              {item.field}
                            </span>
                            <p className="text-[10px] text-muted-foreground">{item.message}</p>
                          </div>
                        </div>
                      ))}
                  </div>
                )}
              </div>
            </>
          )}

          {step === "confirm" && (
            <div className="py-4">
              <div className="flex items-center justify-center mb-6">
                <div className="w-16 h-16 bg-amber-50 rounded-2xl flex items-center justify-center border border-amber-200">
                  <AlertTriangle className="w-8 h-8 text-amber-500" />
                </div>
              </div>

              <h3 className="text-[15px] text-gray-900 text-center mb-2" style={{ fontWeight: 600 }}>
                Confirm Issuance
              </h3>
              <p className="text-[12px] text-muted-foreground text-center mb-6 max-w-md mx-auto leading-relaxed">
                Issuing this Doclate will lock the current version, generate a SHA-256 fingerprint, and make it available for signing and export. This action cannot be undone.
              </p>

              <div className="bg-gray-50 rounded-xl p-4 mb-4 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-muted-foreground">Doclate</span>
                  <span className="text-[11px] text-gray-900" style={{ fontWeight: 500 }}>{documentTitle}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-muted-foreground">Version</span>
                  <span className="text-[11px] text-gray-900" style={{ fontWeight: 500 }}>v2 → v2 (issued)</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-muted-foreground">Validation</span>
                  <span className="text-[11px] text-emerald-700" style={{ fontWeight: 500 }}>
                    {passed.length} passed, {warnings.length} acknowledged
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-muted-foreground">Timestamp</span>
                  <span className="text-[11px] text-gray-900" style={{ fontWeight: 500 }}>
                    {new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })}
                  </span>
                </div>
              </div>

              <div className="bg-blue-50 rounded-lg p-3 border border-blue-200">
                <div className="flex items-start gap-2">
                  <Info className="w-3.5 h-3.5 text-blue-500 mt-0.5 shrink-0" />
                  <p className="text-[10px] text-blue-700 leading-relaxed">
                    A SHA-256 hash will be computed over the PDF snapshot at issuance time. This fingerprint is stored in the audit log for integrity verification.
                  </p>
                </div>
              </div>
            </div>
          )}

          {step === "issuing" && (
            <div className="py-12 flex flex-col items-center">
              <Loader2 className="w-10 h-10 text-[#030213] animate-spin mb-4" />
              <h3 className="text-[15px] text-gray-900 mb-1" style={{ fontWeight: 600 }}>
                Issuing Doclate...
              </h3>
              <p className="text-[12px] text-muted-foreground">
                Generating SHA-256 fingerprint and locking version.
              </p>
            </div>
          )}

          {step === "done" && (
            <div className="py-8 flex flex-col items-center">
              <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center border border-emerald-200 mb-4">
                <BadgeCheck className="w-8 h-8 text-emerald-600" />
              </div>
              <h3 className="text-[15px] text-gray-900 mb-1" style={{ fontWeight: 600 }}>
                Doclate Issued Successfully
              </h3>
              <p className="text-[12px] text-muted-foreground mb-6 text-center max-w-sm">
                Version locked with SHA-256 fingerprint. The Doclate is now available for signing and export.
              </p>

              {issuedFingerprint && (
                <div className="bg-gray-50 rounded-xl p-4 w-full max-w-sm mb-4">
                  <p className="text-[10px] text-muted-foreground mb-1" style={{ fontWeight: 500 }}>SHA-256 Fingerprint</p>
                  <code className="text-[10px] text-gray-700 font-mono break-all leading-relaxed">
                    {issuedFingerprint}
                  </code>
                </div>
              )}

              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="text-[12px]" onClick={handleClose}>
                  Close
                </Button>
                <Button size="sm" className="text-[12px]" onClick={handleClose}>
                  View Doclate
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        {(step === "validation" || step === "confirm") && (
          <div className="px-4 sm:px-6 py-4 border-t border-gray-100 shrink-0">
            {step === "validation" && (
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <div className="flex items-center gap-2">
                  {hasErrors && (
                    <p className="text-[11px] text-red-600">
                      Fix {errors.length} error{errors.length > 1 ? "s" : ""} before issuing
                    </p>
                  )}
                  {!hasErrors && !allWarningsAcknowledged && warnings.length > 0 && (
                    <p className="text-[11px] text-amber-600">
                      Acknowledge {warnings.length - acknowledgedWarnings.size} warning{warnings.length - acknowledgedWarnings.size > 1 ? "s" : ""} to proceed
                    </p>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" className="text-[12px] flex-1 sm:flex-initial" onClick={handleClose}>
                    Cancel
                  </Button>
                  <Button
                    size="sm"
                    className="text-[12px] flex-1 sm:flex-initial"
                    disabled={!canProceed}
                    onClick={() => setStep("confirm")}
                  >
                    <BadgeCheck className="w-3.5 h-3.5" />
                    Continue to Issue
                  </Button>
                </div>
              </div>
            )}
            {step === "confirm" && (
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <Button variant="outline" size="sm" className="text-[12px]" onClick={() => setStep("validation")}>
                  Back
                </Button>
                <Button size="sm" className="text-[12px] bg-emerald-600 hover:bg-emerald-700" onClick={handleIssue}>
                  <BadgeCheck className="w-3.5 h-3.5" />
                  Issue Doclate Now
                </Button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}