import { useState } from "react";
import {
  X,
  Clock,
  GitBranch,
  Shield,
  User,
  ChevronRight,
  RotateCcw,
  Eye,
  Download,
  Copy,
  Check,
} from "lucide-react";
import { Button } from "./ui/button";
import type { Document, VersionEntry } from "../data/mock-data";
import { statusColors, statusLabels } from "../data/mock-data";
import { toast } from "sonner";

interface VersionHistoryModalProps {
  doc: Document;
  open: boolean;
  onClose: () => void;
  onCreateVersion: () => void;
  onRevert?: (version: number) => void;
}

export function VersionHistoryModal({ doc, open, onClose, onCreateVersion }: VersionHistoryModalProps) {
  const [selectedEntry, setSelectedEntry] = useState<VersionEntry | null>(null);
  const [copiedSha, setCopiedSha] = useState(false);

  if (!open) return null;

  const history = [...(doc.versionHistory || [])].reverse();

  const copyHash = (sha: string) => {
    navigator.clipboard.writeText(sha).catch((_e) => { /* ignore */ });
    setCopiedSha(true);
    toast.success("SHA-256 hash copied");
    setTimeout(() => setCopiedSha(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="relative w-full max-w-[640px] max-h-[80vh] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-indigo-50 rounded-lg flex items-center justify-center">
              <GitBranch className="w-4.5 h-4.5 text-indigo-600" />
            </div>
            <div>
              <h2 className="text-[15px] text-gray-900" style={{ fontWeight: 600 }}>Version History</h2>
              <p className="text-[12px] text-gray-500">{doc.title}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button size="sm" className="text-[12px] h-8 bg-indigo-600 hover:bg-indigo-700" onClick={() => { onCreateVersion(); onClose(); }}>
              <GitBranch className="w-3.5 h-3.5" /> New version
            </Button>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <X className="w-4 h-4 text-gray-400" />
            </button>
          </div>
        </div>

        {/* Summary bar */}
        <div className="px-6 py-3 bg-gray-50 border-b border-gray-100 flex items-center gap-6 text-[12px] text-gray-500 shrink-0">
          <span className="flex items-center gap-1.5">
            <GitBranch className="w-3.5 h-3.5" />
            Current: <span className="text-gray-900" style={{ fontWeight: 600 }}>v{doc.version}</span>
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5" />
            {history.length} entries
          </span>
          {doc.sha256 && (
            <span className="flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5 text-emerald-500" />
              <span className="text-emerald-700" style={{ fontWeight: 500 }}>Fingerprinted</span>
            </span>
          )}
        </div>

        {/* Timeline */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {history.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center mb-3">
                <Clock className="w-5 h-5 text-gray-400" />
              </div>
              <p className="text-[14px] text-gray-900" style={{ fontWeight: 500 }}>No version history yet</p>
              <p className="text-[12px] text-gray-500 mt-1">History will appear as the Doclate progresses through its lifecycle.</p>
            </div>
          ) : (
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-[15px] top-4 bottom-4 w-px bg-gray-200" />

              <div className="space-y-1">
                {history.map((entry, i) => {
                  const isFirst = i === 0;
                  const isSelected = selectedEntry === entry;
                  return (
                    <button
                      key={`${entry.version}-${entry.status}-${i}`}
                      onClick={() => setSelectedEntry(isSelected ? null : entry)}
                      className={`relative w-full text-left pl-10 pr-3 py-3 rounded-xl transition-all ${
                        isSelected ? "bg-indigo-50 ring-1 ring-indigo-200" : "hover:bg-gray-50"
                      }`}
                    >
                      {/* Timeline dot */}
                      <div className={`absolute left-2 top-4 w-[14px] h-[14px] rounded-full border-2 ${
                        isFirst ? "bg-indigo-600 border-indigo-600" : "bg-white border-gray-300"
                      }`} />

                      <div className="flex items-start justify-between gap-3">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <span className={`text-[11px] px-2 py-0.5 rounded-full border ${statusColors[entry.status]?.bg || ""} ${statusColors[entry.status]?.text || ""}`}>
                              {statusLabels[entry.status] || entry.status}
                            </span>
                            <span className="text-[11px] text-gray-400" style={{ fontWeight: 600 }}>v{entry.version}</span>
                            {isFirst && (
                              <span className="text-[9px] px-1.5 py-0.5 rounded bg-indigo-100 text-indigo-700" style={{ fontWeight: 600 }}>CURRENT</span>
                            )}
                          </div>
                          <p className="text-[12px] text-gray-700">{entry.note}</p>
                          <div className="flex items-center gap-3 mt-1.5">
                            <span className="flex items-center gap-1 text-[11px] text-gray-400">
                              <User className="w-3 h-3" /> {entry.actor}
                            </span>
                            <span className="flex items-center gap-1 text-[11px] text-gray-400">
                              <Clock className="w-3 h-3" /> {entry.updatedAt}
                            </span>
                          </div>
                        </div>
                        <ChevronRight className={`w-4 h-4 text-gray-300 shrink-0 mt-1 transition-transform ${isSelected ? "rotate-90" : ""}`} />
                      </div>

                      {/* Expanded detail */}
                      {isSelected && (
                        <div className="mt-3 pt-3 border-t border-indigo-100" onClick={(e) => e.stopPropagation()}>
                          {entry.sha256 && (
                            <div className="mb-3">
                              <p className="text-[10px] text-gray-400 mb-1" style={{ fontWeight: 500 }}>SHA-256 Fingerprint</p>
                              <div className="flex items-center gap-2">
                                <code className="text-[10px] text-gray-600 bg-gray-100 px-2 py-1 rounded font-mono truncate flex-1">
                                  {entry.sha256}
                                </code>
                                <button
                                  onClick={() => copyHash(entry.sha256!)}
                                  className="p-1 hover:bg-white rounded transition-colors shrink-0"
                                >
                                  {copiedSha ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3 text-gray-400" />}
                                </button>
                              </div>
                            </div>
                          )}
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm" className="text-[11px] h-7" onClick={() => toast.info("Preview", { description: `Viewing v${entry.version} snapshot (demo)` })}>
                              <Eye className="w-3 h-3" /> Preview
                            </Button>
                            <Button variant="outline" size="sm" className="text-[11px] h-7" onClick={() => toast.info("Revert", { description: `Reverted to v${entry.version} (demo)` })}>
                              <RotateCcw className="w-3 h-3" /> Revert to this
                            </Button>
                            <Button variant="outline" size="sm" className="text-[11px] h-7" onClick={() => toast.success("Export", { description: `v${entry.version} exported as PDF` })}>
                              <Download className="w-3 h-3" /> Export
                            </Button>
                          </div>
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-gray-100 bg-gray-50 flex items-center justify-between text-[11px] text-gray-400 shrink-0">
          <span>All versions are immutable once issued</span>
          <span>Retention: 7 years (GST compliance)</span>
        </div>
      </div>
    </div>
  );
}