import { useState, useMemo } from "react";
import { useParams, useNavigate } from "react-router";
import {
  ArrowLeft, PenTool, CheckCircle2, Clock, Eye, Send, Copy, XCircle,
  CalendarDays, Download, FileText, Shield, User, Mail, Phone,
  ChevronRight, RefreshCw, AlertTriangle, ExternalLink, Timer,
  Hash, Activity, Users, MoreHorizontal, Replace,
} from "lucide-react";
import { Button } from "./ui/button";
import { toast } from "sonner";
import {
  mockSigningRequests, mockSignEvents, signingStatusLabels, signingStatusColors,
  signerStatusLabels, methodLabels, methodDescriptions,
  type SigningRequest, type SigningStatus,
} from "../data/signing-data";
import { findDocumentByDocId } from "../data/mock-data";

type DetailTab = "overview" | "signers" | "evidence" | "activity" | "actions";

export function SigningRequestDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<DetailTab>("overview");

  const request = mockSigningRequests.find((r) => r.id === id);
  const events = mockSignEvents[id || ""] || [];
  const linkedDoc = request ? findDocumentByDocId(request.docId) : undefined;

  if (!request) {
    return (
      <div className="p-8 text-center">
        <PenTool className="w-12 h-12 text-gray-200 mx-auto mb-3" />
        <p className="text-[14px] text-gray-900" style={{ fontWeight: 500 }}>Signing request not found</p>
        <p className="text-[12px] text-muted-foreground mt-1">The request may have been deleted or you don't have access.</p>
        <Button variant="outline" className="mt-4" onClick={() => navigate("/signing")}>
          <ArrowLeft className="w-4 h-4 mr-1.5" /> Back to Signing
        </Button>
      </div>
    );
  }

  const sc = signingStatusColors[request.status];
  const signedCount = request.signers.filter((s) => s.status === "signed").length;
  const progressPercent = (signedCount / request.signers.length) * 100;

  const detailTabs: { id: DetailTab; label: string; icon: React.ElementType }[] = [
    { id: "overview", label: "Overview", icon: Eye },
    { id: "signers", label: "Signers", icon: Users },
    { id: "evidence", label: "Evidence", icon: Shield },
    { id: "activity", label: "Activity Log", icon: Activity },
    { id: "actions", label: "Actions", icon: MoreHorizontal },
  ];

  const renderOverviewTab = () => (
    <div className="space-y-6">
      {/* Status + Progress */}
      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-[14px] text-gray-900" style={{ fontWeight: 600 }}>Status & Progress</h3>
          <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[12px] ${sc.bg} ${sc.text}`} style={{ fontWeight: 500 }}>
            <span className={`w-2 h-2 rounded-full ${sc.dot}`} />
            {signingStatusLabels[request.status]}
          </span>
        </div>

        {/* Progress Bar */}
        <div className="mb-4">
          <div className="flex justify-between text-[11px] text-muted-foreground mb-1.5">
            <span>{signedCount} of {request.signers.length} signers completed</span>
            <span>{Math.round(progressPercent)}%</span>
          </div>
          <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
            <div className="h-full bg-indigo-600 rounded-full transition-all" style={{ width: `${progressPercent}%` }} />
          </div>
        </div>

        {/* Timeline Events */}
        <div className="space-y-3 mt-5">
          {[
            { label: "Created", date: request.createdAt, done: true },
            { label: "Delivered", date: request.createdAt, done: true },
            { label: "Last Viewed", date: events.find((e) => e.type === "signer.viewed")?.at, done: events.some((e) => e.type === "signer.viewed") },
            { label: "Completed", date: request.completedAt, done: request.status === "completed" },
          ].map((step, i) => (
            <div key={`timeline-${i}`} className="flex items-center gap-3">
              <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${step.done ? "bg-emerald-100" : "bg-gray-100"}`}>
                {step.done ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                ) : (
                  <Clock className="w-3.5 h-3.5 text-gray-400" />
                )}
              </div>
              <div className="flex-1">
                <p className="text-[12px] text-gray-900" style={{ fontWeight: 500 }}>{step.label}</p>
                <p className="text-[10px] text-muted-foreground">
                  {step.date ? new Date(step.date).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" }) : "Pending"}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Document Info */}
      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <h3 className="text-[14px] text-gray-900 mb-4" style={{ fontWeight: 600 }}>Document Details</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            { label: "Title", value: request.docTitle, icon: FileText },
            { label: "Request ID", value: request.requestId, icon: Hash },
            { label: "Document ID", value: request.docId, icon: FileText },
            { label: "Version", value: request.docVersionId, icon: RefreshCw },
            { label: "Category", value: request.category, icon: FileText },
            { label: "Expiry", value: new Date(request.expiresAt).toLocaleDateString("en-IN", { dateStyle: "medium" }), icon: CalendarDays },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="flex items-start gap-2.5 p-2.5 bg-[#f8f9fb] rounded-lg">
                <Icon className="w-3.5 h-3.5 text-gray-400 mt-0.5 shrink-0" />
                <div>
                  <p className="text-[10px] text-muted-foreground">{item.label}</p>
                  <p className="text-[12px] text-gray-900" style={{ fontWeight: 500 }}>{item.value}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* SHA-256 */}
        <div className="mt-3 p-2.5 bg-gray-50 border border-gray-100 rounded-lg">
          <p className="text-[10px] text-muted-foreground mb-1">SHA-256 Fingerprint</p>
          <div className="flex items-center gap-2">
            <code className="text-[11px] text-gray-700 font-mono flex-1 truncate">{request.displayFingerprint}</code>
            <button
              className="text-indigo-600 hover:text-indigo-700"
              onClick={() => { navigator.clipboard.writeText(request.sha256); toast.success("SHA-256 copied"); }}
            >
              <Copy className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Open in Doclate */}
        {linkedDoc && (
          <button
            onClick={() => navigate(`/editor/${linkedDoc.id}`)}
            className="mt-3 w-full flex items-center gap-3 p-3 bg-indigo-50 border border-indigo-100 rounded-lg hover:bg-indigo-100/70 transition-colors text-left"
          >
            <div className="w-8 h-8 rounded-lg bg-indigo-100 flex items-center justify-center shrink-0">
              <ExternalLink className="w-4 h-4 text-indigo-600" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[12px] text-indigo-900" style={{ fontWeight: 500 }}>Open in Doclate Editor</p>
              <p className="text-[10px] text-indigo-600 truncate">{linkedDoc.title} &middot; v{linkedDoc.version} &middot; {linkedDoc.status.replace("_", " ")}</p>
            </div>
            <ChevronRight className="w-4 h-4 text-indigo-400 shrink-0" />
          </button>
        )}
      </div>
    </div>
  );

  const renderSignersTab = () => (
    <div className="space-y-3">
      {request.signers.map((signer) => {
        const isSigned = signer.status === "signed";
        return (
          <div key={signer.id} className="bg-white rounded-xl border border-gray-200 p-5">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full flex items-center justify-center text-white text-[13px] shrink-0" style={{ backgroundColor: signer.colorCode, fontWeight: 600 }}>
                {signer.name.split(" ").map((n) => n[0]).join("")}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <p className="text-[13px] text-gray-900" style={{ fontWeight: 600 }}>{signer.name}</p>
                  <span className="text-[10px] text-gray-500 bg-gray-100 px-1.5 py-0.5 rounded capitalize">{signer.role}</span>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded ${
                    isSigned ? "bg-emerald-50 text-emerald-700" : signer.status === "failed" ? "bg-red-50 text-red-700" : "bg-amber-50 text-amber-700"
                  }`} style={{ fontWeight: 500 }}>
                    {signerStatusLabels[signer.status]}
                  </span>
                </div>
                <p className="text-[11px] text-muted-foreground mt-0.5">{signer.email}</p>
                {signer.phone && <p className="text-[10px] text-muted-foreground">{signer.phone}</p>}

                {/* Allowed Methods */}
                <div className="flex gap-2 mt-2">
                  {signer.methodAllowed.map((m) => (
                    <span key={m} className={`text-[10px] px-2 py-0.5 rounded border ${
                      signer.methodUsed === m ? "bg-indigo-50 border-indigo-200 text-indigo-700" : "bg-gray-50 border-gray-200 text-gray-500"
                    }`} style={{ fontWeight: signer.methodUsed === m ? 500 : 400 }}>
                      {methodLabels[m]} {signer.methodUsed === m && " (used)"}
                    </span>
                  ))}
                </div>

                {/* Signed info */}
                {isSigned && signer.signedAt && (
                  <div className="mt-2 flex items-center gap-4 text-[10px] text-muted-foreground">
                    <span>Signed: {new Date(signer.signedAt).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}</span>
                    {signer.signatureHash && <span>Hash: {signer.signatureHash}</span>}
                  </div>
                )}

                {/* Last reminder */}
                {signer.lastReminderSent && !isSigned && (
                  <p className="text-[10px] text-muted-foreground mt-1">Last reminder: {new Date(signer.lastReminderSent).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}</p>
                )}
              </div>

              {/* Actions */}
              {!isSigned && (request.status === "awaiting" || request.status === "in_progress") && (
                <div className="flex flex-col gap-1 shrink-0">
                  <Button variant="outline" size="sm" className="text-[10px] h-7" onClick={() => toast.success(`Reminder sent to ${signer.name}`)}>
                    <Send className="w-3 h-3 mr-1" /> Remind
                  </Button>
                  <Button variant="ghost" size="sm" className="text-[10px] h-7 text-gray-500" onClick={() => toast.info("Replace signer", { description: "A new signer record will be created with a full audit trail." })}>
                    <Replace className="w-3 h-3 mr-1" /> Replace
                  </Button>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );

  const renderEvidenceTab = () => (
    <div className="space-y-4">
      {request.status === "completed" ? (
        <div className="space-y-4">
          {/* Downloads */}
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <h3 className="text-[14px] text-gray-900 mb-4" style={{ fontWeight: 600 }}>Proof Pack v1</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { label: "Signed Document", desc: "Final PDF with embedded signatures", icon: FileText },
                { label: "Evidence Report", desc: "Audit timeline + integrity statement", icon: Shield },
                { label: "JSON Bundle", desc: "Machine-readable evidence export", icon: Download },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <button key={item.label} className="flex items-start gap-3 p-4 bg-[#f8f9fb] border border-gray-200 rounded-lg hover:bg-gray-50 text-left transition-colors" onClick={() => toast.success(`Downloading ${item.label}`, { description: "(Demo mode)" })}>
                    <div className="w-9 h-9 rounded-lg bg-indigo-50 flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4 text-indigo-600" />
                    </div>
                    <div>
                      <p className="text-[12px] text-gray-900" style={{ fontWeight: 500 }}>{item.label}</p>
                      <p className="text-[10px] text-muted-foreground mt-0.5">{item.desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Evidence Details */}
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <h3 className="text-[14px] text-gray-900 mb-4" style={{ fontWeight: 600 }}>Evidence Details</h3>
            <div className="space-y-3">
              <div className="p-3 bg-[#f8f9fb] rounded-lg">
                <p className="text-[10px] text-muted-foreground mb-1">Document Fingerprint (SHA-256)</p>
                <code className="text-[11px] text-gray-700 font-mono break-all">{request.sha256}</code>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3 bg-[#f8f9fb] rounded-lg">
                  <p className="text-[10px] text-muted-foreground mb-1">Request ID</p>
                  <p className="text-[12px] text-gray-900" style={{ fontWeight: 500 }}>{request.requestId}</p>
                </div>
                <div className="p-3 bg-[#f8f9fb] rounded-lg">
                  <p className="text-[10px] text-muted-foreground mb-1">Completed At</p>
                  <p className="text-[12px] text-gray-900" style={{ fontWeight: 500 }}>
                    {request.completedAt ? new Date(request.completedAt).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "medium" }) + " IST" : "N/A"}
                  </p>
                </div>
              </div>

              {/* Signers evidence table */}
              <div className="overflow-x-auto">
                <table className="w-full text-[12px]">
                  <thead>
                    <tr className="border-b border-gray-100">
                      <th className="text-left py-2 text-[10px] text-gray-500" style={{ fontWeight: 600 }}>Signer</th>
                      <th className="text-left py-2 text-[10px] text-gray-500" style={{ fontWeight: 600 }}>Role</th>
                      <th className="text-left py-2 text-[10px] text-gray-500" style={{ fontWeight: 600 }}>Method</th>
                      <th className="text-left py-2 text-[10px] text-gray-500" style={{ fontWeight: 600 }}>Signed At (IST)</th>
                      <th className="text-left py-2 text-[10px] text-gray-500" style={{ fontWeight: 600 }}>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {request.signers.map((s) => (
                      <tr key={s.id} className="border-b border-gray-50">
                        <td className="py-2 text-gray-900" style={{ fontWeight: 500 }}>{s.name}</td>
                        <td className="py-2 text-gray-600 capitalize">{s.role}</td>
                        <td className="py-2 text-gray-600">{s.methodUsed ? methodLabels[s.methodUsed] : "N/A"}</td>
                        <td className="py-2 text-gray-600">{s.signedAt ? new Date(s.signedAt).toLocaleString("en-IN", { dateStyle: "short", timeStyle: "short" }) : "N/A"}</td>
                        <td className="py-2">
                          <span className={`text-[10px] px-1.5 py-0.5 rounded ${s.status === "signed" ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>
                            {signerStatusLabels[s.status]}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Integrity Statement */}
              <div className="p-3 bg-emerald-50 border border-emerald-100 rounded-lg">
                <p className="text-[11px] text-emerald-800" style={{ fontWeight: 500 }}>Integrity Statement</p>
                <p className="text-[11px] text-emerald-700 mt-1">
                  The document fingerprint shown above matches the stored signed snapshot. Evidence exports include timestamps, hashes, and event logs to support audit and dispute resolution.
                </p>
              </div>
            </div>
          </div>

          {/* UVC */}
          {request.uvc && (
            <div className="bg-white rounded-xl border border-gray-200 p-5">
              <h3 className="text-[14px] text-gray-900 mb-3" style={{ fontWeight: 600 }}>Verification Code (UVC)</h3>
              <div className="flex items-center gap-3 p-3 bg-indigo-50 border border-indigo-100 rounded-lg">
                <Shield className="w-5 h-5 text-indigo-600 shrink-0" />
                <div className="flex-1">
                  <code className="text-[16px] text-indigo-700 font-mono tracking-wider" style={{ fontWeight: 700 }}>{request.uvc}</code>
                  <p className="text-[10px] text-indigo-600 mt-0.5">Anyone can verify this document at SignIDed</p>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="text-[11px] h-7" onClick={() => { navigator.clipboard.writeText(request.uvc || ""); toast.success("UVC copied"); }}>
                    <Copy className="w-3 h-3 mr-1" /> Copy
                  </Button>
                  <Button variant="outline" size="sm" className="text-[11px] h-7" onClick={() => navigate(`/verify?uvc=${request.uvc}`)}>
                    <ExternalLink className="w-3 h-3 mr-1" /> Verify
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-200 p-8 text-center">
          <Shield className="w-10 h-10 text-gray-200 mx-auto mb-3" />
          <p className="text-[13px] text-gray-900" style={{ fontWeight: 500 }}>Evidence not yet available</p>
          <p className="text-[12px] text-muted-foreground mt-1">Evidence pack is generated after all signers complete the signing process.</p>
        </div>
      )}
    </div>
  );

  const renderActivityTab = () => (
    <div className="bg-white rounded-xl border border-gray-200 p-5">
      <h3 className="text-[14px] text-gray-900 mb-4" style={{ fontWeight: 600 }}>Activity Log (Immutable)</h3>
      {events.length === 0 ? (
        <p className="text-[12px] text-muted-foreground py-4 text-center">No events recorded yet.</p>
      ) : (
        <div className="space-y-0">
          {events.map((event, i) => (
            <div key={event.id} className="flex gap-3 relative">
              {/* Connector line */}
              {i < events.length - 1 && (
                <div className="absolute left-[11px] top-6 bottom-0 w-px bg-gray-200" />
              )}
              <div className={`w-[22px] h-[22px] rounded-full flex items-center justify-center shrink-0 z-10 ${
                event.type.includes("completed") ? "bg-emerald-100" :
                event.type.includes("revoked") || event.type.includes("expired") ? "bg-red-100" :
                event.type.includes("otp") ? "bg-blue-100" :
                "bg-gray-100"
              }`}>
                {event.type.includes("completed") ? <CheckCircle2 className="w-3 h-3 text-emerald-600" /> :
                 event.type.includes("revoked") ? <XCircle className="w-3 h-3 text-red-600" /> :
                 event.type.includes("otp") ? <Mail className="w-3 h-3 text-blue-600" /> :
                 event.type.includes("viewed") ? <Eye className="w-3 h-3 text-gray-500" /> :
                 <Activity className="w-3 h-3 text-gray-400" />}
              </div>
              <div className="flex-1 pb-4">
                <div className="flex items-center gap-2">
                  <p className="text-[12px] text-gray-900" style={{ fontWeight: 500 }}>{event.description}</p>
                </div>
                <div className="flex items-center gap-3 mt-0.5 text-[10px] text-muted-foreground">
                  <span>{event.actor}</span>
                  <span>{new Date(event.at).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })} IST</span>
                  {event.ipMasked && <span>IP: {event.ipMasked}</span>}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  const renderActionsTab = () => (
    <div className="space-y-3">
      {(request.status === "awaiting" || request.status === "in_progress") && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button className="flex items-center gap-3 p-4 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 text-left" onClick={() => toast.success("Reminders sent to all pending signers")}>
            <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center"><Send className="w-5 h-5 text-blue-600" /></div>
            <div>
              <p className="text-[13px] text-gray-900" style={{ fontWeight: 500 }}>Resend Reminder</p>
              <p className="text-[11px] text-muted-foreground">Send reminder to all pending signers</p>
            </div>
          </button>
          <button className="flex items-center gap-3 p-4 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 text-left" onClick={() => toast.success("Expiry extended by 7 days")}>
            <div className="w-10 h-10 rounded-lg bg-amber-50 flex items-center justify-center"><Timer className="w-5 h-5 text-amber-600" /></div>
            <div>
              <p className="text-[13px] text-gray-900" style={{ fontWeight: 500 }}>Extend Expiry</p>
              <p className="text-[11px] text-muted-foreground">Add more time for signers to complete</p>
            </div>
          </button>
          <button className="flex items-center gap-3 p-4 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 text-left" onClick={() => { navigator.clipboard.writeText(`https://sign.aiyug.com/s/${request.id}`); toast.success("Signing link copied"); }}>
            <div className="w-10 h-10 rounded-lg bg-indigo-50 flex items-center justify-center"><Copy className="w-5 h-5 text-indigo-600" /></div>
            <div>
              <p className="text-[13px] text-gray-900" style={{ fontWeight: 500 }}>Copy Signing Link</p>
              <p className="text-[11px] text-muted-foreground">Share the signing link (policy dependent)</p>
            </div>
          </button>
          <button className="flex items-center gap-3 p-4 bg-white border border-red-100 rounded-xl hover:bg-red-50 text-left" onClick={() => toast.error("Request revoked", { description: "Signers can no longer access this request." })}>
            <div className="w-10 h-10 rounded-lg bg-red-50 flex items-center justify-center"><XCircle className="w-5 h-5 text-red-600" /></div>
            <div>
              <p className="text-[13px] text-red-700" style={{ fontWeight: 500 }}>Revoke Request</p>
              <p className="text-[11px] text-red-500">Cancel this signing request permanently</p>
            </div>
          </button>
        </div>
      )}
      {request.status === "expired" && (
        <div className="bg-amber-50 border border-amber-100 rounded-xl p-5 text-center">
          <Timer className="w-8 h-8 text-amber-500 mx-auto mb-2" />
          <p className="text-[13px] text-amber-800" style={{ fontWeight: 500 }}>This request has expired</p>
          <p className="text-[12px] text-amber-700 mt-1">You can create a new signing request with a fresh expiry date.</p>
          <Button className="mt-3" onClick={() => navigate("/signing/new")}>Create New Request</Button>
        </div>
      )}
      {request.status === "revoked" && (
        <div className="bg-red-50 border border-red-100 rounded-xl p-5 text-center">
          <XCircle className="w-8 h-8 text-red-400 mx-auto mb-2" />
          <p className="text-[13px] text-red-800" style={{ fontWeight: 500 }}>This request was revoked</p>
          <p className="text-[12px] text-red-600 mt-1">The issuer canceled this signing request. A new request is required.</p>
          <Button className="mt-3" onClick={() => navigate("/signing/new")}>Create New Request</Button>
        </div>
      )}
      {request.status === "completed" && (
        <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-5 text-center">
          <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto mb-2" />
          <p className="text-[13px] text-emerald-800" style={{ fontWeight: 500 }}>Signing completed</p>
          <p className="text-[12px] text-emerald-700 mt-1">All signers have completed. Evidence pack is available.</p>
        </div>
      )}
    </div>
  );

  return (
    <div className="p-4 lg:p-8 max-w-[1100px] mx-auto">
      {/* Back + Header */}
      <button onClick={() => navigate("/signing")} className="flex items-center gap-1.5 text-[12px] text-gray-500 hover:text-gray-700 mb-4">
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Signing
      </button>

      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-6">
        <div>
          <h1 className="text-[18px] lg:text-[22px] text-gray-900" style={{ fontWeight: 600 }}>{request.docTitle}</h1>
          <div className="flex items-center gap-3 mt-1 text-[12px] text-muted-foreground flex-wrap">
            <span>{request.requestId}</span>
            <span>&middot;</span>
            <span>{request.category}</span>
            <span>&middot;</span>
            <span>by {request.owner}</span>
          </div>
        </div>
        <div className="flex gap-2">
          {linkedDoc && (
            <Button variant="outline" size="sm" onClick={() => navigate(`/editor/${linkedDoc.id}`)}>
              <FileText className="w-3.5 h-3.5 mr-1.5" /> Open Document
            </Button>
          )}
          {(request.status === "awaiting" || request.status === "in_progress") && (
            <Button variant="outline" size="sm" onClick={() => toast.success("Reminder sent")}>
              <Send className="w-3.5 h-3.5 mr-1.5" /> Remind All
            </Button>
          )}
          {request.status === "completed" && (
            <Button size="sm" onClick={() => toast.success("Evidence pack downloading...")}>
              <Download className="w-3.5 h-3.5 mr-1.5" /> Download Evidence
            </Button>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 overflow-x-auto scrollbar-hide border-b border-gray-200 mb-6">
        {detailTabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-1.5 px-3 py-2.5 text-[12px] whitespace-nowrap border-b-2 transition-colors ${
                activeTab === tab.id
                  ? "border-indigo-600 text-indigo-700"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
              style={{ fontWeight: activeTab === tab.id ? 600 : 400 }}
            >
              <Icon className="w-3.5 h-3.5" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Content */}
      {activeTab === "overview" && renderOverviewTab()}
      {activeTab === "signers" && renderSignersTab()}
      {activeTab === "evidence" && renderEvidenceTab()}
      {activeTab === "activity" && renderActivityTab()}
      {activeTab === "actions" && renderActionsTab()}
    </div>
  );
}