import { useState } from "react";
import { useSearchParams } from "react-router";
import {
  Shield, Search, Upload, CheckCircle2, XCircle, Clock, AlertTriangle,
  FileText, Hash, Users, CalendarDays, Copy, ChevronDown, ChevronUp,
  Info, Lock, HelpCircle, ExternalLink,
} from "lucide-react";
import { Button } from "./ui/button";
import { toast } from "sonner";
import { mockSigningRequests, mockUvcCodes, signingStatusLabels, methodLabels } from "../data/signing-data";

type VerifyResult = null | "valid" | "expired" | "revoked" | "not_found" | "hash_match" | "hash_mismatch";

export function SignidedVerify() {
  const [searchParams] = useSearchParams();
  const initialUvc = searchParams.get("uvc") || "";
  const [uvcInput, setUvcInput] = useState(initialUvc);
  const [verifying, setVerifying] = useState(false);
  const [result, setResult] = useState<VerifyResult>(null);
  const [matchedRequest, setMatchedRequest] = useState<typeof mockSigningRequests[0] | null>(null);
  const [showFaq, setShowFaq] = useState(false);
  const [uploadFile, setUploadFile] = useState<File | null>(null);
  const [uploadResult, setUploadResult] = useState<VerifyResult>(null);
  const [uploadVerifying, setUploadVerifying] = useState(false);
  const [activeTab, setActiveTab] = useState<"uvc" | "upload">("uvc");

  const handleVerifyUvc = () => {
    if (!uvcInput.trim()) return;
    setVerifying(true);
    setResult(null);
    setMatchedRequest(null);

    setTimeout(() => {
      setVerifying(false);
      const code = mockUvcCodes.find((c) => c.uvc === uvcInput.trim().toUpperCase());
      if (!code) {
        setResult("not_found");
        return;
      }
      if (code.status === "expired") {
        setResult("expired");
        return;
      }
      if (code.status === "revoked") {
        setResult("revoked");
        return;
      }
      const req = mockSigningRequests.find((r) => r.id === code.requestId);
      setMatchedRequest(req || null);
      setResult("valid");
    }, 1200);
  };

  const handleUploadVerify = () => {
    if (!uploadFile) return;
    if (!uploadFile.name.endsWith(".pdf")) {
      toast.error("Invalid file", { description: "Please upload a PDF file." });
      return;
    }
    if (uploadFile.size > 25 * 1024 * 1024) {
      toast.error("File too large", { description: "Maximum upload size is 25 MB." });
      return;
    }
    setUploadVerifying(true);
    setUploadResult(null);

    setTimeout(() => {
      setUploadVerifying(false);
      // Demo: match if file name contains "invoice" or "contract"
      if (uploadFile.name.toLowerCase().includes("invoice") || uploadFile.name.toLowerCase().includes("contract")) {
        setUploadResult("hash_match");
      } else {
        setUploadResult("hash_mismatch");
      }
    }, 1500);
  };

  const resultConfig = {
    valid: { icon: CheckCircle2, color: "text-emerald-600", bg: "bg-emerald-50", border: "border-emerald-200", label: "Valid", desc: "This document has been verified. All signatures are complete." },
    expired: { icon: Clock, color: "text-amber-600", bg: "bg-amber-50", border: "border-amber-200", label: "Expired", desc: "The verification code has expired. Contact the issuer for a new code." },
    revoked: { icon: XCircle, color: "text-red-600", bg: "bg-red-50", border: "border-red-200", label: "Revoked", desc: "This signing request was revoked by the issuer." },
    not_found: { icon: AlertTriangle, color: "text-gray-500", bg: "bg-gray-100", border: "border-gray-200", label: "Not Found", desc: "No document matches this verification code. Check the code and try again." },
    hash_match: { icon: CheckCircle2, color: "text-emerald-600", bg: "bg-emerald-50", border: "border-emerald-200", label: "Match", desc: "The uploaded PDF fingerprint matches the signed document on record." },
    hash_mismatch: { icon: XCircle, color: "text-red-600", bg: "bg-red-50", border: "border-red-200", label: "Mismatch", desc: "The uploaded PDF fingerprint does NOT match any signed document on record. The file may have been altered." },
  };

  return (
    <div className="min-h-full flex flex-col bg-[#f8f9fb]">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-4 sm:px-6 py-4">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-[#030213] rounded-lg flex items-center justify-center">
              <Shield className="w-4 h-4 text-white" />
            </div>
            <div>
              <span className="text-[15px] text-gray-900" style={{ fontWeight: 600 }}>SignIDed</span>
              <span className="text-[10px] text-muted-foreground ml-1.5 bg-gray-100 px-1.5 py-0.5 rounded">by Aiyug</span>
            </div>
          </div>
          <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
            <Lock className="w-3 h-3" /> Secure verification
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 px-4 py-8">
        <div className="max-w-2xl mx-auto">
          {/* Hero */}
          <div className="text-center mb-8">
            <h1 className="text-[24px] sm:text-[28px] text-gray-900 mb-2" style={{ fontWeight: 700 }}>Verify a Signed Document</h1>
            <p className="text-[14px] text-muted-foreground max-w-md mx-auto">
              Enter a verification code (UVC) or upload a signed PDF to confirm its authenticity.
            </p>
          </div>

          {/* Tabs */}
          <div className="flex gap-1 bg-gray-100 rounded-lg p-1 mb-6 max-w-xs mx-auto">
            <button
              onClick={() => setActiveTab("uvc")}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-md text-[12px] transition-all ${
                activeTab === "uvc" ? "bg-white shadow-sm text-gray-900" : "text-gray-500"
              }`}
              style={{ fontWeight: activeTab === "uvc" ? 500 : 400 }}
            >
              <Search className="w-3.5 h-3.5" /> UVC Code
            </button>
            <button
              onClick={() => setActiveTab("upload")}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-md text-[12px] transition-all ${
                activeTab === "upload" ? "bg-white shadow-sm text-gray-900" : "text-gray-500"
              }`}
              style={{ fontWeight: activeTab === "upload" ? 500 : 400 }}
            >
              <Upload className="w-3.5 h-3.5" /> Upload PDF
            </button>
          </div>

          {/* UVC Verify */}
          {activeTab === "uvc" && (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 mb-6">
              <label className="text-[12px] text-gray-700 mb-2 block" style={{ fontWeight: 500 }}>
                Universal Verification Code (UVC)
              </label>
              <div className="flex gap-2">
                <input
                  value={uvcInput}
                  onChange={(e) => setUvcInput(e.target.value.toUpperCase())}
                  placeholder="e.g. AYG-SGN-7K3M9P"
                  className="flex-1 h-11 px-4 bg-[#f8f9fb] rounded-lg text-[14px] font-mono border border-gray-200 outline-none focus:ring-2 focus:ring-indigo-500/20 tracking-wider"
                  onKeyDown={(e) => e.key === "Enter" && handleVerifyUvc()}
                />
                <Button onClick={handleVerifyUvc} disabled={verifying || !uvcInput.trim()} className="h-11 px-6">
                  {verifying ? "Verifying..." : "Verify"}
                </Button>
              </div>
            </div>
          )}

          {/* Upload Verify */}
          {activeTab === "upload" && (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 mb-6">
              <label className="text-[12px] text-gray-700 mb-2 block" style={{ fontWeight: 500 }}>
                Upload Signed PDF
              </label>
              <div className="border-2 border-dashed border-gray-200 rounded-xl p-6 text-center hover:border-indigo-300 transition-colors">
                <input
                  type="file"
                  accept=".pdf"
                  onChange={(e) => setUploadFile(e.target.files?.[0] || null)}
                  className="hidden"
                  id="pdf-upload"
                />
                <label htmlFor="pdf-upload" className="cursor-pointer">
                  <Upload className="w-8 h-8 text-gray-300 mx-auto mb-2" />
                  {uploadFile ? (
                    <div>
                      <p className="text-[13px] text-gray-900" style={{ fontWeight: 500 }}>{uploadFile.name}</p>
                      <p className="text-[11px] text-muted-foreground">{(uploadFile.size / 1024 / 1024).toFixed(2)} MB</p>
                    </div>
                  ) : (
                    <div>
                      <p className="text-[13px] text-gray-600">Click to upload or drag & drop</p>
                      <p className="text-[11px] text-muted-foreground mt-0.5">PDF only, max 25 MB</p>
                    </div>
                  )}
                </label>
              </div>
              <Button className="w-full mt-3" onClick={handleUploadVerify} disabled={!uploadFile || uploadVerifying}>
                {uploadVerifying ? "Comparing fingerprints..." : "Verify PDF"}
              </Button>
            </div>
          )}

          {/* UVC Result */}
          {activeTab === "uvc" && result && (
            <div className={`rounded-2xl border ${resultConfig[result].border} ${resultConfig[result].bg} p-6 mb-6`}>
              <div className="flex items-start gap-3 mb-4">
                {(() => {
                  const Icon = resultConfig[result].icon;
                  return <Icon className={`w-6 h-6 ${resultConfig[result].color} shrink-0`} />;
                })()}
                <div>
                  <h3 className="text-[16px] text-gray-900" style={{ fontWeight: 600 }}>
                    {resultConfig[result].label}
                  </h3>
                  <p className="text-[13px] text-gray-600 mt-0.5">{resultConfig[result].desc}</p>
                </div>
              </div>

              {result === "valid" && matchedRequest && (
                <div className="bg-white rounded-xl p-4 space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <div className="flex items-start gap-2 p-2 bg-[#f8f9fb] rounded-lg">
                      <FileText className="w-3.5 h-3.5 text-gray-400 mt-0.5" />
                      <div>
                        <p className="text-[10px] text-muted-foreground">Document</p>
                        <p className="text-[12px] text-gray-900" style={{ fontWeight: 500 }}>{matchedRequest.docTitle}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2 p-2 bg-[#f8f9fb] rounded-lg">
                      <CalendarDays className="w-3.5 h-3.5 text-gray-400 mt-0.5" />
                      <div>
                        <p className="text-[10px] text-muted-foreground">Completed</p>
                        <p className="text-[12px] text-gray-900" style={{ fontWeight: 500 }}>
                          {matchedRequest.completedAt ? new Date(matchedRequest.completedAt).toLocaleDateString("en-IN", { dateStyle: "medium" }) : "N/A"}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-2 p-2 bg-[#f8f9fb] rounded-lg">
                    <Hash className="w-3.5 h-3.5 text-gray-400 mt-0.5" />
                    <div className="flex-1 min-w-0">
                      <p className="text-[10px] text-muted-foreground">SHA-256 Fingerprint</p>
                      <code className="text-[11px] text-gray-700 font-mono break-all">{matchedRequest.displayFingerprint}</code>
                    </div>
                    <button onClick={() => { navigator.clipboard.writeText(matchedRequest.sha256); toast.success("SHA-256 copied"); }}>
                      <Copy className="w-3.5 h-3.5 text-gray-400 hover:text-gray-600" />
                    </button>
                  </div>

                  <div>
                    <p className="text-[10px] text-muted-foreground mb-1.5 flex items-center gap-1">
                      <Users className="w-3 h-3" /> Signers
                    </p>
                    <div className="space-y-1.5">
                      {matchedRequest.signers.map((s) => (
                        <div key={s.id} className="flex items-center gap-2 text-[11px] p-1.5 bg-[#f8f9fb] rounded">
                          <div className="w-5 h-5 rounded-full flex items-center justify-center text-white text-[8px]" style={{ backgroundColor: s.colorCode, fontWeight: 600 }}>
                            {s.name.split(" ").map((n) => n[0]).join("")}
                          </div>
                          <span className="text-gray-900" style={{ fontWeight: 500 }}>{s.name}</span>
                          <span className="text-gray-400 capitalize">&middot; {s.role}</span>
                          {s.methodUsed && <span className="text-gray-400">&middot; {methodLabels[s.methodUsed]}</span>}
                          {s.signedAt && <span className="text-gray-400 ml-auto">{new Date(s.signedAt).toLocaleDateString("en-IN", { dateStyle: "short" })}</span>}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Upload Result */}
          {activeTab === "upload" && uploadResult && (
            <div className={`rounded-2xl border ${resultConfig[uploadResult].border} ${resultConfig[uploadResult].bg} p-6 mb-6`}>
              <div className="flex items-start gap-3">
                {(() => {
                  const Icon = resultConfig[uploadResult].icon;
                  return <Icon className={`w-6 h-6 ${resultConfig[uploadResult].color} shrink-0`} />;
                })()}
                <div>
                  <h3 className="text-[16px] text-gray-900" style={{ fontWeight: 600 }}>
                    {resultConfig[uploadResult].label}
                  </h3>
                  <p className="text-[13px] text-gray-600 mt-0.5">{resultConfig[uploadResult].desc}</p>
                </div>
              </div>
            </div>
          )}

          {/* How it works + FAQ */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
            <button
              onClick={() => setShowFaq(!showFaq)}
              className="w-full flex items-center justify-between"
            >
              <h3 className="text-[14px] text-gray-900" style={{ fontWeight: 600 }}>
                <HelpCircle className="w-4 h-4 inline mr-2 text-gray-400" />
                How SignIDed Verification Works
              </h3>
              {showFaq ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
            </button>

            {showFaq && (
              <div className="mt-4 space-y-4 text-[12px] text-gray-600">
                <div>
                  <p className="text-gray-900 mb-1" style={{ fontWeight: 500 }}>What is a UVC?</p>
                  <p>A Universal Verification Code (UVC) is a unique code generated after all parties sign a document. It links to the signed document's evidence record.</p>
                </div>
                <div>
                  <p className="text-gray-900 mb-1" style={{ fontWeight: 500 }}>What does "Valid" mean?</p>
                  <p>A "Valid" result confirms that all signers completed the signing process and the document fingerprint is intact. Evidence exports include timestamps, hashes, and event logs to support audit and dispute resolution.</p>
                </div>
                <div>
                  <p className="text-gray-900 mb-1" style={{ fontWeight: 500 }}>What if the result is "Revoked"?</p>
                  <p>A "Revoked" result means the issuer canceled the signing request. The document should not be relied upon. Contact the issuing organization.</p>
                </div>
                <div>
                  <p className="text-gray-900 mb-1" style={{ fontWeight: 500 }}>Can I verify by uploading the PDF?</p>
                  <p>Yes. Upload the signed PDF and we'll compute its SHA-256 fingerprint and compare it against our records. If it matches, the document is authentic.</p>
                </div>
                <div>
                  <p className="text-gray-900 mb-1" style={{ fontWeight: 500 }}>Is my upload stored?</p>
                  <p>No. The uploaded file is only used to compute a fingerprint for comparison and is not stored on our servers.</p>
                </div>
                <div className="p-3 bg-indigo-50 rounded-lg text-[11px] text-indigo-800">
                  <p>Electronic signatures have legal recognition when applied as prescribed under applicable law. This platform provides audit evidence of signing actions. Consult your counsel for legal applicability to your use case.</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white px-4 py-4 text-center">
        <p className="text-[10px] text-muted-foreground">
          SignIDed by Aiyug Workspace &middot; Evidence exports include timestamps, hashes, and event logs to support audit and dispute resolution.
        </p>
      </footer>
    </div>
  );
}
