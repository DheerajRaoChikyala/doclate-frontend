import { useState, useMemo } from "react";
import { useNavigate, useSearchParams } from "react-router";
import {
  PenTool, Clock, CheckCircle2, AlertTriangle, XCircle, BarChart3,
  Search, Filter, Plus, MoreHorizontal, Send, ChevronDown, Copy,
  Timer, RefreshCw, Eye, ArrowUpRight, Bell, TrendingUp, AlertCircle,
  CalendarDays, Users, FileText, Shield, ChevronRight, Mail, Zap,
} from "lucide-react";
import { Button } from "./ui/button";
import { toast } from "sonner";
import {
  mockSigningRequests, signingStatusLabels, signingStatusColors,
  methodLabels, signerStatusLabels,
  type SigningRequest, type SigningStatus, type DocCategory,
} from "../data/signing-data";
import { findDocumentByDocId } from "../data/mock-data";

type TabId = "overview" | "all" | "awaiting" | "in_progress" | "completed" | "expired" | "revoked" | "settings";

const tabs: { id: TabId; label: string; icon: React.ElementType; statusFilter?: SigningStatus }[] = [
  { id: "overview", label: "Overview", icon: BarChart3 },
  { id: "all", label: "All Requests", icon: FileText },
  { id: "awaiting", label: "Awaiting", icon: Clock, statusFilter: "awaiting" },
  { id: "in_progress", label: "In Progress", icon: RefreshCw, statusFilter: "in_progress" },
  { id: "completed", label: "Completed", icon: CheckCircle2, statusFilter: "completed" },
  { id: "expired", label: "Expired", icon: Timer, statusFilter: "expired" },
  { id: "revoked", label: "Revoked", icon: XCircle, statusFilter: "revoked" },
  { id: "settings", label: "Settings", icon: Shield },
];

