import { useState, useEffect, useRef, useCallback } from "react";
import { useParams, useSearchParams } from "react-router";
import {
  FileText, Shield, CheckCircle2, Clock, ArrowRight, Eye,
  AlertTriangle, XCircle, Lock, Mail, Fingerprint, CreditCard,
  Download, Copy, Info, ArrowLeft, Hash, X, Loader2,
  Building2, MapPin, Table2, PenLine, ChevronLeft, ChevronRight,
  ZoomIn, ZoomOut, Maximize2, Minimize2,
} from "lucide-react";
import { Button } from "./ui/button";
import { toast } from "sonner";
import { methodLabels, methodDescriptions, type SigningMethod } from "../data/signing-data";

type SignerStep = "landing" | "review" | "method" | "aadhaar" | "verify" | "signed" | "declined";

// ── Mock document content for Doclate PDF viewer ──
const mockDocContent = {
  companyName: "Aiyug Corp Private Limited",
  companyGSTIN: "GSTIN: 29AABCU9603R1ZM",
  companyAddress: "Floor 8, Hi-Tech City, Hyderabad, Telangana 500036",
  companyContact: "Procurement Dept \u00b7 +91 9876543210",
  headerAccentLabel: "VENDOR CONTRACT",
  documentNumberLabel: "Contract No",
  documentNumberValue: "VC-2026-0045",
  documentDateLabel: "Contract Date",
  documentDateValue: "01-03-2026",
  partyLabel: "Vendor / Supplier",
  partyFields: [
    { label: "Vendor Name", value: "Steelworks Ltd" },
    { label: "Vendor GSTIN", value: "36AADCS7890F1ZH" },
    { label: "Contact Person", value: "Vikram Singh" },
    { label: "Email", value: "vikram@steelworks.in" },
  ],
  partyAddress: "Plot 24, Industrial Estate, Jeedimetla, Hyderabad 500055",
  lineItemColumns: ["#", "Description", "HSN/SAC", "Qty.", "Rate", "Taxable Amt", "GST %", "Total"],
  lineItems: [
    { desc: "MS Steel Plates (10mm)", hsn: "7208", qty: "500 Kg", rate: "85", taxable: "42,500", gst: "7,650", total: "50,150" },
    { desc: "Structural Steel Beams", hsn: "7216", qty: "200 Kg", rate: "120", taxable: "24,000", gst: "4,320", total: "28,320" },
    { desc: "Galvanized Steel Pipes", hsn: "7306", qty: "150 Pcs", rate: "340", taxable: "51,000", gst: "9,180", total: "60,180" },
  ],
  summaryRows: [
    { label: "Total Taxable Value", value: "1,17,500" },
    { label: "CGST @ 9%", value: "10,575" },
    { label: "SGST @ 9%", value: "10,575" },
  ],
  grandTotalLabel: "Total Contract Value :",
  grandTotalValue: "1,38,650",
  declarationText: "This Contract is subject to the Terms & Conditions attached herewith. Vendor acceptance confirms agreement to all terms including delivery schedule and quality specifications.",
  buyerLabel: "Authorized Buyer",
  buyerName: "Priya Sharma, Procurement Head",
  recipientLabel: "Vendor Acknowledgement",
  recipientName: "Steelworks Ltd",
  terms: [
    "Payment: Net 45 from Delivery",
    "Warranty: 12 months from installation",
    "Late delivery penalty: 1% per week, max 10%",
    "Quality as per IS 2062 / IS 1239 standards",
  ],
};

// Simulate signer landing data
const mockSignerData = {
  docTitle: "Vendor Contract - Steelworks Ltd",
  senderOrg: "Aiyug Corp",
  senderName: "Priya Sharma",
  signerName: "Vikram Singh",
  signerEmail: "vikram@steelworks.in",
  dueDate: "11 March 2026",
  expiresOn: "11 March 2026, 11:59 PM IST",
  allowedMethods: ["aadhaar_esign", "dsc", "otp_verified"] as SigningMethod[],
  requireReview: true,
  expired: false,
  revoked: false,
  docFingerprint: "c5d6e7f8a9b0...f2a3b4c5d6",
  docSha256: "c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6",
  requestId: "SGN-2026-003",
  pageCount: 4,
};

const OTP_EXPIRY_SECONDS = 600; // 10 minutes
const RESEND_COOLDOWN_SECONDS = 30;

