import { useState, useRef, useEffect } from "react";
import {
  X, Upload, FileText, FileSpreadsheet, FileCode, Check,
  Loader2, Plus, FolderOpen, FolderPlus,
  Trash2, FileImage, FileType, ArrowRight,
  Sparkles, ChevronDown,
} from "lucide-react";
import { Button } from "./ui/button";
import { templates } from "../data/mock-data";
import type { Folder } from "../data/mock-data";

interface ImportDocumentModalProps {
  open: boolean;
  onClose: () => void;
  onImport: (fileName: string, templateName: string, tags?: string[], folderId?: string | null) => string;
  onNavigateToEditor: (id: string) => void;
  folders: Folder[];
  onAddFolder: (name: string, parentId?: string | null) => string;
}

// ── File format display configs ──
const formatConfigs = [
  { ext: ".pdf", label: "PDF", icon: FileText, color: "text-red-500", bg: "bg-red-50" },
  { ext: ".docx", label: "Word", icon: FileText, color: "text-blue-500", bg: "bg-blue-50" },
  { ext: ".xlsx", label: "Excel", icon: FileSpreadsheet, color: "text-green-500", bg: "bg-green-50" },
  { ext: ".csv", label: "CSV", icon: FileSpreadsheet, color: "text-teal-500", bg: "bg-teal-50" },
  { ext: ".json", label: "JSON", icon: FileCode, color: "text-amber-500", bg: "bg-amber-50" },
  { ext: ".xml", label: "XML", icon: FileCode, color: "text-purple-500", bg: "bg-purple-50" },
  { ext: ".png", label: "PNG", icon: FileImage, color: "text-pink-500", bg: "bg-pink-50" },
  { ext: ".jpg", label: "JPG", icon: FileImage, color: "text-orange-500", bg: "bg-orange-50" },
  { ext: ".txt", label: "Text", icon: FileType, color: "text-gray-500", bg: "bg-gray-100" },
];

function getFileFormat(name: string) {
  const ext = "." + name.split(".").pop()?.toLowerCase();
  return formatConfigs.find((f) => f.ext === ext) || formatConfigs[0];
}

// ── Smart template detection ──
function detectTemplate(fileName: string): string {
  const lower = fileName.toLowerCase();
  if (lower.includes("invoice") || lower.includes("inv")) return "Tax Invoice";
  if (lower.includes("purchase") || lower.includes("po_") || lower.includes("po-")) return "Purchase Order";
  if (lower.includes("credit") || lower.includes("cn_") || lower.includes("cn-")) return "Credit Note";
  if (lower.includes("debit") || lower.includes("dn_") || lower.includes("dn-")) return "Debit Note";
  if (lower.includes("bill") || lower.includes("supply")) return "Bill of Supply";
  if (lower.includes("rcm") || lower.includes("self")) return "Self Invoice (RCM)";
  return "Tax Invoice";
}

// ── Smart tag suggestions ──
function suggestTags(fileName: string): string[] {
  const lower = fileName.toLowerCase();
  const tags: string[] = [];
  if (lower.includes("q4")) tags.push("Q4");
  if (lower.includes("q3")) tags.push("Q3");
  if (lower.includes("gst")) tags.push("GST");
  if (lower.includes("tax")) tags.push("Tax");
  if (lower.includes("2026") || lower.includes("fy26")) tags.push("FY2026");
  if (lower.includes("vendor")) tags.push("Vendor");
  if (lower.includes("contract")) tags.push("Contract");
  if (lower.includes("march") || lower.includes("mar")) tags.push("March");
  return tags;
}

interface ImportFile {
  id: string;
  name: string;
  size: string;
  template: string;
  tags: string[];
  folderId: string | null;
  showOptions: boolean;
}

type Stage = "upload" | "importing" | "done";

