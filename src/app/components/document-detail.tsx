import { useState } from "react";
import { useParams, useNavigate } from "react-router";
import {
  ArrowLeft,
  FileText,
  Copy,
  Download,
  Send,
  PenTool,
  BadgeCheck,
  Eye,
  Clock,
  Shield,
  Hash,
  ExternalLink,
  Check,
  FilePen,
  QrCode,
  Link2,
  AlertCircle,
} from "lucide-react";
import { Button } from "./ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "./ui/tabs";
import {
  auditEvents,
  statusLabels,
  statusColors,
  categoryColors,
} from "../data/mock-data";
import { useAppState } from "../data/app-context";
import { toast } from "sonner";
import { getActiveSigningRequestForDoc, signingStatusLabels, signingStatusColors } from "../data/signing-data";

export function DocumentDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);
  const { documents, sendToReview, approveAndIssue, sendToSigning, exportDocument, createVersion, duplicateDocument } = useAppState();

  const doc = documents.find((d) => d.id === id);

  if (!doc) {
    return (
      <div className="p-8 flex flex-col items-center justify-center min-h-[400px]">
        <AlertCircle className="w-10 h-10 text-gray-300 mb-3" />
        <p className="text-[14px] text-gray-900" style={{ fontWeight: 500 }}>Doclate not found</p>
        <Button variant="outline" size="sm" className="mt-4" onClick={() => navigate("/files")}>
          Back to Files
        </Button>
      </div>
    );
  }

  const handleCopy = () => {
    if (doc.sha256) {
      navigator.clipboard.writeText(doc.sha256);
      setCopied(true);
      toast.success("SHA-256 copied to clipboard");
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleExport = (format: string) => {
    exportDocument(doc.id, format);
  };

  return (
    <div className="p-4 lg:p-8 max-w-[1200px] mx-auto">
      {/* Breadcrumb */}
      <button
        onClick={() => navigate("/files")}
        className="flex items-center gap-1.5 text-[12px] text-muted-foreground hover:text-gray-700 mb-4"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        Back to Files
      </button>

      {/* Header */}
      <div className="bg-white rounded-xl border border-gray-200 p-5 lg:p-6 mb-4">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 bg-gray-100 rounded-xl flex items-center justify-center shrink-0">
              <FileText className="w-5 h-5 text-gray-500" />
            </div>
            <div>
              <h1 className="text-[18px] text-gray-900" style={{ fontWeight: 600 }}>
                {doc.title}
              </h1>
              <div className="flex flex-wrap items-center gap-2 mt-1.5">
                <span className="text-[12px] text-muted-foreground">{doc.docId}</span>
                <span className="text-gray-300">·</span>
                <span className={`text-[11px] px-2 py-0.5 rounded-full border ${categoryColors[doc.category]}`}>
                  {doc.category}
                </span>
                <span className={`text-[11px] px-2 py-0.5 rounded-full border ${statusColors[doc.status]?.bg} ${statusColors[doc.status]?.text}`}>
                  {statusLabels[doc.status]}
                </span>
                <span className="text-[12px] text-muted-foreground">v{doc.version}</span>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 shrink-0">
            {doc.status === "draft" && (
              <>
                <Button variant="outline" size="sm" className="text-[12px]" onClick={() => navigate(`/editor/${doc.id}`)}>
                  <FilePen className="w-3.5 h-3.5" />
                  Edit
                </Button>
                <Button variant="outline" size="sm" className="text-[12px]" onClick={() => sendToReview(doc.id)}>
                  <Send className="w-3.5 h-3.5" />
                  Send to review
                </Button>
              </>
            )}
            {doc.status === "in_review" && (
              <Button size="sm" className="text-[12px]" onClick={() => approveAndIssue(doc.id)}>
                <BadgeCheck className="w-3.5 h-3.5" />
                Approve & Issue
              </Button>
            )}
            {doc.status === "issued" && (
              <Button size="sm" className="text-[12px]" onClick={() => sendToSigning(doc.id)}>
                <PenTool className="w-3.5 h-3.5" />
                Send to Signing
              </Button>
            )}
            <Button variant="outline" size="sm" className="text-[12px]" onClick={() => handleExport("PDF")}>
              <Download className="w-3.5 h-3.5" />
              Export
            </Button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="overview">
        <TabsList className="bg-white border border-gray-200 h-10 rounded-xl mb-4">
          <TabsTrigger value="overview" className="text-[12px]">Overview</TabsTrigger>
          <TabsTrigger value="versions" className="text-[12px]">Versions</TabsTrigger>
          <TabsTrigger value="approvals" className="text-[12px]">Approvals</TabsTrigger>
          <TabsTrigger value="exports" className="text-[12px]">Exports</TabsTrigger>
          <TabsTrigger value="links" className="text-[12px]">Links</TabsTrigger>
          <TabsTrigger value="audit" className="text-[12px]">Audit Log</TabsTrigger>
        </TabsList>

        {/* Overview */}
        <TabsContent value="overview">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Details Card */}
            <div className="bg-white rounded-xl border border-gray-200 p-5">
              <h3 className="text-[14px] text-gray-900 mb-4" style={{ fontWeight: 500 }}>Doclate Details</h3>
              <div className="space-y-3">
                <DetailRow label="Status" value={statusLabels[doc.status]} />
                <DetailRow label="Version" value={`v${doc.version}`} />
                <DetailRow label="Category" value={doc.category} />
                <DetailRow label="Owner" value={doc.owner} />
                {doc.projectName && <DetailRow label="Project" value={doc.projectName} />}
                {doc.templateName && <DetailRow label="Template" value={doc.templateName} />}
                <DetailRow label="Last Updated" value={doc.updatedAt} />
                {doc.issuedAt && <DetailRow label="Issued At" value={new Date(doc.issuedAt).toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })} />}
              </div>
            </div>

            {/* Hash & Integrity */}
            {doc.sha256 ? (
              <div className="bg-white rounded-xl border border-gray-200 p-5">
                <div className="flex items-center gap-2 mb-4">
                  <Shield className="w-4 h-4 text-emerald-600" />
                  <h3 className="text-[14px] text-gray-900" style={{ fontWeight: 500 }}>Integrity & Hash</h3>
                </div>
                <div className="bg-gray-50 rounded-lg p-4 mb-4">
                  <p className="text-[11px] text-muted-foreground mb-1" style={{ fontWeight: 500 }}>SHA-256 Fingerprint</p>
                  <div className="flex items-center gap-2">
                    <code className="text-[11px] text-gray-700 break-all flex-1 font-mono">
                      {doc.sha256}
                    </code>
                    <button
                      onClick={handleCopy}
                      className="p-1.5 hover:bg-gray-200 rounded-lg transition-colors shrink-0"
                    >
                      {copied ? (
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                      ) : (
                        <Copy className="w-3.5 h-3.5 text-gray-500" />
                      )}
                    </button>
                  </div>
                </div>
                <p className="text-[11px] text-muted-foreground leading-relaxed">
                  This fingerprint uniquely identifies the issued Doclate snapshot. It is computed using SHA-256 (NIST FIPS 180-4) over the exact PDF bytes at time of issuance.
                </p>
              </div>
            ) : (
              <div className="bg-white rounded-xl border border-gray-200 p-5">
                <div className="flex items-center gap-2 mb-4">
                  <Shield className="w-4 h-4 text-gray-400" />
                  <h3 className="text-[14px] text-gray-900" style={{ fontWeight: 500 }}>Integrity & Hash</h3>
                </div>
                <div className="flex flex-col items-center justify-center py-8 text-center">
                  <Hash className="w-8 h-8 text-gray-300 mb-2" />
                  <p className="text-[12px] text-muted-foreground">
                    Hash fingerprint will be generated when this Doclate is issued.
                  </p>
                </div>
              </div>
            )}
          </div>
        </TabsContent>

        {/* Versions */}
        <TabsContent value="versions">
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[14px] text-gray-900" style={{ fontWeight: 500 }}>Version History</h3>
              {doc.status !== "issued" && doc.status !== "signed" && (
                <Button variant="outline" size="sm" className="text-[12px]" onClick={() => createVersion(doc.id)}>Create version</Button>
              )}
            </div>

            <div className="space-y-3">
              {Array.from({ length: doc.version }, (_, i) => doc.version - i).map((v) => (
                <div key={v} className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
                  <div className="w-8 h-8 bg-white rounded-lg border border-gray-200 flex items-center justify-center text-[12px] text-gray-700" style={{ fontWeight: 500 }}>
                    v{v}
                  </div>
                  <div className="flex-1">
                    <p className="text-[12px] text-gray-900" style={{ fontWeight: 500 }}>
                      {v === doc.version ? "Current version" : `Version ${v}`}
                      {v === doc.version && doc.status === "issued" && (
                        <span className="ml-2 text-[10px] text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">
                          Issued
                        </span>
                      )}
                    </p>
                    <p className="text-[11px] text-muted-foreground">
                      {v === doc.version ? `Last updated ${doc.updatedAt}` : "Previous version"}
                    </p>
                  </div>
                  <Button variant="ghost" size="sm" className="text-[11px]" onClick={() => toast.info(`Viewing v${v}`, { description: "Version preview opened (demo mode)" })}>
                    <Eye className="w-3 h-3" />
                    View
                  </Button>
                </div>
              ))}
            </div>

            <p className="text-[11px] text-muted-foreground mt-4">
              Issuing always creates a locked version record. New version from issued doc = clone to draft.
            </p>
          </div>
        </TabsContent>

        {/* Approvals */}
        <TabsContent value="approvals">
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <h3 className="text-[14px] text-gray-900 mb-4" style={{ fontWeight: 500 }}>Approval History</h3>

            {doc.status === "draft" ? (
              <div className="flex flex-col items-center py-8">
                <Clock className="w-8 h-8 text-gray-300 mb-2" />
                <p className="text-[12px] text-muted-foreground mb-3">No approvals yet. Submit for review first.</p>
                <Button size="sm" className="text-[12px]" onClick={() => sendToReview(doc.id)}>
                  <Send className="w-3.5 h-3.5" />
                  Send to review
                </Button>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 bg-emerald-50 rounded-lg border border-emerald-200">
                  <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center">
                    <Check className="w-4 h-4 text-emerald-700" />
                  </div>
                  <div className="flex-1">
                    <p className="text-[12px] text-emerald-900" style={{ fontWeight: 500 }}>Approved by Arjun Mehta</p>
                    <p className="text-[11px] text-emerald-700">All fields verified · {doc.updatedAt}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </TabsContent>

        {/* Exports */}
        <TabsContent value="exports">
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[14px] text-gray-900" style={{ fontWeight: 500 }}>Export History</h3>
              <Button size="sm" className="text-[12px]" onClick={() => handleExport("PDF")}>
                <Download className="w-3.5 h-3.5" />
                New Export
              </Button>
            </div>

            <div className="space-y-3 mb-4">
              <div className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
                <div className="w-8 h-8 bg-red-50 rounded-lg flex items-center justify-center">
                  <FileText className="w-4 h-4 text-red-500" />
                </div>
                <div className="flex-1">
                  <p className="text-[12px] text-gray-900" style={{ fontWeight: 500 }}>PDF Export</p>
                  <p className="text-[11px] text-muted-foreground">
                    {doc.status === "issued" || doc.status === "signed" ? "No watermark" : "Watermarked (draft)"} · {doc.updatedAt}
                  </p>
                </div>
                <Button variant="ghost" size="sm" className="text-[11px]" onClick={() => toast.success("Download started", { description: "PDF file is downloading..." })}>
                  <Download className="w-3 h-3" />
                  Download
                </Button>
              </div>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
              <p className="text-[11px] text-amber-800">
                {doc.status === "draft"
                  ? "Draft exports are watermarked to prevent misuse."
                  : "Issued exports contain no draft watermark and match the stored snapshot hash."}
              </p>
            </div>

            <div className="mt-4 pt-4 border-t border-gray-100">
              <p className="text-[12px] text-gray-700 mb-2" style={{ fontWeight: 500 }}>Export formats</p>
              <div className="flex gap-2">
                <button onClick={() => handleExport("PDF")} className="text-[11px] px-2.5 py-1 bg-gray-100 rounded-lg text-gray-600 hover:bg-gray-200 transition-colors">PDF (default)</button>
                <button onClick={() => handleExport("DOCX")} className="text-[11px] px-2.5 py-1 bg-gray-100 rounded-lg text-gray-600 hover:bg-gray-200 transition-colors">DOCX</button>
                <button onClick={() => handleExport("JSON")} className="text-[11px] px-2.5 py-1 bg-gray-100 rounded-lg text-gray-600 hover:bg-gray-200 transition-colors">JSON (audit)</button>
              </div>
            </div>
          </div>
        </TabsContent>

        {/* Links */}
        <TabsContent value="links">
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <div className="flex items-center gap-2 mb-4">
              <Link2 className="w-4 h-4 text-gray-500" />
              <h3 className="text-[14px] text-gray-900" style={{ fontWeight: 500 }}>Signing & SignIDed</h3>
            </div>

            {doc.status === "signed" ? (
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-4 bg-purple-50 rounded-lg border border-purple-200">
                  <PenTool className="w-5 h-5 text-purple-600" />
                  <div className="flex-1">
                    <p className="text-[12px] text-purple-900" style={{ fontWeight: 500 }}>Signing Completed</p>
                    <p className="text-[11px] text-purple-700">All parties have signed this document.</p>
                  </div>
                  <span className="text-[11px] text-purple-600 bg-purple-100 px-2 py-0.5 rounded-full border border-purple-200">Completed</span>
                </div>

                {(() => {
                  const sr = getActiveSigningRequestForDoc(doc.docId);
                  return sr ? (
                    <button
                      onClick={() => navigate(`/signing/${sr.id}`)}
                      className="w-full flex items-center gap-3 p-3 bg-indigo-50 border border-indigo-100 rounded-lg hover:bg-indigo-100/70 transition-colors text-left"
                    >
                      <div className="w-8 h-8 rounded-lg bg-indigo-100 flex items-center justify-center shrink-0">
                        <ExternalLink className="w-4 h-4 text-indigo-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[12px] text-indigo-900" style={{ fontWeight: 500 }}>View Signing Request</p>
                        <p className="text-[10px] text-indigo-600 truncate">{sr.requestId} &middot; {signingStatusLabels[sr.status]}</p>
                      </div>
                    </button>
                  ) : null;
                })()}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <QrCode className="w-4 h-4 text-gray-500" />
                      <span className="text-[12px] text-gray-700" style={{ fontWeight: 500 }}>UVC / QR Code</span>
                    </div>
                    <p className="text-[11px] text-muted-foreground">Unique Verification Code available for QR scanning.</p>
                  </div>
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <ExternalLink className="w-4 h-4 text-gray-500" />
                      <span className="text-[12px] text-gray-700" style={{ fontWeight: 500 }}>SignIDed Verify</span>
                    </div>
                    <button onClick={() => toast.info("Opening SignIDed", { description: "Redirecting to verification portal (demo mode)" })} className="text-[11px] text-indigo-600 hover:underline">Verify on SignIDed →</button>
                  </div>
                </div>
              </div>
            ) : doc.status === "issued" ? (
              <div className="space-y-4">
                {(() => {
                  const sr = getActiveSigningRequestForDoc(doc.docId);
                  if (sr) {
                    const sc = signingStatusColors[sr.status];
                    return (
                      <div className="space-y-3">
                        <div className="flex items-center gap-3 p-4 bg-blue-50 rounded-lg border border-blue-200">
                          <PenTool className="w-5 h-5 text-blue-600" />
                          <div className="flex-1">
                            <p className="text-[12px] text-blue-900" style={{ fontWeight: 500 }}>Signing In Progress</p>
                            <p className="text-[11px] text-blue-700">{sr.requestId} &middot; {sr.signers.filter((s) => s.status === "signed").length}/{sr.signers.length} signed</p>
                          </div>
                          <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] ${sc.bg} ${sc.text}`} style={{ fontWeight: 500 }}>
                            <span className={`w-1.5 h-1.5 rounded-full ${sc.dot}`} />
                            {signingStatusLabels[sr.status]}
                          </span>
                        </div>
                        <Button variant="outline" size="sm" className="text-[12px]" onClick={() => navigate(`/signing/${sr.id}`)}>
                          <ExternalLink className="w-3.5 h-3.5" />
                          View Signing Request
                        </Button>
                      </div>
                    );
                  }
                  return (
                    <div className="space-y-4">
                      <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg border border-gray-200">
                        <PenTool className="w-5 h-5 text-gray-400" />
                        <div className="flex-1">
                          <p className="text-[12px] text-gray-700" style={{ fontWeight: 500 }}>Not sent for signing</p>
                          <p className="text-[11px] text-muted-foreground">This issued Doclate can be sent for signing.</p>
                        </div>
                      </div>
                      <Button size="sm" className="text-[12px]" onClick={() => sendToSigning(doc.id)}>
                        <Send className="w-3.5 h-3.5" />
                        Send for Signing
                      </Button>
                    </div>
                  );
                })()}
              </div>
            ) : (
              <div className="flex flex-col items-center py-8">
                <PenTool className="w-8 h-8 text-gray-300 mb-2" />
                <p className="text-[12px] text-muted-foreground">Doclate must be issued before it can be sent for signing.</p>
              </div>
            )}
          </div>
        </TabsContent>

        {/* Audit Log */}
        <TabsContent value="audit">
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <h3 className="text-[14px] text-gray-900 mb-4" style={{ fontWeight: 500 }}>Audit Trail</h3>

            <div className="relative">
              <div className="absolute left-[15px] top-0 bottom-0 w-px bg-gray-200" />
              <div className="space-y-4">
                {auditEvents.map((event) => (
                  <div key={event.id} className="relative flex gap-4 pl-0">
                    <div className={`relative z-10 w-[30px] h-[30px] rounded-full flex items-center justify-center shrink-0 ${
                      event.type === "issued" ? "bg-emerald-100" :
                      event.type === "approved" ? "bg-blue-100" :
                      event.type === "exported" ? "bg-amber-100" :
                      "bg-gray-100"
                    }`}>
                      {event.type === "created" && <FileText className="w-3.5 h-3.5 text-gray-500" />}
                      {event.type === "edited" && <FilePen className="w-3.5 h-3.5 text-gray-500" />}
                      {event.type === "submitted_for_review" && <Send className="w-3.5 h-3.5 text-gray-500" />}
                      {event.type === "approved" && <Check className="w-3.5 h-3.5 text-blue-600" />}
                      {event.type === "issued" && <BadgeCheck className="w-3.5 h-3.5 text-emerald-600" />}
                      {event.type === "exported" && <Download className="w-3.5 h-3.5 text-amber-600" />}
                    </div>
                    <div className="flex-1 pb-1">
                      <p className="text-[12px] text-gray-900" style={{ fontWeight: 500 }}>{event.description}</p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-[11px] text-muted-foreground">{event.actor}</span>
                        <span className="text-gray-300">·</span>
                        <span className="text-[11px] text-muted-foreground">
                          {new Date(event.at).toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between py-1.5">
      <span className="text-[12px] text-muted-foreground">{label}</span>
      <span className="text-[12px] text-gray-900" style={{ fontWeight: 500 }}>{value}</span>
    </div>
  );
}