// ── Doclate PDF Viewer Component ──
function DoclatePdfViewer({ signerName, onScrollToSign, signerSigned, signedMethod }: { signerName: string; onScrollToSign?: () => void; signerSigned?: boolean; signedMethod?: string }) {
  const [currentPage, setCurrentPage] = useState(1);
  const [zoom, setZoom] = useState(100);
  const [expanded, setExpanded] = useState(false);
  const signBlockRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const totalPages = 4;
  const doc = mockDocContent;

  const handleScrollToSign = useCallback(() => {
    setCurrentPage(4); // sign block is on page 4
    setTimeout(() => {
      signBlockRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 100);
    onScrollToSign?.();
  }, [onScrollToSign]);

  return (
    <div className={`${expanded ? "fixed inset-0 z-50 bg-white flex flex-col" : "relative"}`}>
      {/* Viewer toolbar */}
      <div className={`flex items-center justify-between px-3 py-2 border-b border-gray-200 ${expanded ? "bg-gray-50" : "bg-[#f4f5f7] rounded-t-xl"}`}>
        <div className="flex items-center gap-1.5">
          <div className="w-5 h-5 bg-[#030213] rounded flex items-center justify-center">
            <FileText className="w-2.5 h-2.5 text-white" />
          </div>
          <span className="text-[10px] text-gray-700" style={{ fontWeight: 600 }}>Doclate</span>
          <span className="text-[9px] text-gray-400 hidden sm:inline">&middot; PDF View</span>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
            disabled={currentPage <= 1}
            className="p-1 rounded hover:bg-gray-200 disabled:opacity-30 transition-colors"
          >
            <ChevronLeft className="w-3.5 h-3.5 text-gray-600" />
          </button>
          <span className="text-[10px] text-gray-600 min-w-[50px] text-center" style={{ fontWeight: 500 }}>
            {currentPage} / {totalPages}
          </span>
          <button
            onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
            disabled={currentPage >= totalPages}
            className="p-1 rounded hover:bg-gray-200 disabled:opacity-30 transition-colors"
          >
            <ChevronRight className="w-3.5 h-3.5 text-gray-600" />
          </button>
          <div className="w-px h-4 bg-gray-300 mx-1" />
          <button
            onClick={() => setZoom(Math.max(75, zoom - 25))}
            disabled={zoom <= 75}
            className="p-1 rounded hover:bg-gray-200 disabled:opacity-30 transition-colors"
          >
            <ZoomOut className="w-3.5 h-3.5 text-gray-600" />
          </button>
          <span className="text-[10px] text-gray-500 min-w-[32px] text-center">{zoom}%</span>
          <button
            onClick={() => setZoom(Math.min(150, zoom + 25))}
            disabled={zoom >= 150}
            className="p-1 rounded hover:bg-gray-200 disabled:opacity-30 transition-colors"
          >
            <ZoomIn className="w-3.5 h-3.5 text-gray-600" />
          </button>
          <div className="w-px h-4 bg-gray-300 mx-1" />
          <button
            onClick={() => toast.success("Downloading PDF...", { description: "Vendor Contract - Steelworks Ltd.pdf" })}
            className="p-1 rounded hover:bg-gray-200 transition-colors"
            title="Download PDF"
          >
            <Download className="w-3.5 h-3.5 text-gray-600" />
          </button>
          <div className="w-px h-4 bg-gray-300 mx-1" />
          <button
            onClick={() => setExpanded(!expanded)}
            className="p-1 rounded hover:bg-gray-200 transition-colors"
          >
            {expanded ? <Minimize2 className="w-3.5 h-3.5 text-gray-600" /> : <Maximize2 className="w-3.5 h-3.5 text-gray-600" />}
          </button>
        </div>
      </div>

      {/* Scroll to sign block CTA */}
      <div className={`flex items-center justify-between px-3 py-1.5 border-b ${signerSigned ? "bg-emerald-50 border-emerald-200" : "bg-indigo-50 border-indigo-200"}`}>
        <div className="flex items-center gap-1.5">
          {signerSigned ? <CheckCircle2 className="w-3 h-3 text-emerald-600" /> : <PenLine className="w-3 h-3 text-indigo-600" />}
          <span className={`text-[10px] ${signerSigned ? "text-emerald-700" : "text-indigo-700"}`} style={{ fontWeight: 500 }}>
            {signerSigned ? "All signatures completed" : "Signature required on Page 4"}
          </span>
        </div>
        <button
          onClick={handleScrollToSign}
          className={`flex items-center gap-1 text-[10px] hover:underline transition-colors ${signerSigned ? "text-emerald-600 hover:text-emerald-800" : "text-indigo-600 hover:text-indigo-800"}`}
          style={{ fontWeight: 600 }}
        >
          Go to Sign Block <ArrowRight className="w-3 h-3" />
        </button>
      </div>

      {/* Document content */}
      <div
        ref={scrollContainerRef}
        className={`overflow-auto bg-gray-200 ${expanded ? "flex-1" : "max-h-[420px]"}`}
        style={{ scrollBehavior: "smooth" }}
      >
        <div className="flex flex-col items-center py-4 gap-4" style={{ transform: `scale(${zoom / 100})`, transformOrigin: "top center" }}>

          {/* Page 1: Header + Document Details */}
          {(currentPage === 1 || expanded) && (
            <div className="bg-white shadow-md w-[520px] min-h-[700px] p-8 relative" style={{ fontFamily: "Inter, sans-serif" }}>
              <div className="absolute top-2 right-3 text-[8px] text-gray-300">Page 1 of {totalPages}</div>
              {/* Company Header */}
              <div className="border-b-2 border-indigo-600 pb-4 mb-4">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <Building2 className="w-4 h-4 text-indigo-600" />
                      <span className="text-[14px] text-gray-900" style={{ fontWeight: 700 }}>{doc.companyName}</span>
                    </div>
                    <p className="text-[9px] text-gray-500">{doc.companyGSTIN}</p>
                    <p className="text-[9px] text-gray-500">{doc.companyAddress}</p>
                    <p className="text-[9px] text-gray-500">{doc.companyContact}</p>
                  </div>
                  <div className="bg-indigo-600 text-white px-3 py-1.5 rounded">
                    <span className="text-[11px] tracking-wider" style={{ fontWeight: 700 }}>{doc.headerAccentLabel}</span>
                  </div>
                </div>
              </div>

              {/* Document Details */}
              <div className="grid grid-cols-2 gap-4 mb-5">
                <div className="bg-[#f8f9fb] rounded-lg p-3">
                  <p className="text-[8px] text-gray-400 uppercase tracking-wider mb-0.5" style={{ fontWeight: 600 }}>{doc.documentNumberLabel}</p>
                  <p className="text-[11px] text-gray-900" style={{ fontWeight: 600 }}>{doc.documentNumberValue}</p>
                </div>
                <div className="bg-[#f8f9fb] rounded-lg p-3">
                  <p className="text-[8px] text-gray-400 uppercase tracking-wider mb-0.5" style={{ fontWeight: 600 }}>{doc.documentDateLabel}</p>
                  <p className="text-[11px] text-gray-900" style={{ fontWeight: 600 }}>{doc.documentDateValue}</p>
                </div>
              </div>

              {/* Party Details */}
              <div className="mb-5">
                <div className="flex items-center gap-1.5 mb-2">
                  <MapPin className="w-3 h-3 text-amber-500" />
                  <p className="text-[9px] text-gray-500 uppercase tracking-wider" style={{ fontWeight: 600 }}>{doc.partyLabel}</p>
                </div>
                <div className="bg-amber-50/50 border border-amber-100 rounded-lg p-3">
                  <div className="grid grid-cols-2 gap-2">
                    {doc.partyFields.map((f) => (
                      <div key={f.label}>
                        <p className="text-[8px] text-gray-400" style={{ fontWeight: 500 }}>{f.label}</p>
                        <p className="text-[10px] text-gray-800" style={{ fontWeight: 500 }}>{f.value}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-2 pt-2 border-t border-amber-100">
                    <p className="text-[8px] text-gray-400" style={{ fontWeight: 500 }}>Address</p>
                    <p className="text-[10px] text-gray-700">{doc.partyAddress}</p>
                  </div>
                </div>
              </div>

              {/* Scope of Work */}
              <div className="mb-4">
                <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-2" style={{ fontWeight: 600 }}>Scope of Contract</p>
                <p className="text-[10px] text-gray-600 leading-relaxed">
                  This Vendor Contract (&ldquo;Contract&rdquo;) is entered into between Aiyug Corp Private Limited (&ldquo;Buyer&rdquo;) and
                  Steelworks Ltd (&ldquo;Vendor&rdquo;) for the supply of structural steel materials as specified in the line items below.
                  The Vendor agrees to deliver all materials conforming to IS 2062 / IS 1239 quality standards within the agreed timelines.
                </p>
              </div>

              <div className="text-[9px] text-gray-400 text-center mt-8">&mdash; Continued on Page 2 &mdash;</div>
            </div>
          )}

          {/* Page 2: Line Items */}
          {(currentPage === 2 || expanded) && (
            <div className="bg-white shadow-md w-[520px] min-h-[700px] p-8 relative" style={{ fontFamily: "Inter, sans-serif" }}>
              <div className="absolute top-2 right-3 text-[8px] text-gray-300">Page 2 of {totalPages}</div>
              <div className="flex items-center gap-1.5 mb-3">
                <Table2 className="w-3.5 h-3.5 text-purple-500" />
                <p className="text-[10px] text-gray-500 uppercase tracking-wider" style={{ fontWeight: 600 }}>Line Items</p>
              </div>

              {/* Table Header */}
              <div className="border border-gray-200 rounded-lg overflow-hidden mb-5">
                <div className="grid grid-cols-8 bg-gray-100 text-[8px] text-gray-500 uppercase tracking-wider" style={{ fontWeight: 600 }}>
                  {doc.lineItemColumns.map((col) => (
                    <div key={col} className="px-2 py-2">{col}</div>
                  ))}
                </div>
                {doc.lineItems.map((item, idx) => (
                  <div key={idx} className={`grid grid-cols-8 text-[9px] ${idx % 2 === 0 ? "bg-white" : "bg-gray-50"} border-t border-gray-100`}>
                    <div className="px-2 py-2 text-gray-500">{idx + 1}</div>
                    <div className="px-2 py-2 text-gray-800 col-span-1" style={{ fontWeight: 500 }}>{item.desc}</div>
                    <div className="px-2 py-2 text-gray-500 font-mono">{item.hsn}</div>
                    <div className="px-2 py-2 text-gray-700">{item.qty}</div>
                    <div className="px-2 py-2 text-gray-700">{item.rate}</div>
                    <div className="px-2 py-2 text-gray-700">{item.taxable}</div>
                    <div className="px-2 py-2 text-gray-500">{item.gst}</div>
                    <div className="px-2 py-2 text-gray-900" style={{ fontWeight: 600 }}>{item.total}</div>
                  </div>
                ))}
              </div>

              {/* Summary */}
              <div className="ml-auto w-[220px]">
                {doc.summaryRows.map((row) => (
                  <div key={row.label} className="flex justify-between text-[9px] py-1 border-b border-gray-100">
                    <span className="text-gray-500">{row.label}</span>
                    <span className="text-gray-700" style={{ fontWeight: 500 }}>{row.value}</span>
                  </div>
                ))}
                <div className="flex justify-between text-[10px] py-2 mt-1 border-t-2 border-gray-900">
                  <span className="text-gray-900" style={{ fontWeight: 700 }}>{doc.grandTotalLabel}</span>
                  <span className="text-gray-900" style={{ fontWeight: 700 }}>{doc.grandTotalValue}</span>
                </div>
              </div>

              <div className="text-[9px] text-gray-400 text-center mt-8">&mdash; Continued on Page 3 &mdash;</div>
            </div>
          )}

          {/* Page 3: Terms & Conditions */}
          {(currentPage === 3 || expanded) && (
            <div className="bg-white shadow-md w-[520px] min-h-[700px] p-8 relative" style={{ fontFamily: "Inter, sans-serif" }}>
              <div className="absolute top-2 right-3 text-[8px] text-gray-300">Page 3 of {totalPages}</div>
              <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-3" style={{ fontWeight: 600 }}>Terms & Conditions</p>

              <div className="space-y-3 mb-6">
                {doc.terms.map((term, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <span className="text-[9px] text-indigo-500 mt-0.5" style={{ fontWeight: 700 }}>{i + 1}.</span>
                    <p className="text-[10px] text-gray-700 leading-relaxed">{term}</p>
                  </div>
                ))}
                <div className="flex items-start gap-2">
                  <span className="text-[9px] text-indigo-500 mt-0.5" style={{ fontWeight: 700 }}>5.</span>
                  <p className="text-[10px] text-gray-700 leading-relaxed">
                    Jurisdiction: All disputes arising under this Contract shall be subject to exclusive jurisdiction of courts in Hyderabad, Telangana.
                  </p>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-[9px] text-indigo-500 mt-0.5" style={{ fontWeight: 700 }}>6.</span>
                  <p className="text-[10px] text-gray-700 leading-relaxed">
                    Force Majeure: Neither party shall be liable for delays caused by events beyond reasonable control, including natural disasters, government actions, or pandemic-related disruptions.
                  </p>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-[9px] text-indigo-500 mt-0.5" style={{ fontWeight: 700 }}>7.</span>
                  <p className="text-[10px] text-gray-700 leading-relaxed">
                    Confidentiality: Both parties agree to maintain confidentiality of pricing, specifications, and business terms disclosed under this Contract for a period of 3 years from the date of execution.
                  </p>
                </div>
              </div>

              {/* Declaration */}
              <div className="p-3 bg-gray-50 rounded-lg border border-gray-200 mb-4">
                <p className="text-[9px] text-gray-500 uppercase mb-1" style={{ fontWeight: 600 }}>Declaration</p>
                <p className="text-[10px] text-gray-600 leading-relaxed">{doc.declarationText}</p>
              </div>

              <div className="text-[9px] text-gray-400 text-center mt-8">&mdash; Continued on Page 4 (Signature Block) &mdash;</div>
            </div>
          )}

          {/* Page 4: Signature Block */}
          {(currentPage === 4 || expanded) && (
            <div className="bg-white shadow-md w-[520px] min-h-[700px] p-8 relative" style={{ fontFamily: "Inter, sans-serif" }}>
              <div className="absolute top-2 right-3 text-[8px] text-gray-300">Page 4 of {totalPages}</div>

              {/* Signing status header */}
              <div className="flex items-center gap-2 mb-4 pb-3 border-b border-gray-200">
                <PenLine className={`w-4 h-4 ${signerSigned ? "text-emerald-600" : "text-indigo-600"}`} />
                <span className="text-[11px] text-gray-900" style={{ fontWeight: 600 }}>Signature Block</span>
                {signerSigned ? (
                  <span className="text-[9px] text-emerald-600 ml-auto px-2 py-0.5 bg-emerald-50 rounded-full" style={{ fontWeight: 500 }}>All Parties Signed</span>
                ) : (
                  <span className="text-[9px] text-amber-600 ml-auto px-2 py-0.5 bg-amber-50 rounded-full" style={{ fontWeight: 500 }}>Awaiting Your Signature</span>
                )}
              </div>

              {/* Signature areas */}
              <div ref={signBlockRef} className="grid grid-cols-2 gap-6 mt-6">
                {/* Buyer signature - already signed */}
                <div>
                  <p className="text-[9px] text-gray-400 uppercase tracking-wider mb-1.5" style={{ fontWeight: 600 }}>{doc.buyerLabel}</p>
                  <p className="text-[11px] text-gray-800 mb-3" style={{ fontWeight: 500 }}>{doc.buyerName}</p>
                  <div className="w-full h-16 border border-emerald-300 bg-emerald-50/40 rounded-lg flex items-center justify-center">
                    <div className="text-center">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 mx-auto mb-0.5" />
                      <p className="text-[9px] text-emerald-600" style={{ fontWeight: 600 }}>Signed</p>
                      <p className="text-[7px] text-emerald-500">01 Mar 2026, 10:34 AM</p>
                    </div>
                  </div>
                  <p className="text-[8px] text-gray-400 mt-1">Aadhaar eSign &middot; Verified</p>
                </div>

                {/* Vendor signature - reactive to signed state */}
                <div>
                  <p className="text-[9px] text-gray-400 uppercase tracking-wider mb-1.5" style={{ fontWeight: 600 }}>{doc.recipientLabel}</p>
                  <p className="text-[11px] text-gray-800 mb-3" style={{ fontWeight: 500 }}>{doc.recipientName}</p>
                  {signerSigned ? (
                    <div className="w-full h-16 border border-emerald-300 bg-emerald-50/40 rounded-lg flex items-center justify-center">
                      <div className="text-center">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 mx-auto mb-0.5" />
                        <p className="text-[9px] text-emerald-600" style={{ fontWeight: 600 }}>Signed</p>
                        <p className="text-[7px] text-emerald-500">{new Date().toLocaleString("en-IN", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", hour12: true })}</p>
                      </div>
                    </div>
                  ) : (
                    <div className="w-full h-16 border-2 border-dashed border-indigo-400 bg-indigo-50/60 rounded-lg flex items-center justify-center relative ring-2 ring-indigo-200 ring-offset-2 animate-pulse">
                      <div className="text-center">
                        <PenLine className="w-4 h-4 text-indigo-500 mx-auto mb-0.5" />
                        <p className="text-[9px] text-indigo-600" style={{ fontWeight: 600 }}>Sign Here</p>
                        <p className="text-[7px] text-indigo-400">{signerName}</p>
                      </div>
                      <div className="absolute -top-2 -right-2 w-5 h-5 bg-indigo-600 rounded-full flex items-center justify-center">
                        <ArrowRight className="w-2.5 h-2.5 text-white" />
                      </div>
                    </div>
                  )}
                  <p className={`text-[8px] mt-1 ${signerSigned ? "text-emerald-500" : "text-amber-500"}`} style={{ fontWeight: 500 }}>
                    {signerSigned ? `${signedMethod || "Digital Signature"} \u00b7 Verified` : "Awaiting your signature"}
                  </p>
                </div>
              </div>

              {/* Document hash / integrity */}
              <div className="mt-8 p-3 bg-gray-50 rounded-lg border border-gray-100">
                <div className="flex items-center gap-1.5 mb-1">
                  <Shield className="w-3 h-3 text-gray-400" />
                  <p className="text-[8px] text-gray-500 uppercase" style={{ fontWeight: 600 }}>Document Integrity</p>
                </div>
                <p className="text-[8px] text-gray-500 font-mono break-all leading-relaxed">
                  SHA-256: c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6
                </p>
              </div>

              {/* Doclate watermark */}
              <div className="mt-10 pt-4 border-t border-gray-100 flex items-center justify-center gap-2">
                <div className="w-4 h-4 bg-[#030213] rounded flex items-center justify-center">
                  <FileText className="w-2 h-2 text-white" />
                </div>
                <span className="text-[8px] text-gray-300" style={{ fontWeight: 500 }}>
                  Generated by Doclate &middot; Aiyug Workspace &middot; SignIDed Verified
                </span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Bottom bar */}
      <div className={`flex items-center justify-between px-3 py-2 border-t border-gray-200 ${expanded ? "bg-gray-50" : "bg-[#f4f5f7] rounded-b-xl"}`}>
        <div className="flex items-center gap-1.5">
          <Lock className="w-3 h-3 text-gray-400" />
          <span className="text-[9px] text-gray-400">Read-only &middot; Tamper-evident</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Shield className="w-3 h-3 text-emerald-500" />
          <span className="text-[9px] text-emerald-600" style={{ fontWeight: 500 }}>Integrity Verified</span>
        </div>
      </div>
    </div>
  );
}

export function SignerExperience() {
  const { token: _token } = useParams();
  const [searchParams] = useSearchParams();
  const demoExpired = searchParams.get("state") === "expired";
  const demoRevoked = searchParams.get("state") === "revoked";

  const [step, setStep] = useState<SignerStep>("landing");
  const [reviewed, setReviewed] = useState(false);
  const [selectedMethod, setSelectedMethod] = useState<SigningMethod | null>(null);
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState(["", "", "", "", "", ""]);
  const [otpAttempts, setOtpAttempts] = useState(0);
  const [verifying, setVerifying] = useState(false);
  const [showDeclineConfirm, setShowDeclineConfirm] = useState(false);
  const [declineReason, setDeclineReason] = useState("");
  const [showDocViewer, setShowDocViewer] = useState(false);
  const [showSignedDocViewer, setShowSignedDocViewer] = useState(false);

  // OTP countdown timer
  const [otpCountdown, setOtpCountdown] = useState(OTP_EXPIRY_SECONDS);
  const [resendCooldown, setResendCooldown] = useState(0);

  // Aadhaar flow simulation
  const [aadhaarStep, setAadhaarStep] = useState<"redirect" | "processing" | "done">("redirect");

  const otpInputsRef = useRef<(HTMLInputElement | null)[]>([]);

  const data = { ...mockSignerData, expired: demoExpired, revoked: demoRevoked };

  // OTP countdown timer effect
  useEffect(() => {
    if (!otpSent || step !== "verify") return;
    if (otpCountdown <= 0) return;
    const timer = setInterval(() => {
      setOtpCountdown((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [otpSent, step, otpCountdown]);

  // Resend cooldown timer
  useEffect(() => {
    if (resendCooldown <= 0) return;
    const timer = setInterval(() => {
      setResendCooldown((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [resendCooldown]);

  // Aadhaar flow simulation
  useEffect(() => {
    if (step !== "aadhaar") return;
    if (aadhaarStep === "redirect") {
      const timer = setTimeout(() => setAadhaarStep("processing"), 2000);
      return () => clearTimeout(timer);
    }
    if (aadhaarStep === "processing") {
      const timer = setTimeout(() => {
        setAadhaarStep("done");
        setTimeout(() => {
          setStep("signed");
          toast.success("Aadhaar eSign completed!");
        }, 800);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [step, aadhaarStep]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  // Expired state
  if (data.expired) {
    return (
      <div className="min-h-full flex items-center justify-center bg-[#f8f9fb] p-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-lg p-8 text-center">
          <div className="w-16 h-16 rounded-full bg-amber-100 flex items-center justify-center mx-auto mb-4">
            <Clock className="w-8 h-8 text-amber-600" />
          </div>
          <h1 className="text-[20px] text-gray-900 mb-2" style={{ fontWeight: 600 }}>Link Expired</h1>
          <p className="text-[13px] text-muted-foreground mb-1">This signing request has expired.</p>
          <p className="text-[12px] text-gray-500">Ask the sender to resend with a new expiry date.</p>
          <div className="mt-6 p-3 bg-gray-50 rounded-lg text-[11px] text-muted-foreground">
            Request from {data.senderOrg} &middot; &ldquo;{data.docTitle}&rdquo;
          </div>
        </div>
      </div>
    );
  }

  // Revoked state
  if (data.revoked) {
    return (
      <div className="min-h-full flex items-center justify-center bg-[#f8f9fb] p-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-lg p-8 text-center">
          <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-4">
            <XCircle className="w-8 h-8 text-red-500" />
          </div>
          <h1 className="text-[20px] text-gray-900 mb-2" style={{ fontWeight: 600 }}>Request Revoked</h1>
          <p className="text-[13px] text-muted-foreground mb-1">This signing request was revoked by the sender.</p>
          <p className="text-[12px] text-gray-500">A new request from the sender is required.</p>
        </div>
      </div>
    );
  }

  const handleOtpInput = (index: number, value: string) => {
    if (value.length > 1) {
      const digits = value.replace(/\D/g, "").slice(0, 6).split("");
      const newOtp = [...otpCode];
      digits.forEach((d, i) => {
        if (index + i < 6) newOtp[index + i] = d;
      });
      setOtpCode(newOtp);
      const nextIdx = Math.min(5, index + digits.length - 1);
      otpInputsRef.current[nextIdx]?.focus();
      return;
    }
    const newOtp = [...otpCode];
    newOtp[index] = value.replace(/\D/g, "");
    setOtpCode(newOtp);
    if (value && index < 5) {
      otpInputsRef.current[index + 1]?.focus();
    }
  };

  const handleVerifyOtp = () => {
    if (otpCountdown <= 0) {
      toast.error("Code expired", { description: "Please resend a new code." });
      return;
    }
    setVerifying(true);
    setTimeout(() => {
      setVerifying(false);
      const code = otpCode.join("");
      if (code === "123456" || code.length === 6) {
        setStep("signed");
        toast.success("Signed successfully!");
      } else {
        const newAttempts = otpAttempts + 1;
        setOtpAttempts(newAttempts);
        const remaining = 5 - newAttempts;
        if (remaining <= 0) {
          toast.error("Too many attempts", { description: "Please wait 15 minutes before trying again." });
        } else {
          toast.error("Incorrect code", { description: `${remaining} attempt${remaining !== 1 ? "s" : ""} remaining.` });
          setOtpCode(["", "", "", "", "", ""]);
          otpInputsRef.current[0]?.focus();
        }
      }
    }, 1200);
  };

  const handleSendOtp = useCallback(() => {
    setOtpSent(true);
    setOtpCode(["", "", "", "", "", ""]);
    setOtpAttempts(0);
    setOtpCountdown(OTP_EXPIRY_SECONDS);
    setResendCooldown(RESEND_COOLDOWN_SECONDS);
    toast.info("OTP sent", { description: `A 6-digit code was sent to ${data.signerEmail}` });
  }, [data.signerEmail]);

  const handleDecline = () => {
    setStep("declined");
    toast.info("Signing declined", { description: "The sender will be notified." });
    setShowDeclineConfirm(false);
  };

  // Step indices for progress
  const allSteps = ["landing", "review", "method", "verify", "signed"];
  const stepIndex = allSteps.indexOf(step === "aadhaar" ? "verify" : step === "declined" ? "signed" : step);

  const stepLabels = ["Review", "Method", "Verify", "Done"];

  return (
    <div className="min-h-full flex flex-col bg-[#f8f9fb]">
      {/* Top bar */}
      <div className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-[#030213] rounded-lg flex items-center justify-center">
            <FileText className="w-3.5 h-3.5 text-white" />
          </div>
          <span className="text-[13px] text-gray-900" style={{ fontWeight: 600 }}>Aiyug Signing</span>
          <span className="text-[10px] text-gray-400 hidden sm:inline">&middot; SignIDed Verified</span>
        </div>
        <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
          <Lock className="w-3 h-3" /> Secure session &middot; {data.requestId}
        </div>
      </div>

      {/* Stepper */}
      {step !== "declined" && (
        <div className="flex items-center justify-center gap-0 py-4 px-4">
          {stepLabels.map((label, i) => {
            const isActive = stepIndex === i + 1;
            const isCompleted = stepIndex > i + 1;
            return (
              <div key={label} className="flex items-center">
                {i > 0 && (
                  <div className={`w-8 sm:w-12 h-0.5 transition-colors ${isCompleted || isActive ? "bg-indigo-400" : "bg-gray-200"}`} />
                )}
                <div className="flex flex-col items-center gap-1">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] transition-all ${
                    isCompleted ? "bg-emerald-500 text-white" :
                    isActive ? "bg-indigo-600 text-white ring-4 ring-indigo-100" :
                    "bg-gray-200 text-gray-500"
                  }`} style={{ fontWeight: 600 }}>
                    {isCompleted ? <CheckCircle2 className="w-3.5 h-3.5" /> : i + 1}
                  </div>
                  <span className={`text-[9px] sm:text-[10px] ${
                    isActive ? "text-indigo-700" : isCompleted ? "text-emerald-600" : "text-gray-400"
                  }`} style={{ fontWeight: isActive || isCompleted ? 500 : 400 }}>
                    {label}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Content */}
      <div className="flex-1 flex items-start justify-center px-4 py-4 sm:py-6">
        <div className={`w-full ${showDocViewer || showSignedDocViewer ? "max-w-3xl" : "max-w-lg"}`}>

          {/* Landing */}
          {step === "landing" && (
            <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8">
              <div className="w-14 h-14 rounded-xl bg-indigo-50 flex items-center justify-center mx-auto mb-5">
                <FileText className="w-7 h-7 text-indigo-600" />
              </div>
              <h1 className="text-[20px] text-gray-900 text-center mb-1" style={{ fontWeight: 600 }}>Signing Request</h1>
              <p className="text-[13px] text-muted-foreground text-center mb-6">from {data.senderName}, {data.senderOrg}</p>

              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-3 p-3 bg-[#f8f9fb] rounded-lg">
                  <FileText className="w-4 h-4 text-gray-400 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-[12px] text-gray-900 truncate" style={{ fontWeight: 500 }}>{data.docTitle}</p>
                    <p className="text-[10px] text-muted-foreground">{data.pageCount} pages &middot; Document to sign</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-[#f8f9fb] rounded-lg">
                  <Clock className="w-4 h-4 text-gray-400 shrink-0" />
                  <div>
                    <p className="text-[12px] text-gray-900" style={{ fontWeight: 500 }}>Due {data.dueDate}</p>
                    <p className="text-[10px] text-muted-foreground">Expires on {data.expiresOn}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-[#f8f9fb] rounded-lg">
                  <Hash className="w-4 h-4 text-gray-400 shrink-0" />
                  <div>
                    <p className="text-[12px] text-gray-900" style={{ fontWeight: 500 }}>Document Fingerprint</p>
                    <p className="text-[10px] text-muted-foreground font-mono">{data.docFingerprint}</p>
                  </div>
                </div>
              </div>

              <Button className="w-full" onClick={() => setStep("review")}>
                Review Document <ArrowRight className="w-4 h-4 ml-1.5" />
              </Button>

              <div className="mt-4 space-y-1.5">
                <p className="text-[10px] text-muted-foreground text-center">
                  <Lock className="w-3 h-3 inline mr-1" />
                  This link is secure and expires automatically.
                </p>
                <p className="text-[10px] text-red-500 text-center">
                  Do not share this link. It is intended for you only.
                </p>
              </div>
            </div>
          )}

          {/* Review */}
          {step === "review" && (
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <div className="p-6 sm:p-8 pb-0">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-[18px] text-gray-900" style={{ fontWeight: 600 }}>Review Document</h2>
                  <button
                    onClick={() => setStep("landing")}
                    className="flex items-center gap-1 text-[11px] text-gray-500 hover:text-gray-700"
                  >
                    <ArrowLeft className="w-3 h-3" /> Back
                  </button>
                </div>

                {/* View mode toggle */}
                <div className="flex items-center gap-2 mb-4">
                  <button
                    onClick={() => setShowDocViewer(false)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] transition-colors ${
                      !showDocViewer ? "bg-indigo-50 text-indigo-700 border border-indigo-200" : "text-gray-500 hover:bg-gray-50 border border-transparent"
                    }`}
                    style={{ fontWeight: 500 }}
                  >
                    <Eye className="w-3 h-3" /> Quick Preview
                  </button>
                  <button
                    onClick={() => setShowDocViewer(true)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] transition-colors ${
                      showDocViewer ? "bg-indigo-50 text-indigo-700 border border-indigo-200" : "text-gray-500 hover:bg-gray-50 border border-transparent"
                    }`}
                    style={{ fontWeight: 500 }}
                  >
                    <FileText className="w-3 h-3" /> Open in Doclate
                  </button>
                </div>
              </div>

              <div className="px-6 sm:px-8 pb-6 sm:pb-8">
                {!showDocViewer ? (
                  <div>
                    {/* Compact preview */}
                    <div className="bg-gray-100 rounded-xl min-h-[200px] flex items-center justify-center mb-4 relative overflow-hidden">
                      <div className="text-center">
                        <Eye className="w-8 h-8 text-gray-300 mx-auto mb-2" />
                        <p className="text-[13px] text-gray-500" style={{ fontWeight: 500 }}>Document Preview</p>
                        <p className="text-[11px] text-muted-foreground mb-3">{data.pageCount} pages &middot; Read-only</p>
                        <button
                          onClick={() => setShowDocViewer(true)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-[11px] text-indigo-600 hover:bg-indigo-50 transition-colors shadow-sm"
                          style={{ fontWeight: 500 }}
                        >
                          <FileText className="w-3 h-3" /> Open full document in Doclate
                        </button>
                      </div>
                      <div className="absolute bottom-2 right-2 bg-black/60 text-white text-[10px] px-2 py-0.5 rounded">
                        1 / {data.pageCount}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="rounded-xl overflow-hidden border border-gray-200 mb-4">
                    <DoclatePdfViewer signerName={data.signerName} />
                  </div>
                )}

                {/* Doc fingerprint */}
                <div className="flex items-center gap-2 p-2.5 bg-gray-50 rounded-lg mb-4">
                  <Shield className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] text-gray-500">Document Integrity (SHA-256)</p>
                    <p className="text-[9px] text-gray-600 font-mono truncate">{data.docSha256}</p>
                  </div>
                </div>

                {data.requireReview && (
                  <label className="flex items-start gap-2.5 p-3 bg-amber-50 border border-amber-100 rounded-lg mb-4 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={reviewed}
                      onChange={(e) => setReviewed(e.target.checked)}
                      className="mt-0.5 rounded border-gray-300"
                    />
                    <div>
                      <p className="text-[12px] text-amber-800" style={{ fontWeight: 500 }}>I have reviewed the entire document</p>
                      <p className="text-[10px] text-amber-700">This acknowledgement is recorded in the signing audit trail</p>
                    </div>
                  </label>
                )}

                <div className="flex gap-2">
                  <Button
                    className="flex-1"
                    onClick={() => setStep("method")}
                    disabled={data.requireReview && !reviewed}
                  >
                    Continue to Sign <ArrowRight className="w-4 h-4 ml-1.5" />
                  </Button>
                  <Button
                    variant="outline"
                    className="text-gray-500 hover:text-red-600 hover:border-red-200"
                    onClick={() => setShowDeclineConfirm(true)}
                  >
                    Decline
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* Method Selection */}
          {step === "method" && (
            <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8">
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-[18px] text-gray-900" style={{ fontWeight: 600 }}>Choose Signing Method</h2>
                <button
                  onClick={() => setStep("review")}
                  className="flex items-center gap-1 text-[11px] text-gray-500 hover:text-gray-700"
                >
                  <ArrowLeft className="w-3 h-3" /> Back
                </button>
              </div>
              <p className="text-[12px] text-muted-foreground mb-5">Select how you&apos;d like to sign this document.</p>

              <div className="space-y-3 mb-6">
                {data.allowedMethods.map((method) => {
                  const isSelected = selectedMethod === method;
                  return (
                    <button
                      key={method}
                      onClick={() => setSelectedMethod(method)}
                      className={`w-full flex items-start gap-3 p-4 rounded-xl border text-left transition-all ${
                        isSelected ? "border-indigo-300 bg-indigo-50/50 ring-2 ring-indigo-500/20" : "border-gray-200 bg-white hover:bg-gray-50"
                      }`}
                    >
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                        method === "aadhaar_esign" ? "bg-blue-50" : method === "dsc" ? "bg-purple-50" : "bg-emerald-50"
                      }`}>
                        {method === "aadhaar_esign" ? <Fingerprint className="w-5 h-5 text-blue-600" /> :
                         method === "dsc" ? <CreditCard className="w-5 h-5 text-purple-600" /> :
                         <Mail className="w-5 h-5 text-emerald-600" />}
                      </div>
                      <div className="flex-1">
                        <p className="text-[13px] text-gray-900" style={{ fontWeight: 500 }}>{methodLabels[method]}</p>
                        <p className="text-[11px] text-muted-foreground mt-0.5 leading-relaxed">{methodDescriptions[method]}</p>
                      </div>
                      {isSelected && <CheckCircle2 className="w-5 h-5 text-indigo-600 shrink-0 mt-1" />}
                    </button>
                  );
                })}

                {!data.allowedMethods.includes("otp_verified") && (
                  <div className="p-3 bg-gray-50 rounded-lg text-[11px] text-muted-foreground flex items-start gap-2">
                    <Info className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                    <span>OTP Verified is not available for this document type per the issuer&apos;s policy.</span>
                  </div>
                )}
              </div>

              <Button
                className="w-full"
                onClick={() => {
                  if (selectedMethod === "otp_verified") {
                    setStep("verify");
                    handleSendOtp();
                  } else if (selectedMethod === "aadhaar_esign") {
                    setAadhaarStep("redirect");
                    setStep("aadhaar");
                  } else if (selectedMethod === "dsc") {
                    toast.info("DSC Signing", { description: "Your browser will prompt you to select a signing certificate. (Demo)" });
                    setTimeout(() => setStep("signed"), 2000);
                  }
                }}
                disabled={!selectedMethod}
              >
                Continue <ArrowRight className="w-4 h-4 ml-1.5" />
              </Button>
            </div>
          )}

          {/* Aadhaar eSign Flow */}
          {step === "aadhaar" && (
            <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 text-center">
              {aadhaarStep === "redirect" && (
                <div>
                  <div className="w-14 h-14 rounded-xl bg-blue-50 flex items-center justify-center mx-auto mb-4">
                    <Fingerprint className="w-7 h-7 text-blue-600" />
                  </div>
                  <h2 className="text-[18px] text-gray-900 mb-2" style={{ fontWeight: 600 }}>Redirecting to eSign Service</h2>
                  <p className="text-[12px] text-muted-foreground mb-6">
                    You&apos;ll be redirected to a licensed eSign service provider for Aadhaar-based signing.
                  </p>
                  <div className="flex items-center justify-center gap-2 text-[11px] text-blue-600 mb-4">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span style={{ fontWeight: 500 }}>Connecting to eSign gateway...</span>
                  </div>
                  <div className="p-3 bg-blue-50 rounded-lg text-[10px] text-blue-700">
                    <p style={{ fontWeight: 500 }}>Privacy notice:</p>
                    <p className="mt-0.5">Only the document hash (fingerprint) is submitted for signing. Your document content is never shared with the eSign provider.</p>
                  </div>
                </div>
              )}
              {aadhaarStep === "processing" && (
                <div>
                  <div className="w-14 h-14 rounded-xl bg-blue-50 flex items-center justify-center mx-auto mb-4">
                    <Loader2 className="w-7 h-7 text-blue-600 animate-spin" />
                  </div>
                  <h2 className="text-[18px] text-gray-900 mb-2" style={{ fontWeight: 600 }}>Processing eSign</h2>
                  <p className="text-[12px] text-muted-foreground mb-4">
                    Verifying your identity and applying the digital signature...
                  </p>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-[11px] text-emerald-600">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Aadhaar authentication successful</span>
                    </div>
                    <div className="flex items-center gap-2 text-[11px] text-blue-600">
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>Applying digital signature...</span>
                    </div>
                  </div>
                </div>
              )}
              {aadhaarStep === "done" && (
                <div>
                  <div className="w-14 h-14 rounded-xl bg-emerald-50 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-7 h-7 text-emerald-600" />
                  </div>
                  <h2 className="text-[18px] text-gray-900 mb-2" style={{ fontWeight: 600 }}>eSign Complete</h2>
                  <p className="text-[12px] text-muted-foreground">Redirecting back...</p>
                </div>
              )}
            </div>
          )}

          {/* Verify (OTP) */}
          {step === "verify" && (
            <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8">
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-[18px] text-gray-900" style={{ fontWeight: 600 }}>Verify Your Identity</h2>
                <button
                  onClick={() => setStep("method")}
                  className="flex items-center gap-1 text-[11px] text-gray-500 hover:text-gray-700"
                >
                  <ArrowLeft className="w-3 h-3" /> Back
                </button>
              </div>
              <p className="text-[12px] text-muted-foreground mb-6">
                A 6-digit code was sent to <span style={{ fontWeight: 500 }}>{data.signerEmail}</span>
              </p>

              {/* OTP Input */}
              <div className="flex justify-center gap-2 sm:gap-3 mb-4">
                {otpCode.map((digit, i) => (
                  <input
                    key={`otp-${i}`}
                    ref={(el) => { otpInputsRef.current[i] = el; }}
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    value={digit}
                    onChange={(e) => handleOtpInput(i, e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Backspace" && !digit && i > 0) {
                        otpInputsRef.current[i - 1]?.focus();
                      }
                      if (e.key === "Enter" && otpCode.every((d) => d !== "")) {
                        handleVerifyOtp();
                      }
                    }}
                    className={`w-10 h-12 sm:w-11 sm:h-13 text-center text-[18px] sm:text-[20px] border rounded-lg bg-[#f8f9fb] outline-none transition-all ${
                      otpCountdown <= 0 ? "border-red-300 bg-red-50/30" :
                      digit ? "border-indigo-300 ring-1 ring-indigo-200" : "border-gray-200 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-300"
                    }`}
                    style={{ fontWeight: 600 }}
                    disabled={otpAttempts >= 5 || otpCountdown <= 0}
                  />
                ))}
              </div>

              {/* Countdown */}
              <div className="flex items-center justify-center gap-2 mb-5">
                <Clock className={`w-3 h-3 ${otpCountdown <= 60 ? "text-red-500" : "text-gray-400"}`} />
                <span className={`text-[11px] ${otpCountdown <= 60 ? "text-red-600" : "text-muted-foreground"}`} style={{ fontWeight: otpCountdown <= 60 ? 500 : 400 }}>
                  {otpCountdown > 0 ? `Code expires in ${formatTime(otpCountdown)}` : "Code expired \u2014 resend to get a new one"}
                </span>
              </div>

              <Button
                className="w-full mb-3"
                onClick={handleVerifyOtp}
                disabled={otpCode.some((d) => !d) || verifying || otpAttempts >= 5 || otpCountdown <= 0}
              >
                {verifying ? (
                  <div className="flex items-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin" /> Verifying...
                  </div>
                ) : "Verify & Sign"}
              </Button>

              <div className="flex items-center justify-center gap-3">
                <button
                  className={`text-[12px] transition-colors ${
                    resendCooldown > 0 ? "text-gray-400 cursor-not-allowed" : "text-indigo-600 hover:underline"
                  }`}
                  disabled={resendCooldown > 0}
                  onClick={() => {
                    handleSendOtp();
                    toast.info("New code sent", { description: "Previous code has been invalidated." });
                  }}
                >
                  {resendCooldown > 0 ? `Resend in ${resendCooldown}s` : "Resend code"}
                </button>
              </div>

              {otpAttempts >= 5 && (
                <div className="mt-3 p-3 bg-red-50 border border-red-100 rounded-lg text-[11px] text-red-700 text-center">
                  <AlertTriangle className="w-3.5 h-3.5 inline mr-1" />
                  Too many incorrect attempts. Please wait 15 minutes before trying again.
                </div>
              )}

              {otpAttempts > 0 && otpAttempts < 5 && (
                <p className="text-[10px] text-gray-400 text-center mt-3">
                  {5 - otpAttempts} attempt{5 - otpAttempts !== 1 ? "s" : ""} remaining
                </p>
              )}
            </div>
          )}

          {/* Signed Confirmation */}
          {step === "signed" && (
            <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 text-center">
              <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-8 h-8 text-emerald-600" />
              </div>
              <h2 className="text-[22px] text-gray-900 mb-2" style={{ fontWeight: 600 }}>Signed Successfully</h2>
              <p className="text-[13px] text-muted-foreground mb-1">
                {new Date().toLocaleString("en-IN", { dateStyle: "long", timeStyle: "short" })} IST
              </p>
              <p className="text-[11px] text-gray-400 mb-4">
                via {selectedMethod ? methodLabels[selectedMethod] : "Digital Signature"}
              </p>

              {/* Evidence summary */}
              <div className="bg-gray-50 rounded-xl p-4 mb-4 text-left space-y-2">
                <p className="text-[10px] text-gray-500 uppercase tracking-wider" style={{ fontWeight: 600 }}>Signing Evidence</p>
                <div className="flex items-center gap-2 text-[11px]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  <span className="text-gray-700">Document integrity verified (SHA-256 match)</span>
                </div>
                <div className="flex items-center gap-2 text-[11px]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  <span className="text-gray-700">Signer identity verified ({selectedMethod ? methodLabels[selectedMethod] : "DSC"})</span>
                </div>
                <div className="flex items-center gap-2 text-[11px]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  <span className="text-gray-700">Audit trail recorded with timestamp & IP</span>
                </div>
              </div>

              <div className="p-3 bg-indigo-50 border border-indigo-100 rounded-lg">
                <div className="flex items-center justify-center gap-2 mb-1">
                  <Shield className="w-4 h-4 text-indigo-600" />
                  <span className="text-[12px] text-indigo-700" style={{ fontWeight: 500 }}>SignIDed Verification Code</span>
                </div>
                <code className="text-[16px] text-indigo-700 font-mono tracking-wider" style={{ fontWeight: 700 }}>AYG-SGN-DEMO42</code>
                <p className="text-[9px] text-indigo-500 mt-1">Anyone can verify this signature at signided.aiyug.com/verify</p>
              </div>

              {/* View signed document toggle */}
              {showSignedDocViewer && (
                <div className="rounded-xl overflow-hidden border border-gray-200 mb-4 mt-4 text-left">
                  <DoclatePdfViewer
                    signerName={data.signerName}
                    signerSigned={true}
                    signedMethod={selectedMethod ? methodLabels[selectedMethod] : "Digital Signature"}
                  />
                </div>
              )}

              <Button
                variant="outline"
                className="w-full mt-4 text-[12px]"
                onClick={() => setShowSignedDocViewer(!showSignedDocViewer)}
              >
                <Eye className="w-3.5 h-3.5 mr-1.5" />
                {showSignedDocViewer ? "Hide Signed Document" : "View Signed Document in Doclate"}
              </Button>

              <div className="flex flex-col sm:flex-row gap-2 mt-3">
                <Button variant="outline" className="flex-1" onClick={() => toast.success("Downloading signed PDF... (Demo)")}>
                  <Download className="w-4 h-4 mr-1.5" /> Download Signed PDF
                </Button>
                <Button variant="outline" className="flex-1" onClick={() => { navigator.clipboard.writeText("https://signided.aiyug.com/verify?uvc=AYG-SGN-DEMO42").catch((_e) => {}); toast.success("Verification link copied"); }}>
                  <Copy className="w-4 h-4 mr-1.5" /> Copy Verify Link
                </Button>
              </div>

              <Button className="w-full mt-3" variant="ghost" onClick={() => toast.info("Session complete. You can close this tab.")}>
                Done
              </Button>
            </div>
          )}

          {/* Declined state */}
          {step === "declined" && (
            <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 text-center">
              <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
                <XCircle className="w-8 h-8 text-gray-400" />
              </div>
              <h2 className="text-[20px] text-gray-900 mb-2" style={{ fontWeight: 600 }}>Signing Declined</h2>
              <p className="text-[13px] text-muted-foreground mb-1">
                You have declined to sign &ldquo;{data.docTitle}&rdquo;.
              </p>
              {declineReason && (
                <p className="text-[12px] text-gray-500 mt-2">
                  Reason: &ldquo;{declineReason}&rdquo;
                </p>
              )}
              <p className="text-[11px] text-gray-400 mt-4">
                The sender ({data.senderName}) has been notified. If this was a mistake, ask them to resend the request.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Decline confirmation dialog */}
      {showDeclineConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40" onClick={() => setShowDeclineConfirm(false)} />
          <div className="relative z-10 w-full max-w-[400px] bg-white rounded-2xl shadow-2xl overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-100 flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-red-50 flex items-center justify-center">
                <AlertTriangle className="w-4.5 h-4.5 text-red-500" />
              </div>
              <div>
                <p className="text-[14px] text-gray-900" style={{ fontWeight: 600 }}>Decline to Sign?</p>
                <p className="text-[11px] text-gray-500">This action will notify the sender</p>
              </div>
              <button onClick={() => setShowDeclineConfirm(false)} className="ml-auto p-1 hover:bg-gray-100 rounded-lg">
                <X className="w-4 h-4 text-gray-400" />
              </button>
            </div>
            <div className="px-5 py-4">
              <p className="text-[12px] text-gray-600 mb-3">
                Optionally provide a reason for declining:
              </p>
              <textarea
                value={declineReason}
                onChange={(e) => setDeclineReason(e.target.value)}
                placeholder="e.g., The contract terms need revision..."
                className="w-full h-20 px-3 py-2 border border-gray-200 rounded-lg text-[12px] text-gray-700 outline-none focus:ring-2 focus:ring-red-200 focus:border-red-300 resize-none"
              />
            </div>
            <div className="px-5 py-3 bg-gray-50 flex items-center justify-end gap-2">
              <button
                onClick={() => setShowDeclineConfirm(false)}
                className="px-4 py-2 text-[12px] text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                style={{ fontWeight: 500 }}
              >
                Cancel
              </button>
              <button
                onClick={handleDecline}
                className="px-4 py-2 text-[12px] text-white bg-red-600 hover:bg-red-700 rounded-lg transition-colors"
                style={{ fontWeight: 600 }}
              >
                Decline Signing
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="border-t border-gray-200 bg-white px-4 py-3">
        <div className="flex items-center justify-center gap-2">
          <Shield className="w-3 h-3 text-gray-300" />
          <p className="text-[10px] text-muted-foreground">
            Powered by <span style={{ fontWeight: 500 }}>Aiyug Workspace</span> &middot; <span style={{ fontWeight: 500 }}>SignIDed</span> verified &middot; Electronic signatures have legal recognition when applied as prescribed under applicable law.
          </p>
        </div>
      </div>
    </div>
  );
}