export function ImportDocumentModal({ open, onClose, onImport, onNavigateToEditor, folders, onAddFolder }: ImportDocumentModalProps) {
  const [stage, setStage] = useState<Stage>("upload");
  const [dragOver, setDragOver] = useState(false);
  const [files, setFiles] = useState<ImportFile[]>([]);
  const [importedIds, setImportedIds] = useState<string[]>([]);
  const [progress, setProgress] = useState(0);
  const [globalFolder, setGlobalFolder] = useState<string | null>(null);
  const [showNewFolder, setShowNewFolder] = useState(false);
  const [newFolderName, setNewFolderName] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Reset when closed
  useEffect(() => {
    if (!open) {
      setStage("upload");
      setFiles([]);
      setImportedIds([]);
      setProgress(0);
      setGlobalFolder(null);
      setShowNewFolder(false);
      setNewFolderName("");
    }
  }, [open]);

  if (!open) return null;

  // ── Helpers ──
  const addFiles = (names: string[]) => {
    const newFiles: ImportFile[] = names.map((name, i) => ({
      id: `f-${Date.now()}-${i}-${Math.random().toString(36).slice(2, 6)}`,
      name,
      size: `${(Math.random() * 4 + 0.5).toFixed(1)} MB`,
      template: detectTemplate(name),
      tags: suggestTags(name),
      folderId: globalFolder,
      showOptions: false,
    }));
    setFiles((prev) => [...prev, ...newFiles]);
  };

  const handleSimulateUpload = () => {
    const demoFiles = [
      "Invoice_Q4_2026.pdf",
      "PO_NexGen_March.docx",
      "Credit_Note_RetailMart.xlsx",
      "GST_Data_Export.json",
      "Vendor_Contract_Steelworks.pdf",
      "Tax_Invoice_CloudTech.pdf",
    ];
    const count = 2 + Math.floor(Math.random() * 2);
    const shuffled = [...demoFiles].sort(() => Math.random() - 0.5);
    addFiles(shuffled.slice(0, count));
  };

  const removeFile = (id: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== id));
  };

  const updateFile = (id: string, updates: Partial<ImportFile>) => {
    setFiles((prev) => prev.map((f) => f.id === id ? { ...f, ...updates } : f));
  };

  const toggleFileOptions = (id: string) => {
    setFiles((prev) => prev.map((f) => f.id === id ? { ...f, showOptions: !f.showOptions } : f));
  };

  const removeTag = (fileId: string, tag: string) => {
    setFiles((prev) => prev.map((f) =>
      f.id === fileId ? { ...f, tags: (f.tags || []).filter((t) => t !== tag) } : f
    ));
  };

  const handleCreateFolder = () => {
    if (!newFolderName.trim()) return;
    const fId = onAddFolder(newFolderName.trim());
    setGlobalFolder(fId);
    setFiles((prev) => prev.map((f) => ({ ...f, folderId: fId })));
    setNewFolderName("");
    setShowNewFolder(false);
  };

  const handleImport = () => {
    setStage("importing");
    setProgress(0);
    const total = files.length;
    let current = 0;
    const interval = setInterval(() => {
      current++;
      setProgress(Math.round((current / total) * 100));
      if (current >= total) {
        clearInterval(interval);
        const ids = files.map((f) => onImport(f.name, f.template, f.tags, f.folderId));
        setImportedIds(ids);
        setTimeout(() => setStage("done"), 350);
      }
    }, 600);
  };

  const handleClose = () => {
    onClose();
  };

  const rootFolders = (folders || []).filter((f) => !f.parentId);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" onClick={handleClose} />
      <div className="relative w-full max-w-[560px] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden max-h-[88vh]">

        {/* ── Header ── */}
        <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-indigo-50 rounded-xl flex items-center justify-center">
              <Upload className="w-4 h-4 text-indigo-600" />
            </div>
            <div>
              <h2 className="text-[15px] text-gray-900" style={{ fontWeight: 600 }}>
                {stage === "upload" ? "Import Files" : stage === "importing" ? "Importing..." : "All Done!"}
              </h2>
              <p className="text-[11px] text-gray-400">
                {stage === "upload" ? "Drop your files and we'll handle the rest" :
                 stage === "importing" ? `Converting ${files.length} file${files.length !== 1 ? "s" : ""} to Doclate` :
                 `${files.length} file${files.length !== 1 ? "s" : ""} ready to use`}
              </p>
            </div>
          </div>
          <button onClick={handleClose} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <X className="w-4 h-4 text-gray-400" />
          </button>
        </div>

        {/* ── Content ── */}
        <div className="flex-1 overflow-y-auto">

          {/* ═══ UPLOAD STAGE ═══ */}
          {stage === "upload" && (
            <div className="p-5">
              {/* Drop zone */}
              <input
                ref={fileInputRef}
                type="file"
                className="hidden"
                accept=".pdf,.docx,.xlsx,.csv,.json,.xml,.png,.jpg,.txt"
                multiple
                onChange={() => handleSimulateUpload()}
              />
              <div
                onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                onDragLeave={() => setDragOver(false)}
                onDrop={(e) => { e.preventDefault(); setDragOver(false); handleSimulateUpload(); }}
                onClick={() => fileInputRef.current?.click()}
                className={`border-2 border-dashed rounded-2xl p-6 text-center cursor-pointer transition-all ${
                  dragOver
                    ? "border-indigo-400 bg-indigo-50/80 scale-[1.01]"
                    : files.length > 0
                      ? "border-gray-200 hover:border-gray-300 py-4"
                      : "border-gray-200 hover:border-indigo-300 hover:bg-gray-50/60"
                }`}
              >
                <div className={`mx-auto mb-2 w-10 h-10 rounded-xl flex items-center justify-center ${dragOver ? "bg-indigo-100" : "bg-gray-100"}`}>
                  <Upload className={`w-5 h-5 ${dragOver ? "text-indigo-500" : "text-gray-400"}`} />
                </div>
                <p className="text-[13px] text-gray-700" style={{ fontWeight: 500 }}>
                  {files.length > 0 ? "Drop more files or " : "Drop files here or "}
                  <span className="text-indigo-600">browse</span>
                </p>
                {files.length === 0 && (
                  <p className="text-[11px] text-gray-400 mt-1">
                    PDF, Word, Excel, CSV, JSON, XML, images, and more
                  </p>
                )}
              </div>

              {/* ── File list ── */}
              {files.length > 0 && (
                <div className="mt-4">
                  <div className="flex items-center justify-between mb-2.5">
                    <p className="text-[12px] text-gray-600" style={{ fontWeight: 600 }}>
                      {files.length} file{files.length !== 1 ? "s" : ""} ready
                    </p>
                    <div className="flex items-center gap-1 text-[10px] text-emerald-600">
                      <Sparkles className="w-3 h-3" />
                      <span style={{ fontWeight: 500 }}>Smart settings applied</span>
                    </div>
                  </div>

                  <div className="space-y-2 max-h-[280px] overflow-y-auto pr-1">
                    {files.map((f) => {
                      const fmt = getFileFormat(f.name);
                      const Icon = fmt.icon;
                      return (
                        <div key={f.id} className="rounded-xl border border-gray-100 bg-white overflow-hidden transition-all hover:border-gray-200">
                          {/* File row */}
                          <div className="flex items-center gap-3 px-3 py-2.5 group">
                            <div className={`w-9 h-9 rounded-lg ${fmt.bg} flex items-center justify-center shrink-0`}>
                              <Icon className={`w-4 h-4 ${fmt.color}`} />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-[12px] text-gray-800 truncate" style={{ fontWeight: 500 }}>{f.name}</p>
                              <div className="flex items-center gap-1.5 mt-0.5 flex-wrap">
                                <span className="text-[10px] text-gray-400">{f.size}</span>
                                <span className="text-[10px] text-gray-300">&middot;</span>
                                <span className="inline-flex items-center gap-0.5 text-[10px] text-indigo-600 bg-indigo-50 px-1.5 py-0.5 rounded-md" style={{ fontWeight: 500 }}>
                                  {f.template}
                                </span>
                                {(f.tags || []).slice(0, 2).map((t) => (
                                  <span key={t} className="text-[9px] text-gray-500 bg-gray-100 px-1.5 py-0.5 rounded-md">{t}</span>
                                ))}
                                {(f.tags || []).length > 2 && (
                                  <span className="text-[9px] text-gray-400">+{(f.tags || []).length - 2}</span>
                                )}
                              </div>
                            </div>
                            <div className="flex items-center gap-1 shrink-0">
                              <button
                                onClick={(e) => { e.stopPropagation(); toggleFileOptions(f.id); }}
                                className="px-2 py-1 text-[10px] text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-md transition-colors"
                                style={{ fontWeight: 500 }}
                              >
                                {f.showOptions ? "Less" : "Edit"}
                              </button>
                              <button
                                onClick={(e) => { e.stopPropagation(); removeFile(f.id); }}
                                className="p-1.5 opacity-0 group-hover:opacity-100 hover:bg-red-50 rounded-lg transition-all"
                              >
                                <Trash2 className="w-3 h-3 text-red-400" />
                              </button>
                            </div>
                          </div>

                          {/* Expanded options (inline, per-file) */}
                          {f.showOptions && (
                            <div className="px-3 pb-3 pt-1 bg-gray-50/60 border-t border-gray-100 space-y-2.5">
                              {/* Template */}
                              <div>
                                <label className="text-[10px] text-gray-500 mb-1 block" style={{ fontWeight: 500 }}>Document type</label>
                                <div className="relative">
                                  <select
                                    value={f.template}
                                    onChange={(e) => updateFile(f.id, { template: e.target.value })}
                                    className="w-full h-8 pl-3 pr-8 bg-white rounded-lg text-[11px] border border-gray-200 appearance-none cursor-pointer outline-none focus:ring-2 focus:ring-indigo-100 focus:border-indigo-300"
                                  >
                                    {(templates || []).map((t) => (
                                      <option key={t.id} value={t.name}>{t.name}</option>
                                    ))}
                                  </select>
                                  <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3 h-3 text-gray-400 pointer-events-none" />
                                </div>
                              </div>

                              {/* Tags */}
                              <div>
                                <label className="text-[10px] text-gray-500 mb-1 block" style={{ fontWeight: 500 }}>Tags</label>
                                <div className="flex flex-wrap gap-1">
                                  {(f.tags || []).map((t) => (
                                    <span key={t} className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-[10px] border border-indigo-100" style={{ fontWeight: 500 }}>
                                      {t}
                                      <button onClick={() => removeTag(f.id, t)} className="hover:text-red-500 ml-0.5"><X className="w-2.5 h-2.5" /></button>
                                    </span>
                                  ))}
                                  {(f.tags || []).length === 0 && (
                                    <span className="text-[10px] text-gray-400 italic">No tags</span>
                                  )}
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* ── Global folder selection ── */}
                  <div className="mt-4 p-3 bg-gray-50 rounded-xl border border-gray-100">
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="flex items-center gap-1.5">
                        <FolderOpen className="w-3.5 h-3.5 text-gray-400" />
                        <label className="text-[11px] text-gray-600" style={{ fontWeight: 500 }}>Save to folder</label>
                      </div>
                      <button
                        onClick={() => setShowNewFolder(!showNewFolder)}
                        className="flex items-center gap-1 text-[10px] text-indigo-600 hover:text-indigo-700"
                        style={{ fontWeight: 500 }}
                      >
                        <FolderPlus className="w-3 h-3" /> New
                      </button>
                    </div>
                    {showNewFolder && (
                      <div className="flex gap-2 mb-2">
                        <input
                          value={newFolderName}
                          onChange={(e) => setNewFolderName(e.target.value)}
                          onKeyDown={(e) => { if (e.key === "Enter") handleCreateFolder(); }}
                          placeholder="Folder name..."
                          className="flex-1 h-7 px-2.5 text-[11px] border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-indigo-100"
                          autoFocus
                        />
                        <Button size="sm" className="h-7 text-[10px] px-3 bg-indigo-600 hover:bg-indigo-700" onClick={handleCreateFolder}>Create</Button>
                      </div>
                    )}
                    <div className="relative">
                      <select
                        value={globalFolder || ""}
                        onChange={(e) => {
                          const val = e.target.value || null;
                          setGlobalFolder(val);
                          setFiles((prev) => prev.map((f) => ({ ...f, folderId: val })));
                        }}
                        className="w-full h-8 pl-3 pr-8 bg-white rounded-lg text-[11px] border border-gray-200 appearance-none cursor-pointer outline-none focus:ring-2 focus:ring-indigo-100 focus:border-indigo-300"
                      >
                        <option value="">All Files (no folder)</option>
                        {rootFolders.map((f) => (
                          <option key={f.id} value={f.id}>{f.name}</option>
                        ))}
                        {(folders || []).filter((f) => f.parentId).map((f) => {
                          const parent = (folders || []).find((p) => p.id === f.parentId);
                          return (
                            <option key={f.id} value={f.id}>{parent?.name} / {f.name}</option>
                          );
                        })}
                      </select>
                      <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3 h-3 text-gray-400 pointer-events-none" />
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ═══ IMPORTING STAGE ═══ */}
          {stage === "importing" && (
            <div className="flex flex-col items-center justify-center p-8 py-12 text-center">
              <div className="relative mb-6">
                <div className="w-16 h-16 rounded-2xl bg-indigo-50 flex items-center justify-center">
                  <Loader2 className="w-7 h-7 text-indigo-500 animate-spin" />
                </div>
              </div>
              <p className="text-[15px] text-gray-900 mb-1" style={{ fontWeight: 600 }}>Converting your files</p>
              <p className="text-[12px] text-gray-400 mb-5">
                Detecting structure and mapping to Doclate format
              </p>

              <div className="w-full max-w-[260px]">
                <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden mb-2">
                  <div
                    className="h-full bg-gradient-to-r from-indigo-500 to-indigo-400 rounded-full transition-all duration-500 ease-out"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <p className="text-[11px] text-gray-400">{progress}% complete</p>
              </div>

              <div className="mt-6 space-y-1.5 w-full max-w-[260px]">
                {files.map((f, i) => {
                  const done = progress > ((i + 1) / files.length) * 100;
                  const active = !done && progress >= (i / files.length) * 100;
                  const fmt = getFileFormat(f.name);
                  const Icon = fmt.icon;
                  return (
                    <div key={f.id} className={`flex items-center gap-2.5 px-3 py-1.5 rounded-lg text-[11px] transition-all ${done ? "bg-emerald-50" : active ? "bg-indigo-50" : "bg-gray-50"}`}>
                      {done ? <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" /> :
                       active ? <Loader2 className="w-3.5 h-3.5 text-indigo-500 animate-spin shrink-0" /> :
                       <Icon className={`w-3.5 h-3.5 text-gray-300 shrink-0`} />}
                      <span className={`truncate ${done ? "text-emerald-700" : active ? "text-indigo-700" : "text-gray-400"}`} style={{ fontWeight: done || active ? 500 : 400 }}>
                        {f.name}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ═══ DONE STAGE ═══ */}
          {stage === "done" && (
            <div className="p-5">
              {/* Success header */}
              <div className="flex flex-col items-center text-center mb-5">
                <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center mb-3">
                  <Check className="w-7 h-7 text-emerald-500" />
                </div>
                <p className="text-[16px] text-gray-900" style={{ fontWeight: 600 }}>
                  {files.length === 1 ? "File imported successfully!" : `${files.length} files imported!`}
                </p>
                <p className="text-[12px] text-gray-400 mt-0.5">
                  Everything has been converted and is ready to edit in Doclate
                </p>
              </div>

              {/* Result cards */}
              <div className="space-y-1.5 max-h-[220px] overflow-y-auto pr-1">
                {files.map((f, i) => {
                  const fmt = getFileFormat(f.name);
                  const Icon = fmt.icon;
                  const displayName = f.name.replace(/\.(pdf|docx|xlsx|json|xml|csv|txt|png|jpg|jpeg)$/i, "");
                  return (
                    <div key={f.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl border border-gray-100 group hover:border-indigo-200 transition-colors">
                      <div className={`w-8 h-8 rounded-lg ${fmt.bg} flex items-center justify-center shrink-0`}>
                        <Icon className={`w-3.5 h-3.5 ${fmt.color}`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[12px] text-gray-800 truncate" style={{ fontWeight: 500 }}>{displayName}</p>
                        <p className="text-[10px] text-gray-400">{f.template}</p>
                      </div>
                      <button
                        onClick={() => { if (importedIds[i]) onNavigateToEditor(importedIds[i]); handleClose(); }}
                        className="flex items-center gap-1 text-[10px] text-indigo-600 hover:text-indigo-700 px-2.5 py-1.5 rounded-lg hover:bg-indigo-50 transition-colors shrink-0 opacity-80 group-hover:opacity-100"
                        style={{ fontWeight: 600 }}
                      >
                        Open <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Actions */}
              <div className="flex gap-2 mt-5">
                <Button variant="outline" className="flex-1 text-[12px]" onClick={handleClose}>
                  Close
                </Button>
                {importedIds.length === 1 && (
                  <Button className="flex-1 text-[12px] bg-indigo-600 hover:bg-indigo-700" onClick={() => { onNavigateToEditor(importedIds[0]); handleClose(); }}>
                    <FileText className="w-3.5 h-3.5 mr-1.5" /> Open in Editor
                  </Button>
                )}
                {importedIds.length > 1 && (
                  <Button className="flex-1 text-[12px] bg-indigo-600 hover:bg-indigo-700" onClick={handleClose}>
                    <Plus className="w-3.5 h-3.5 mr-1.5" /> Import More
                  </Button>
                )}
              </div>
            </div>
          )}
        </div>

        {/* ── Footer (upload stage only) ── */}
        {stage === "upload" && files.length > 0 && (
          <div className="px-5 py-3 border-t border-gray-100 bg-white shrink-0">
            <Button
              className="w-full h-10 text-[13px] bg-indigo-600 hover:bg-indigo-700 rounded-xl"
              onClick={handleImport}
            >
              Import {files.length} file{files.length !== 1 ? "s" : ""} to Doclate
              <ArrowRight className="w-4 h-4 ml-1.5" />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