export function SigningPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const tabParam = (searchParams.get("tab") || "overview") as TabId;
  const [activeTab, setActiveTab] = useState<TabId>(tabParam);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [methodFilter, setMethodFilter] = useState<string>("all");
  const [showFilters, setShowFilters] = useState(false);
  const [rowActionId, setRowActionId] = useState<string | null>(null);

  const requests = mockSigningRequests;

  const handleTabChange = (tab: TabId) => {
    setActiveTab(tab);
    setSearchParams({ tab });
  };

  const filteredRequests = useMemo(() => {
    const tabDef = tabs.find((t) => t.id === activeTab);
    let result = [...requests];
    if (tabDef?.statusFilter) {
      result = result.filter((r) => r.status === tabDef.statusFilter);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (r) =>
          r.docTitle.toLowerCase().includes(q) ||
          r.requestId.toLowerCase().includes(q) ||
          r.signers.some((s) => s.email.toLowerCase().includes(q) || s.name.toLowerCase().includes(q))
      );
    }
    if (categoryFilter !== "all") {
      result = result.filter((r) => r.category === categoryFilter);
    }
    if (methodFilter !== "all") {
      result = result.filter((r) =>
        r.signers.some((s) => s.methodAllowed.includes(methodFilter as never))
      );
    }
    return result;
  }, [requests, activeTab, searchQuery, categoryFilter, methodFilter]);

  // KPIs
  const kpis = useMemo(() => {
    const pending = requests.filter((r) => r.status === "awaiting" || r.status === "in_progress").length;
    const completed7d = requests.filter((r) => r.status === "completed").length;
    const expired7d = requests.filter((r) => r.status === "expired").length;
    const revoked7d = requests.filter((r) => r.status === "revoked").length;
    return [
      { label: "Pending", value: pending, icon: Clock, color: "text-amber-600", bg: "bg-amber-50" },
      { label: "Completed (30d)", value: completed7d, icon: CheckCircle2, color: "text-emerald-600", bg: "bg-emerald-50" },
      { label: "Expired (30d)", value: expired7d, icon: Timer, color: "text-gray-500", bg: "bg-gray-100" },
      { label: "Revoked (30d)", value: revoked7d, icon: XCircle, color: "text-red-600", bg: "bg-red-50" },
      { label: "Median Time", value: "4.2h", icon: TrendingUp, color: "text-indigo-600", bg: "bg-indigo-50" },
      { label: "Delivery Health", value: "99.1%", icon: Zap, color: "text-emerald-600", bg: "bg-emerald-50" },
    ];
  }, [requests]);

  const actionQueue = useMemo(() => {
    const expiringSoon = requests.filter(
      (r) => (r.status === "awaiting" || r.status === "in_progress") && new Date(r.expiresAt).getTime() - Date.now() < 48 * 60 * 60 * 1000
    );
    const remindersDue = requests.filter((r) => r.status === "awaiting");
    return { expiringSoon, remindersDue };
  }, [requests]);

  const renderStatusBadge = (status: SigningStatus) => {
    const sc = signingStatusColors[status];
    return (
      <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] ${sc.bg} ${sc.text}`} style={{ fontWeight: 500 }}>
        <span className={`w-1.5 h-1.5 rounded-full ${sc.dot}`} />
        {signingStatusLabels[status]}
      </span>
    );
  };

  const renderProgress = (req: SigningRequest) => {
    const signed = req.signers.filter((s) => s.status === "signed").length;
    return (
      <span className="text-[12px] text-gray-600">
        {signed}/{req.signers.length} signed
      </span>
    );
  };

  const renderOverview = () => (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div key={kpi.label} className="bg-white rounded-xl border border-gray-200 p-4">
              <div className="flex items-center gap-2 mb-2">
                <div className={`w-8 h-8 rounded-lg ${kpi.bg} flex items-center justify-center`}>
                  <Icon className={`w-4 h-4 ${kpi.color}`} />
                </div>
              </div>
              <p className="text-[20px] text-gray-900" style={{ fontWeight: 700 }}>
                {typeof kpi.value === "number" ? kpi.value : kpi.value}
              </p>
              <p className="text-[11px] text-muted-foreground mt-0.5">{kpi.label}</p>
            </div>
          );
        })}
      </div>

      {/* Action Queue */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Expiring Soon */}
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle className="w-4 h-4 text-amber-500" />
            <h3 className="text-[14px] text-gray-900" style={{ fontWeight: 600 }}>Expiring Soon</h3>
            <span className="ml-auto text-[11px] text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full" style={{ fontWeight: 500 }}>
              {actionQueue.expiringSoon.length}
            </span>
          </div>
          {actionQueue.expiringSoon.length === 0 ? (
            <p className="text-[12px] text-muted-foreground py-4 text-center">No requests expiring soon.</p>
          ) : (
            <div className="space-y-2">
              {actionQueue.expiringSoon.map((req) => (
                <div key={req.id} className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-gray-50 cursor-pointer" onClick={() => navigate(`/signing/${req.id}`)}>
                  <div className="flex-1 min-w-0">
                    <p className="text-[12px] text-gray-900 truncate" style={{ fontWeight: 500 }}>{req.docTitle}</p>
                    <p className="text-[10px] text-muted-foreground">{req.requestId} &middot; Expires {new Date(req.expiresAt).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}</p>
                  </div>
                  <Button variant="outline" size="sm" className="text-[11px] h-7" onClick={(e) => { e.stopPropagation(); toast.success("Reminder sent"); }}>
                    <Send className="w-3 h-3 mr-1" /> Remind
                  </Button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Reminders Due */}
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <div className="flex items-center gap-2 mb-4">
            <Bell className="w-4 h-4 text-blue-500" />
            <h3 className="text-[14px] text-gray-900" style={{ fontWeight: 600 }}>Awaiting Signatures</h3>
            <span className="ml-auto text-[11px] text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full" style={{ fontWeight: 500 }}>
              {actionQueue.remindersDue.length}
            </span>
          </div>
          {actionQueue.remindersDue.length === 0 ? (
            <p className="text-[12px] text-muted-foreground py-4 text-center">No pending requests.</p>
          ) : (
            <div className="space-y-2">
              {actionQueue.remindersDue.map((req) => (
                <div key={req.id} className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-gray-50 cursor-pointer" onClick={() => navigate(`/signing/${req.id}`)}>
                  <div className="flex-1 min-w-0">
                    <p className="text-[12px] text-gray-900 truncate" style={{ fontWeight: 500 }}>{req.docTitle}</p>
                    <p className="text-[10px] text-muted-foreground">
                      {req.signers.filter((s) => s.status !== "signed").map((s) => s.name).join(", ")}
                    </p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-gray-300" />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Recent Completions */}
      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <h3 className="text-[14px] text-gray-900 mb-4" style={{ fontWeight: 600 }}>Recent Completions</h3>
        {requests.filter((r) => r.status === "completed").length === 0 ? (
          <p className="text-[12px] text-muted-foreground py-4 text-center">No completed signing requests yet.</p>
        ) : (
          <div className="space-y-2">
            {requests.filter((r) => r.status === "completed").slice(0, 5).map((req) => (
              <div key={req.id} className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-gray-50 cursor-pointer" onClick={() => navigate(`/signing/${req.id}`)}>
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-[12px] text-gray-900 truncate" style={{ fontWeight: 500 }}>{req.docTitle}</p>
                  <p className="text-[10px] text-muted-foreground">{req.requestId} &middot; Completed {req.completedAt ? new Date(req.completedAt).toLocaleDateString("en-IN", { day: "numeric", month: "short" }) : ""}</p>
                </div>
                {req.uvc && (
                  <span className="text-[10px] text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded" style={{ fontWeight: 500 }}>
                    UVC: {req.uvc}
                  </span>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  const renderRequestsTable = () => (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search doc name, ID, signer email..."
            className="w-full h-9 pl-10 pr-4 bg-[#f8f9fb] rounded-lg text-[13px] border border-gray-200 outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={() => setShowFilters(!showFilters)}>
            <Filter className="w-3.5 h-3.5 mr-1.5" /> Filters
            {(categoryFilter !== "all" || methodFilter !== "all") && (
              <span className="ml-1 w-4 h-4 rounded-full bg-indigo-600 text-white text-[9px] flex items-center justify-center">!</span>
            )}
          </Button>
          <Button size="sm" onClick={() => navigate("/signing/new")}>
            <Plus className="w-3.5 h-3.5 mr-1.5" /> New Request
          </Button>
        </div>
      </div>

      {/* Filters */}
      {showFilters && (
        <div className="bg-white rounded-xl border border-gray-200 p-4 flex flex-wrap gap-3 items-end">
          <div>
            <label className="text-[11px] text-gray-500 mb-1 block" style={{ fontWeight: 500 }}>Category</label>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="h-8 px-3 bg-[#f8f9fb] rounded-lg text-[12px] border border-gray-200 outline-none"
            >
              <option value="all">All Categories</option>
              {["Legal", "HR", "Finance", "Internal", "Vendor", "Board"].map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-[11px] text-gray-500 mb-1 block" style={{ fontWeight: 500 }}>Method</label>
            <select
              value={methodFilter}
              onChange={(e) => setMethodFilter(e.target.value)}
              className="h-8 px-3 bg-[#f8f9fb] rounded-lg text-[12px] border border-gray-200 outline-none"
            >
              <option value="all">All Methods</option>
              <option value="otp_verified">OTP Verified</option>
              <option value="aadhaar_esign">Aadhaar eSign</option>
              <option value="dsc">DSC</option>
            </select>
          </div>
          <Button variant="ghost" size="sm" className="text-[11px]" onClick={() => { setCategoryFilter("all"); setMethodFilter("all"); }}>
            Clear filters
          </Button>
        </div>
      )}

      {/* Table */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100 bg-[#fafafa]">
                <th className="text-left px-4 py-3 text-[11px] text-gray-500" style={{ fontWeight: 600 }}>Document</th>
                <th className="text-left px-4 py-3 text-[11px] text-gray-500 hidden sm:table-cell" style={{ fontWeight: 600 }}>Category</th>
                <th className="text-left px-4 py-3 text-[11px] text-gray-500" style={{ fontWeight: 600 }}>Status</th>
                <th className="text-left px-4 py-3 text-[11px] text-gray-500 hidden md:table-cell" style={{ fontWeight: 600 }}>Progress</th>
                <th className="text-left px-4 py-3 text-[11px] text-gray-500 hidden lg:table-cell" style={{ fontWeight: 600 }}>Due</th>
                <th className="text-left px-4 py-3 text-[11px] text-gray-500 hidden lg:table-cell" style={{ fontWeight: 600 }}>Owner</th>
                <th className="px-4 py-3 text-[11px] text-gray-500 w-10" style={{ fontWeight: 600 }}></th>
              </tr>
            </thead>
            <tbody>
              {filteredRequests.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-12">
                    <PenTool className="w-8 h-8 text-gray-200 mx-auto mb-2" />
                    <p className="text-[13px] text-muted-foreground">No signing requests found.</p>
                    <p className="text-[11px] text-muted-foreground mt-1">Create your first request to get started.</p>
                  </td>
                </tr>
              ) : (
                filteredRequests.map((req) => (
                  <tr key={req.id} className="border-b border-gray-50 hover:bg-gray-50/50 cursor-pointer" onClick={() => navigate(`/signing/${req.id}`)}>
                    <td className="px-4 py-3">
                      <p className="text-[12px] text-gray-900 truncate max-w-[200px] lg:max-w-[300px]" style={{ fontWeight: 500 }}>{req.docTitle}</p>
                      <p className="text-[10px] text-muted-foreground">{req.requestId}</p>
                    </td>
                    <td className="px-4 py-3 hidden sm:table-cell">
                      <span className="text-[11px] text-gray-600 bg-gray-100 px-2 py-0.5 rounded">{req.category}</span>
                    </td>
                    <td className="px-4 py-3">{renderStatusBadge(req.status)}</td>
                    <td className="px-4 py-3 hidden md:table-cell">{renderProgress(req)}</td>
                    <td className="px-4 py-3 hidden lg:table-cell">
                      <span className="text-[12px] text-gray-600">
                        {new Date(req.expiresAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                      </span>
                    </td>
                    <td className="px-4 py-3 hidden lg:table-cell">
                      <span className="text-[12px] text-gray-600">{req.owner}</span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="relative">
                        <button
                          className="w-7 h-7 rounded-md hover:bg-gray-100 flex items-center justify-center"
                          onClick={(e) => { e.stopPropagation(); setRowActionId(rowActionId === req.id ? null : req.id); }}
                        >
                          <MoreHorizontal className="w-4 h-4 text-gray-400" />
                        </button>
                        {rowActionId === req.id && (
                          <div className="absolute right-0 top-full mt-1 bg-white rounded-lg shadow-xl border border-gray-200 py-1 z-20 w-48">
                            <button className="w-full text-left px-3 py-2 text-[12px] text-gray-700 hover:bg-gray-50 flex items-center gap-2" onClick={(e) => { e.stopPropagation(); navigate(`/signing/${req.id}`); setRowActionId(null); }}>
                              <Eye className="w-3.5 h-3.5" /> Open
                            </button>
                            {(() => { const doc = findDocumentByDocId(req.docId); return doc ? (
                              <button className="w-full text-left px-3 py-2 text-[12px] text-gray-700 hover:bg-gray-50 flex items-center gap-2" onClick={(e) => { e.stopPropagation(); navigate(`/editor/${doc.id}`); setRowActionId(null); }}>
                                <FileText className="w-3.5 h-3.5" /> Open Document
                              </button>
                            ) : null; })()}
                            {(req.status === "awaiting" || req.status === "in_progress") && (
                              <button className="w-full text-left px-3 py-2 text-[12px] text-gray-700 hover:bg-gray-50 flex items-center gap-2" onClick={(e) => { e.stopPropagation(); toast.success("Reminder sent to all pending signers"); setRowActionId(null); }}>
                                <Send className="w-3.5 h-3.5" /> Resend reminder
                              </button>
                            )}
                            <button className="w-full text-left px-3 py-2 text-[12px] text-gray-700 hover:bg-gray-50 flex items-center gap-2" onClick={(e) => { e.stopPropagation(); navigator.clipboard.writeText(`https://sign.aiyug.com/s/${req.id}`); toast.success("Signing link copied"); setRowActionId(null); }}>
                              <Copy className="w-3.5 h-3.5" /> Copy signing link
                            </button>
                            {(req.status === "awaiting" || req.status === "in_progress") && (
                              <button className="w-full text-left px-3 py-2 text-[12px] text-red-600 hover:bg-red-50 flex items-center gap-2" onClick={(e) => { e.stopPropagation(); toast.error("Request revoked", { description: "Signers can no longer access this request." }); setRowActionId(null); }}>
                                <XCircle className="w-3.5 h-3.5" /> Revoke request
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Status hint */}
      <div className="flex flex-wrap gap-4 text-[10px] text-muted-foreground px-1">
        <span><span className="inline-block w-1.5 h-1.5 rounded-full bg-gray-400 mr-1" /> Expired: signing link is no longer valid. You can re-send with a new expiry.</span>
        <span><span className="inline-block w-1.5 h-1.5 rounded-full bg-red-500 mr-1" /> Revoked: issuer canceled the request. A new request is required.</span>
      </div>
    </div>
  );

  const renderSettings = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <h3 className="text-[14px] text-gray-900 mb-1" style={{ fontWeight: 600 }}>Signing & Security Policies</h3>
        <p className="text-[12px] text-muted-foreground mb-6">Configure default signing behaviors by document category.</p>

        {["Legal", "HR", "Finance", "Board"].map((cat) => (
          <div key={cat} className="border border-gray-100 rounded-lg p-4 mb-4 last:mb-0">
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-[13px] text-gray-900" style={{ fontWeight: 600 }}>{cat}</h4>
              <span className="text-[10px] text-muted-foreground bg-gray-100 px-2 py-0.5 rounded">Category policy</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-[12px]">
              <div className="flex items-center justify-between p-2 bg-[#f8f9fb] rounded-lg">
                <span className="text-gray-600">Allow OTP Verified</span>
                <span className={`${cat === "Legal" || cat === "Board" ? "text-red-500" : "text-emerald-600"}`} style={{ fontWeight: 500 }}>
                  {cat === "Legal" || cat === "Board" ? "Disabled" : "Enabled"}
                </span>
              </div>
              <div className="flex items-center justify-between p-2 bg-[#f8f9fb] rounded-lg">
                <span className="text-gray-600">Allow Aadhaar eSign</span>
                <span className="text-emerald-600" style={{ fontWeight: 500 }}>Enabled</span>
              </div>
              <div className="flex items-center justify-between p-2 bg-[#f8f9fb] rounded-lg">
                <span className="text-gray-600">Allow DSC</span>
                <span className={`${cat === "HR" ? "text-red-500" : "text-emerald-600"}`} style={{ fontWeight: 500 }}>
                  {cat === "HR" ? "Disabled" : "Enabled"}
                </span>
              </div>
              <div className="flex items-center justify-between p-2 bg-[#f8f9fb] rounded-lg">
                <span className="text-gray-600">Link Expiry</span>
                <span className="text-gray-900" style={{ fontWeight: 500 }}>{cat === "Board" ? "14 days" : "7 days"}</span>
              </div>
              <div className="flex items-center justify-between p-2 bg-[#f8f9fb] rounded-lg">
                <span className="text-gray-600">Review Checkbox</span>
                <span className={`${cat === "Legal" || cat === "Board" ? "text-emerald-600" : "text-gray-400"}`} style={{ fontWeight: 500 }}>
                  {cat === "Legal" || cat === "Board" ? "Required" : "Optional"}
                </span>
              </div>
              <div className="flex items-center justify-between p-2 bg-[#f8f9fb] rounded-lg">
                <span className="text-gray-600">Evidence Auto-Attach</span>
                <span className="text-emerald-600" style={{ fontWeight: 500 }}>Enabled</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Rate Limits */}
      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <h3 className="text-[14px] text-gray-900 mb-4" style={{ fontWeight: 600 }}>Rate Limits & Retention</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {[
            { label: "OTP sends per hour", value: "5" },
            { label: "Verify attempts per hour/IP", value: "10" },
            { label: "File upload max size", value: "25 MB" },
            { label: "Audit log retention", value: "180 days (min)" },
            { label: "Signed PDF retention", value: "365 days" },
            { label: "Reminder cap per day/signer", value: "3" },
          ].map((item) => (
            <div key={item.label} className="flex items-center justify-between p-3 bg-[#f8f9fb] rounded-lg">
              <span className="text-[12px] text-gray-600">{item.label}</span>
              <span className="text-[12px] text-gray-900" style={{ fontWeight: 500 }}>{item.value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Legal Copy */}
      <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-5">
        <h3 className="text-[13px] text-indigo-900 mb-2" style={{ fontWeight: 600 }}>Legal & Compliance Notes</h3>
        <ul className="space-y-2 text-[12px] text-indigo-800">
          <li>"Electronic signatures have legal recognition when applied as prescribed under applicable law."</li>
          <li>"Aadhaar eSign is delivered via licensed eSign services and signs the document fingerprint (hash) to protect privacy."</li>
          <li>"Evidence exports include timestamps, hashes, and event logs to support audit and dispute resolution."</li>
        </ul>
      </div>
    </div>
  );

  return (
    <div className="p-4 lg:p-8 max-w-[1400px] mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="text-[20px] lg:text-[24px] text-gray-900" style={{ fontWeight: 600 }}>
            <PenTool className="w-5 h-5 lg:w-6 lg:h-6 inline mr-2 text-indigo-600" />
            Signing
          </h1>
          <p className="text-[13px] text-muted-foreground mt-0.5">Manage signing requests, track progress, and verify signed documents.</p>
        </div>
        <Button onClick={() => navigate("/signing/new")}>
          <Plus className="w-4 h-4 mr-1.5" /> New Signing Request
        </Button>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 overflow-x-auto scrollbar-hide border-b border-gray-200 mb-6">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const count = tab.statusFilter ? requests.filter((r) => r.status === tab.statusFilter).length : undefined;
          return (
            <button
              key={tab.id}
              onClick={() => handleTabChange(tab.id)}
              className={`flex items-center gap-1.5 px-3 py-2.5 text-[12px] whitespace-nowrap border-b-2 transition-colors ${
                activeTab === tab.id
                  ? "border-indigo-600 text-indigo-700"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              }`}
              style={{ fontWeight: activeTab === tab.id ? 600 : 400 }}
            >
              <Icon className="w-3.5 h-3.5" />
              {tab.label}
              {count !== undefined && count > 0 && (
                <span className={`ml-1 text-[10px] px-1.5 py-0 rounded-full ${
                  activeTab === tab.id ? "bg-indigo-100 text-indigo-700" : "bg-gray-100 text-gray-500"
                }`}>
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Content */}
      {activeTab === "overview" && renderOverview()}
      {activeTab === "settings" && renderSettings()}
      {activeTab !== "overview" && activeTab !== "settings" && renderRequestsTable()}
    </div>
  );
}