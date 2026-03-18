import { useState } from "react";
import { useNavigate } from "react-router";
import {
  FileText,
  LayoutTemplate,
  Plus,
  ArrowUpRight,
  FilePen,
  ClipboardCheck,
  BadgeCheck,
  PenTool,
  Clock,
  Upload,
  Star,
  Lock,
  GitBranch,
  Copy,
  TrendingUp,
  Archive,
  Download,
  MoreHorizontal,
  Send,
  ChevronDown,
  AlertTriangle,
  ChevronRight,
} from "lucide-react";
import { Button } from "./ui/button";
import { statusLabels, statusColors, categoryColors } from "../data/mock-data";
import { useAppState } from "../data/app-context";
import { NewDocumentDialog } from "./new-document-dialog";
import { ImportDocumentModal } from "./import-document-modal";
import { VersionHistoryModal } from "./version-history-modal";
import type { Document } from "../data/mock-data";

export function Dashboard() {
  const navigate = useNavigate();
  const {
    documents,
    duplicateDocument,
    starDocument,
    unstarDocument,
    exportDocument,
    sendToReview,
    archiveDocument,
    createVersion,
    importDocument,
    folders,
    addFolder,
  } = useAppState();

  const [showNewDoc, setShowNewDoc] = useState(false);
  const [showImport, setShowImport] = useState(false);
  const [versionDoc, setVersionDoc] = useState<Document | null>(null);
  const [quickActionDoc, setQuickActionDoc] = useState<string | null>(null);

  const stats = [
    { label: "Draft", count: documents.filter((d) => d.status === "draft").length, icon: FilePen, color: "text-amber-600", bg: "bg-amber-50", filter: "draft" },
    { label: "In Review", count: documents.filter((d) => d.status === "in_review").length, icon: ClipboardCheck, color: "text-blue-600", bg: "bg-blue-50", filter: "in_review" },
    { label: "Issued", count: documents.filter((d) => d.status === "issued").length, icon: BadgeCheck, color: "text-emerald-600", bg: "bg-emerald-50", filter: "issued" },
    { label: "Signed", count: documents.filter((d) => d.status === "signed").length, icon: PenTool, color: "text-purple-600", bg: "bg-purple-50", filter: "signed" },
  ];

  const recentDocs = [...documents].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)).slice(0, 6);
  const starredDocs = documents.filter((d) => d.starred);
  const [showAllRecent, setShowAllRecent] = useState(false);

  const handleCreateFromTemplate = (templateId: string) => {
    if (templateId === "blank") {
      navigate("/editor/new?mode=canvas");
    } else {
      navigate(`/editor/new?template=${templateId}`);
    }
  };

  const handleCloneDocument = (docId: string) => {
    duplicateDocument(docId);
  };

  return (
    <div className="p-4 lg:p-8 max-w-[1400px] mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-4 lg:mb-8">
        <div>
          <h1 className="text-[18px] lg:text-[22px] text-gray-900" style={{ fontWeight: 600 }}>
            Good morning, Priya
          </h1>
          <p className="text-[13px] lg:text-[14px] text-muted-foreground mt-0.5">
            Here's what's happening in your workspace today.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="text-[12px]" onClick={() => setShowImport(true)}>
            <Upload className="w-3.5 h-3.5" /> Import
          </Button>
          <Button size="sm" className="text-[12px]" onClick={() => setShowNewDoc(true)}>
            <Plus className="w-3.5 h-3.5" /> New Doclate
          </Button>
        </div>
      </div>

      {/* Quick Actions - horizontal scroll on mobile */}
      <div className="flex gap-2.5 mb-4 lg:mb-8 overflow-x-auto pb-1 lg:pb-0 lg:grid lg:grid-cols-6 lg:gap-3 -mx-4 px-4 lg:mx-0 lg:px-0 scrollbar-hide">
        {[
          { label: "New Doclate", desc: "Start fresh", icon: Plus, bg: "bg-[#030213]", iconColor: "text-white", onClick: () => setShowNewDoc(true) },
          { label: "From Template", desc: "GST Compliance", icon: LayoutTemplate, bg: "bg-indigo-50", iconColor: "text-indigo-600", onClick: () => navigate("/templates") },
          { label: "Import File", desc: "PDF, DOCX, XLSX", icon: Upload, bg: "bg-amber-50", iconColor: "text-amber-600", onClick: () => setShowImport(true) },
          { label: "All Files", desc: `${documents.length} Doclates`, icon: FileText, bg: "bg-emerald-50", iconColor: "text-emerald-600", onClick: () => navigate("/files") },
          { label: "Exports", desc: "Download center", icon: Download, bg: "bg-red-50", iconColor: "text-red-600", onClick: () => navigate("/exports") },
          { label: "Templates", desc: "6 GST templates", icon: LayoutTemplate, bg: "bg-violet-50", iconColor: "text-violet-600", onClick: () => navigate("/templates") },
        ].map((action) => {
          const Icon = action.icon;
          return (
            <button
              key={action.label}
              onClick={action.onClick}
              className="flex flex-col items-center gap-1.5 lg:gap-2 p-3 lg:p-4 bg-white rounded-xl border border-gray-200 hover:border-gray-300 hover:shadow-sm transition-all text-center min-w-[100px] lg:min-w-0 shrink-0 lg:shrink"
            >
              <div className={`w-9 h-9 lg:w-10 lg:h-10 ${action.bg} rounded-lg flex items-center justify-center`}>
                <Icon className={`w-4 h-4 lg:w-5 lg:h-5 ${action.iconColor}`} />
              </div>
              <div>
                <p className="text-[11px] lg:text-[12px] text-gray-900 whitespace-nowrap" style={{ fontWeight: 500 }}>{action.label}</p>
                <p className="text-[10px] text-muted-foreground whitespace-nowrap">{action.desc}</p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Stats - horizontal scroll on mobile */}
      <div className="flex gap-2.5 mb-4 lg:mb-8 overflow-x-auto pb-1 lg:pb-0 lg:grid lg:grid-cols-4 lg:gap-3 -mx-4 px-4 lg:mx-0 lg:px-0 scrollbar-hide">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <button
              key={stat.label}
              onClick={() => navigate(`/files?status=${stat.filter}`)}
              className="bg-white rounded-xl border border-gray-200 p-3 lg:p-4 text-left hover:border-gray-300 hover:shadow-sm transition-all min-w-[130px] lg:min-w-0 shrink-0 lg:shrink"
            >
              <div className="flex items-center justify-between mb-2 lg:mb-3">
                <div className={`w-8 h-8 lg:w-9 lg:h-9 ${stat.bg} rounded-lg flex items-center justify-center`}>
                  <Icon className={`w-4 h-4 ${stat.color}`} />
                </div>
              </div>
              <p className="text-[20px] lg:text-[24px] text-gray-900" style={{ fontWeight: 600 }}>{stat.count}</p>
              <p className="text-[11px] lg:text-[12px] text-muted-foreground mt-0.5">{stat.label}</p>
            </button>
          );
        })}
      </div>

      {/* Signing: Needs Your Attention */}
      <div className="bg-white rounded-xl border border-gray-200 mb-4 lg:mb-6">
        <div className="flex items-center justify-between p-4 lg:px-6 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <PenTool className="w-4 h-4 text-indigo-500" />
            <h2 className="text-[15px] text-gray-900" style={{ fontWeight: 500 }}>Needs Your Attention</h2>
          </div>
          <Button variant="ghost" size="sm" onClick={() => navigate("/signing")} className="text-[12px] gap-1">
            View Signing <ChevronRight className="w-3.5 h-3.5" />
          </Button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-gray-100">
          <button onClick={() => navigate("/signing?tab=awaiting")} className="flex items-center gap-3 p-4 hover:bg-gray-50 transition-colors text-left">
            <div className="w-9 h-9 rounded-lg bg-amber-50 flex items-center justify-center shrink-0">
              <PenTool className="w-4 h-4 text-amber-600" />
            </div>
            <div>
              <p className="text-[20px] text-gray-900" style={{ fontWeight: 600 }}>2</p>
              <p className="text-[11px] text-muted-foreground">Awaiting your signature</p>
            </div>
          </button>
          <button onClick={() => navigate("/signing?tab=awaiting")} className="flex items-center gap-3 p-4 hover:bg-gray-50 transition-colors text-left">
            <div className="w-9 h-9 rounded-lg bg-red-50 flex items-center justify-center shrink-0">
              <AlertTriangle className="w-4 h-4 text-red-500" />
            </div>
            <div>
              <p className="text-[20px] text-gray-900" style={{ fontWeight: 600 }}>1</p>
              <p className="text-[11px] text-muted-foreground">Expiring within 24 hours</p>
            </div>
          </button>
          <button onClick={() => navigate("/signing?tab=in_progress")} className="flex items-center gap-3 p-4 hover:bg-gray-50 transition-colors text-left">
            <div className="w-9 h-9 rounded-lg bg-blue-50 flex items-center justify-center shrink-0">
              <Clock className="w-4 h-4 text-blue-600" />
            </div>
            <div>
              <p className="text-[20px] text-gray-900" style={{ fontWeight: 600 }}>2</p>
              <p className="text-[11px] text-muted-foreground">Waiting on external signer</p>
            </div>
          </button>
        </div>
      </div>

      {/* Starred Doclates */}
      {starredDocs.length > 0 && (
        <div className="bg-white rounded-xl border border-gray-200 mb-6">
          <div className="flex items-center justify-between p-4 lg:px-6 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
              <h2 className="text-[15px] text-gray-900" style={{ fontWeight: 500 }}>
                Starred
              </h2>
              <span className="text-[11px] text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded-full">{starredDocs.length}</span>
            </div>
          </div>
          <div className="divide-y divide-gray-100">
            {starredDocs.map((doc) => (
              <div
                key={doc.id}
                onClick={() => navigate(`/editor/${doc.id}`)}
                className="w-full flex items-center gap-4 px-4 lg:px-6 py-3 hover:bg-gray-50 transition-colors text-left cursor-pointer"
              >
                <div className="relative w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center shrink-0">
                  <FileText className="w-3.5 h-3.5 text-gray-500" />
                  {doc.locked && <Lock className="absolute -bottom-1 -right-1 w-3 h-3 text-red-400" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[13px] text-gray-900 truncate" style={{ fontWeight: 500 }}>
                    {doc.title}
                  </p>
                  <p className="text-[11px] text-muted-foreground mt-0.5">
                    {doc.docId} · v{doc.version}{doc.templateName ? ` · ${doc.templateName}` : ""}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className={`text-[11px] px-2 py-0.5 rounded-full border ${statusColors[doc.status]?.bg || ""} ${statusColors[doc.status]?.text || ""}`}>
                    {statusLabels[doc.status]}
                  </span>
                  <button
                    onClick={(e) => { e.stopPropagation(); unstarDocument(doc.id); }}
                    className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Recent Doclates */}
      <div className="bg-white rounded-xl border border-gray-200">
        <div className="flex items-center justify-between p-4 lg:px-6 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-gray-400" />
            <h2 className="text-[15px] text-gray-900" style={{ fontWeight: 500 }}>
              Recent Doclates
            </h2>
          </div>
          <Button variant="ghost" size="sm" onClick={() => navigate("/files")} className="text-[12px] gap-1">
            View all
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Button>
        </div>

        <div className="divide-y divide-gray-100">
          {recentDocs.map((doc, idx) => (
            <div
              key={doc.id}
              className={`flex items-center gap-3 lg:gap-4 px-4 lg:px-6 py-2.5 lg:py-3.5 hover:bg-gray-50 transition-colors group ${
                !showAllRecent && idx >= 3 ? "hidden lg:flex" : ""
              }`}
            >
              <button
                onClick={() => navigate(`/editor/${doc.id}`)}
                className="flex items-center gap-3 lg:gap-4 flex-1 min-w-0 text-left"
              >
                <div className="relative w-8 h-8 lg:w-9 lg:h-9 bg-gray-100 rounded-lg flex items-center justify-center shrink-0">
                  <FileText className="w-3.5 h-3.5 lg:w-4 lg:h-4 text-gray-500" />
                  {doc.starred && <Star className="absolute -top-1 -right-1 w-3 h-3 text-amber-400 fill-amber-400" />}
                  {doc.locked && <Lock className="absolute -bottom-1 -right-1 w-3 h-3 text-red-400" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[12px] lg:text-[13px] text-gray-900 truncate" style={{ fontWeight: 500 }}>
                    {doc.title}
                  </p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-[10px] lg:text-[11px] text-muted-foreground truncate">{doc.docId} · v{doc.version} · {doc.updatedAt}</span>
                    {doc.projectName && (
                      <span className="hidden sm:inline text-[9px] text-indigo-500 bg-indigo-50 px-1.5 py-px rounded">{doc.projectName}</span>
                    )}
                  </div>
                </div>
              </button>

              <div className="flex items-center gap-1.5 lg:gap-2 shrink-0">
                <span className={`hidden sm:inline text-[11px] px-2 py-0.5 rounded-full border ${categoryColors[doc.category] || ""}`}>
                  {doc.category}
                </span>
                <span
                  className={`text-[10px] lg:text-[11px] px-1.5 lg:px-2 py-0.5 rounded-full border ${statusColors[doc.status]?.bg || ""} ${statusColors[doc.status]?.text || ""}`}
                >
                  {statusLabels[doc.status]}
                </span>

                {/* Quick actions */}
                <div className="relative" onClick={(e) => e.stopPropagation()}>
                  <button
                    onClick={() => setQuickActionDoc(quickActionDoc === doc.id ? null : doc.id)}
                    className="p-1 lg:p-1.5 hover:bg-gray-100 rounded-lg transition-colors lg:opacity-0 lg:group-hover:opacity-100"
                  >
                    <MoreHorizontal className="w-4 h-4 text-gray-400" />
                  </button>
                  {quickActionDoc === doc.id && (
                    <div>
                      <div className="fixed inset-0 z-10" onClick={() => setQuickActionDoc(null)} />
                      <div className="absolute right-0 top-full mt-1 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-20">
                        <button onClick={() => { navigate(`/editor/${doc.id}`); setQuickActionDoc(null); }} className="w-full flex items-center gap-2 px-3 py-2 text-[12px] text-gray-700 hover:bg-gray-50">
                          <FilePen className="w-3.5 h-3.5" /> Edit
                        </button>
                        <button onClick={() => { doc.starred ? unstarDocument(doc.id) : starDocument(doc.id); setQuickActionDoc(null); }} className="w-full flex items-center gap-2 px-3 py-2 text-[12px] text-gray-700 hover:bg-gray-50">
                          <Star className={`w-3.5 h-3.5 ${doc.starred ? "text-amber-400 fill-amber-400" : ""}`} /> {doc.starred ? "Unstar" : "Star"}
                        </button>
                        <button onClick={() => { duplicateDocument(doc.id); setQuickActionDoc(null); }} className="w-full flex items-center gap-2 px-3 py-2 text-[12px] text-gray-700 hover:bg-gray-50">
                          <Copy className="w-3.5 h-3.5" /> Duplicate
                        </button>
                        <button onClick={() => { setVersionDoc(doc); setQuickActionDoc(null); }} className="w-full flex items-center gap-2 px-3 py-2 text-[12px] text-gray-700 hover:bg-gray-50">
                          <GitBranch className="w-3.5 h-3.5" /> Version history
                        </button>
                        <button onClick={() => { exportDocument(doc.id, "PDF"); setQuickActionDoc(null); }} className="w-full flex items-center gap-2 px-3 py-2 text-[12px] text-gray-700 hover:bg-gray-50">
                          <Download className="w-3.5 h-3.5" /> Export PDF
                        </button>
                        {doc.status === "draft" && (
                          <button onClick={() => { sendToReview(doc.id); setQuickActionDoc(null); }} className="w-full flex items-center gap-2 px-3 py-2 text-[12px] text-gray-700 hover:bg-gray-50">
                            <Send className="w-3.5 h-3.5" /> Send to review
                          </button>
                        )}
                        <div className="border-t border-gray-100 mt-1 pt-1">
                          <button onClick={() => { archiveDocument(doc.id); setQuickActionDoc(null); }} className="w-full flex items-center gap-2 px-3 py-2 text-[12px] text-gray-500 hover:bg-gray-50">
                            <Archive className="w-3.5 h-3.5" /> Archive
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
        {!showAllRecent && recentDocs.length > 3 && (
          <button
            onClick={() => setShowAllRecent(true)}
            className="lg:hidden w-full flex items-center justify-center gap-1 py-2.5 text-[12px] text-gray-500 hover:text-gray-700 hover:bg-gray-50 border-t border-gray-100 transition-colors"
          >
            Show {recentDocs.length - 3} more
            <ChevronDown className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Activity summary */}
      <div className="mt-4 lg:mt-6 flex gap-2.5 overflow-x-auto pb-1 sm:pb-0 sm:grid sm:grid-cols-3 sm:gap-3 -mx-4 px-4 sm:mx-0 sm:px-0 scrollbar-hide">
        <div className="bg-white rounded-xl border border-gray-200 p-3 lg:p-4 min-w-[140px] sm:min-w-0 shrink-0 sm:shrink">
          <div className="flex items-center gap-2 mb-1 lg:mb-2">
            <TrendingUp className="w-4 h-4 text-emerald-500" />
            <span className="text-[11px] lg:text-[12px] text-gray-500 whitespace-nowrap" style={{ fontWeight: 500 }}>This month</span>
          </div>
          <p className="text-[18px] lg:text-[20px] text-gray-900" style={{ fontWeight: 600 }}>{documents.filter((d) => d.updatedAt >= "2026-03-01").length}</p>
          <p className="text-[10px] lg:text-[11px] text-gray-400">Doclates updated</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-3 lg:p-4 min-w-[140px] sm:min-w-0 shrink-0 sm:shrink">
          <div className="flex items-center gap-2 mb-1 lg:mb-2">
            <BadgeCheck className="w-4 h-4 text-emerald-500" />
            <span className="text-[11px] lg:text-[12px] text-gray-500 whitespace-nowrap" style={{ fontWeight: 500 }}>Issued</span>
          </div>
          <p className="text-[18px] lg:text-[20px] text-gray-900" style={{ fontWeight: 600 }}>{documents.filter((d) => d.status === "issued" || d.status === "signed").length}</p>
          <p className="text-[10px] lg:text-[11px] text-gray-400">finalized Doclates</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-3 lg:p-4 min-w-[140px] sm:min-w-0 shrink-0 sm:shrink">
          <div className="flex items-center gap-2 mb-1 lg:mb-2">
            <Archive className="w-4 h-4 text-gray-400" />
            <span className="text-[11px] lg:text-[12px] text-gray-500 whitespace-nowrap" style={{ fontWeight: 500 }}>Archived</span>
          </div>
          <p className="text-[18px] lg:text-[20px] text-gray-900" style={{ fontWeight: 600 }}>{documents.filter((d) => d.status === "archived").length}</p>
          <p className="text-[10px] lg:text-[11px] text-gray-400">Doclates archived</p>
        </div>
      </div>

      {/* ══ MODALS ══ */}
      <NewDocumentDialog
        open={showNewDoc}
        onClose={() => setShowNewDoc(false)}
        onCreateFromTemplate={handleCreateFromTemplate}
        onOpenImport={() => setShowImport(true)}
        onCloneDocument={handleCloneDocument}
        onOpenFormFill={(tid) => navigate(`/form-fill/${tid}`)}
        documents={documents}
      />

      <ImportDocumentModal
        open={showImport}
        onClose={() => setShowImport(false)}
        onImport={importDocument}
        onNavigateToEditor={(id) => navigate(`/editor/${id}`)}
        folders={folders}
        onAddFolder={addFolder}
      />

      {versionDoc && (
        <VersionHistoryModal
          doc={versionDoc}
          open={!!versionDoc}
          onClose={() => setVersionDoc(null)}
          onCreateVersion={() => createVersion(versionDoc.id)}
        />
      )}
    </div>
  );
}