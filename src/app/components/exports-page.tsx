import { useState } from "react";
import {
  Download,
  FileText,
  RefreshCw,
  Check,
  Filter,
  ChevronDown,
} from "lucide-react";
import { Button } from "./ui/button";
import { toast } from "sonner";

interface ExportItem {
  id: string;
  docTitle: string;
  format: string;
  watermarked: boolean;
  createdAt: string;
  actor: string;
  size: string;
  downloaded: boolean;
}

const initialExports: ExportItem[] = [
  { id: "e1", docTitle: "Tax Invoice - Webcraft Solutions", format: "PDF", watermarked: false, createdAt: "2026-03-02 14:35", actor: "Priya Sharma", size: "245 KB", downloaded: false },
  { id: "e2", docTitle: "Purchase Order - Steelworks Ltd", format: "PDF", watermarked: true, createdAt: "2026-03-01 16:20", actor: "Arjun Mehta", size: "182 KB", downloaded: false },
  { id: "e3", docTitle: "Tax Invoice - Webcraft Solutions", format: "JSON", watermarked: false, createdAt: "2026-03-02 14:40", actor: "Priya Sharma", size: "48 KB", downloaded: false },
  { id: "e4", docTitle: "Bill of Supply - GreenLeaf Organics", format: "PDF", watermarked: false, createdAt: "2026-02-25 11:10", actor: "Priya Sharma", size: "312 KB", downloaded: false },
  { id: "e5", docTitle: "Self Invoice (RCM) - Unregistered Vendor", format: "DOCX", watermarked: false, createdAt: "2026-02-20 17:00", actor: "Arjun Mehta", size: "98 KB", downloaded: false },
];

const formatColors: Record<string, string> = {
  PDF: "bg-red-50 text-red-700 border-red-200",
  DOCX: "bg-blue-50 text-blue-700 border-blue-200",
  JSON: "bg-amber-50 text-amber-700 border-amber-200",
};

export function ExportsPage() {
  const [exports, setExports] = useState(initialExports);
  const [filterFormat, setFilterFormat] = useState("All");

  const filtered = filterFormat === "All" ? exports : exports.filter((e) => e.format === filterFormat);

  const handleDownload = (id: string) => {
    setExports((prev) => prev.map((e) => (e.id === id ? { ...e, downloaded: true } : e)));
    const exp = exports.find((e) => e.id === id);
    toast.success("Download started", { description: `${exp?.docTitle} (${exp?.format}) — ${exp?.size}` });
  };

  const handleRefresh = () => {
    toast.info("Exports refreshed", { description: "All export records are up to date" });
  };

  return (
    <div className="p-4 lg:p-8 max-w-[1200px] mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-[20px] text-gray-900" style={{ fontWeight: 600 }}>Exports</h1>
          <p className="text-[13px] text-muted-foreground mt-0.5">
            View and download all Doclate exports across your workspace.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative">
            <select
              value={filterFormat}
              onChange={(e) => setFilterFormat(e.target.value)}
              className="h-8 pl-3 pr-7 bg-white rounded-lg text-[12px] border border-gray-200 appearance-none cursor-pointer outline-none"
            >
              <option value="All">All formats</option>
              <option value="PDF">PDF</option>
              <option value="DOCX">DOCX</option>
              <option value="JSON">JSON</option>
            </select>
            <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3 h-3 text-gray-400 pointer-events-none" />
          </div>
          <Button variant="outline" size="sm" className="text-[12px] h-8" onClick={handleRefresh}>
            <RefreshCw className="w-3.5 h-3.5" />
            Refresh
          </Button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="divide-y divide-gray-100">
          {filtered.map((exp) => (
            <div key={exp.id} className="flex items-center gap-4 px-5 py-3.5 hover:bg-gray-50 transition-colors">
              <div className="w-9 h-9 bg-gray-100 rounded-lg flex items-center justify-center shrink-0">
                <FileText className="w-4 h-4 text-gray-500" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[13px] text-gray-900 truncate" style={{ fontWeight: 500 }}>{exp.docTitle}</p>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-[11px] text-muted-foreground">{exp.actor}</span>
                  <span className="text-gray-300">·</span>
                  <span className="text-[11px] text-muted-foreground">{exp.createdAt}</span>
                  <span className="text-gray-300">·</span>
                  <span className="text-[11px] text-muted-foreground">{exp.size}</span>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className={`text-[10px] px-2 py-0.5 rounded-full border ${formatColors[exp.format]}`} style={{ fontWeight: 500 }}>
                  {exp.format}
                </span>
                {exp.watermarked && (
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-50 text-amber-600 border border-amber-200">
                    Draft watermark
                  </span>
                )}
                {exp.downloaded ? (
                  <span className="text-[11px] text-emerald-600 flex items-center gap-1 px-2">
                    <Check className="w-3 h-3" />
                    Done
                  </span>
                ) : (
                  <Button variant="ghost" size="sm" className="text-[11px] h-7" onClick={() => handleDownload(exp.id)}>
                    <Download className="w-3 h-3" />
                    Download
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 p-3 bg-gray-50 rounded-lg border border-gray-200">
        <p className="text-[11px] text-muted-foreground">
          Export logs are retained per workspace retention policy. Draft exports include watermarks by default. Issued exports match the stored snapshot hash.
        </p>
      </div>
    </div>
  );
}