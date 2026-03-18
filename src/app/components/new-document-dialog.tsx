import { useState } from "react";
import {
  X,
  Plus,
  LayoutTemplate,
  Upload,
  Copy,
  FileText,
  ArrowRight,
  Shield,
  Clock,
  ListChecks,
  Search,
  ClipboardList,
  FilePlus2,
} from "lucide-react";
import { Button } from "./ui/button";
import { templates, type Document } from "../data/mock-data";

type CreateMode = "template" | "import" | "clone";

interface NewDocumentDialogProps {
  open: boolean;
  onClose: () => void;
  onCreateFromTemplate: (templateId: string) => void;
  onOpenImport: () => void;
  onCloneDocument: (docId: string) => void;
  onOpenFormFill?: (templateId: string) => void;
  documents: Document[];
}

export function NewDocumentDialog({ open, onClose, onCreateFromTemplate, onOpenImport, onCloneDocument, onOpenFormFill, documents }: NewDocumentDialogProps) {
  const [mode, setMode] = useState<CreateMode>("template");
  const [searchQuery, setSearchQuery] = useState("");

  if (!open) return null;

  const filteredTemplates = templates.filter((t) =>
    !searchQuery || t.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const cloneableDocs = documents.filter((d) =>
    !searchQuery || d.title.toLowerCase().includes(searchQuery.toLowerCase()) || d.docId.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleClose = () => {
    setMode("template");
    setSearchQuery("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40" onClick={handleClose} />
      <div className="relative w-full max-w-[600px] max-h-[80vh] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-[#030213] rounded-lg flex items-center justify-center">
              <Plus className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-[15px] text-gray-900" style={{ fontWeight: 600 }}>Create New Doclate</h2>
              <p className="text-[12px] text-gray-500">Choose how to start your Doclate</p>
            </div>
          </div>
          <button onClick={handleClose} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <X className="w-4 h-4 text-gray-400" />
          </button>
        </div>

        {/* Mode tabs */}
        <div className="px-6 pt-4 flex gap-2 shrink-0">
          {([
            { key: "template" as const, label: "From Template", icon: LayoutTemplate },
            { key: "import" as const, label: "Import File", icon: Upload },
            { key: "clone" as const, label: "Clone Existing", icon: Copy },
          ]).map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.key}
                onClick={() => { setMode(tab.key); setSearchQuery(""); }}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-[12px] transition-all border ${
                  mode === tab.key
                    ? "bg-[#030213] text-white border-[#030213]"
                    : "bg-white text-gray-600 border-gray-200 hover:border-gray-300"
                }`}
                style={{ fontWeight: 500 }}
              >
                <Icon className="w-3.5 h-3.5" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Search */}
        <div className="px-6 pt-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder={mode === "clone" ? "Search Doclates..." : "Search templates..."}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-9 pl-10 pr-4 bg-gray-50 rounded-lg text-[13px] border border-gray-200 outline-none focus:ring-2 focus:ring-[#030213]/10"
            />
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {/* From Template */}
          {mode === "template" && (
            <div className="space-y-2">
              {/* ── Blank Doclate ── */}
              <button
                onClick={() => { onCreateFromTemplate("blank"); handleClose(); }}
                className="w-full flex items-center gap-4 p-3.5 rounded-xl border-2 border-dashed border-indigo-200 bg-indigo-50/30 hover:border-indigo-400 hover:bg-indigo-50 transition-all text-left group"
              >
                <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center shrink-0 group-hover:bg-indigo-200 transition-colors">
                  <FilePlus2 className="w-4.5 h-4.5 text-indigo-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <p className="text-[13px] text-indigo-900" style={{ fontWeight: 600 }}>Blank Doclate</p>
                    <span className="text-[9px] text-indigo-500 bg-indigo-100 px-1.5 py-0.5 rounded-full" style={{ fontWeight: 500 }}>Quick Start</span>
                  </div>
                  <p className="text-[11px] text-indigo-600/70">Start with a blank canvas — add sections as you go.</p>
                </div>
                <ArrowRight className="w-4 h-4 text-indigo-300 group-hover:text-indigo-500 shrink-0" />
              </button>

              {/* ── Separator ── */}
              <div className="flex items-center gap-3 py-1">
                <div className="flex-1 h-px bg-gray-100" />
                <span className="text-[10px] text-gray-400 uppercase tracking-wider" style={{ fontWeight: 500 }}>or choose a template</span>
                <div className="flex-1 h-px bg-gray-100" />
              </div>

              {filteredTemplates.length === 0 ? (
                <p className="text-[12px] text-gray-400 text-center py-8">No templates match your search.</p>
              ) : (
                filteredTemplates.map((tpl) => (
                  <div
                    key={tpl.id}
                    role="button"
                    tabIndex={0}
                    onClick={() => { onCreateFromTemplate(tpl.id); handleClose(); }}
                    onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onCreateFromTemplate(tpl.id); handleClose(); } }}
                    className="w-full flex items-center gap-4 p-3.5 rounded-xl border border-gray-200 hover:border-indigo-200 hover:bg-indigo-50/30 transition-all text-left group cursor-pointer"
                  >
                    <div className="w-10 h-10 bg-gray-50 rounded-lg flex items-center justify-center shrink-0 group-hover:bg-indigo-50">
                      <FileText className="w-4.5 h-4.5 text-gray-400 group-hover:text-indigo-500" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <p className="text-[13px] text-gray-900 truncate" style={{ fontWeight: 500 }}>{tpl.name}</p>
                        {tpl.badges.includes("GST-ready (Rule 46 fields)") && (
                          <Shield className="w-3 h-3 text-emerald-500 shrink-0" />
                        )}
                      </div>
                      <p className="text-[11px] text-gray-500 truncate">{tpl.description}</p>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="flex items-center gap-1 text-[10px] text-gray-400">
                          <Clock className="w-3 h-3" /> {tpl.estimatedTime}
                        </span>
                        <span className="flex items-center gap-1 text-[10px] text-gray-400">
                          <ListChecks className="w-3 h-3" /> {tpl.requiredFields} fields
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      {onOpenFormFill && (
                        <button
                          onClick={(e) => { e.stopPropagation(); onOpenFormFill(tpl.id); handleClose(); }}
                          className="w-7 h-7 bg-gray-100 hover:bg-indigo-100 rounded-lg flex items-center justify-center transition-colors"
                          title="Open form fill"
                        >
                          <ClipboardList className="w-3.5 h-3.5 text-gray-400 hover:text-indigo-500" />
                        </button>
                      )}
                      <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-indigo-400" />
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* Import */}
          {mode === "import" && (
            <div className="flex flex-col items-center justify-center py-8 text-center">
              <div className="w-16 h-16 bg-amber-50 rounded-2xl flex items-center justify-center mb-4">
                <Upload className="w-7 h-7 text-amber-500" />
              </div>
              <p className="text-[14px] text-gray-900" style={{ fontWeight: 500 }}>Import from file</p>
              <p className="text-[12px] text-gray-500 mt-1 max-w-[320px]">
                Upload a PDF, DOCX, XLSX, JSON, or XML file and map it to a GST template. Fields will be auto-mapped where possible.
              </p>
              <Button className="mt-5 text-[12px] bg-indigo-600 hover:bg-indigo-700" onClick={() => { handleClose(); onOpenImport(); }}>
                <Upload className="w-3.5 h-3.5" /> Choose File to Import
              </Button>
            </div>
          )}

          {/* Clone existing */}
          {mode === "clone" && (
            <div className="space-y-2">
              {cloneableDocs.length === 0 ? (
                <p className="text-[12px] text-gray-400 text-center py-8">No Doclates match your search.</p>
              ) : (
                cloneableDocs.map((doc) => (
                  <button
                    key={doc.id}
                    onClick={() => { onCloneDocument(doc.id); handleClose(); }}
                    className="w-full flex items-center gap-4 p-3.5 rounded-xl border border-gray-200 hover:border-indigo-200 hover:bg-indigo-50/30 transition-all text-left group"
                  >
                    <div className="w-10 h-10 bg-gray-50 rounded-lg flex items-center justify-center shrink-0">
                      <FileText className="w-4.5 h-4.5 text-gray-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[13px] text-gray-900 truncate" style={{ fontWeight: 500 }}>{doc.title}</p>
                      <p className="text-[11px] text-gray-500">{doc.docId} · v{doc.version} · {doc.templateName || "Blank Doclate"}</p>
                    </div>
                    <Copy className="w-4 h-4 text-gray-300 group-hover:text-indigo-400 shrink-0" />
                  </button>
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}