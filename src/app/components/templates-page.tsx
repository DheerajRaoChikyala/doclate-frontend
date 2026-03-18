import { useState, useMemo, useRef, useEffect } from "react";
import { useNavigate } from "react-router";
import {
  Search,
  Clock,
  FileCheck,
  Shield,
  Sparkles,
  LayoutTemplate,
  ArrowRight,
  ListChecks,
  ClipboardList,
  UserPen,
  Users,
  Info,
  X,
  LayoutGrid,
  TableProperties,
  FileText,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { Button } from "./ui/button";
import { templates, categoryColors, type Template } from "../data/mock-data";

const categories = ["All", "Finance"];

const badgeStyles: Record<string, { icon: typeof Shield; color: string; bg: string }> = {
  "GST-ready (Rule 46 fields)": { icon: Shield, color: "text-green-700", bg: "bg-green-50 border-green-200" },
  "Linked to Tax Invoice": { icon: FileCheck, color: "text-blue-700", bg: "bg-blue-50 border-blue-200" },
  "Exempt / Composition": { icon: Shield, color: "text-amber-700", bg: "bg-amber-50 border-amber-200" },
  "Reverse Charge": { icon: Shield, color: "text-red-700", bg: "bg-red-50 border-red-200" },
  "GST-ready": { icon: Shield, color: "text-green-700", bg: "bg-green-50 border-green-200" },
};

type SortKey = "name" | "requiredFields" | "updatedAt" | "estimatedTime";
type SortDir = "asc" | "desc";

export function TemplatesPage() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [viewMode, setViewMode] = useState<"grid" | "table">("grid");
  const [sortKey, setSortKey] = useState<SortKey>("name");
  const [sortDir, setSortDir] = useState<SortDir>("asc");

  const filtered = useMemo(() => {
    const list = templates.filter((t) => {
      const matchesSearch =
        !search ||
        t.name.toLowerCase().includes(search.toLowerCase()) ||
        t.description.toLowerCase().includes(search.toLowerCase());
      const matchesCategory =
        selectedCategory === "All" || t.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
    // Sort for table view
    return [...list].sort((a, b) => {
      let cmp = 0;
      if (sortKey === "name") cmp = a.name.localeCompare(b.name);
      else if (sortKey === "requiredFields") cmp = a.requiredFields - b.requiredFields;
      else if (sortKey === "updatedAt") cmp = a.updatedAt.localeCompare(b.updatedAt);
      else if (sortKey === "estimatedTime") cmp = a.estimatedTime.localeCompare(b.estimatedTime);
      return sortDir === "desc" ? -cmp : cmp;
    });
  }, [search, selectedCategory, sortKey, sortDir]);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) setSortDir(sortDir === "asc" ? "desc" : "asc");
    else { setSortKey(key); setSortDir("asc"); }
  };

  const SortIcon = ({ col }: { col: SortKey }) => {
    if (sortKey !== col) return <ChevronDown className="w-3 h-3 text-gray-300" />;
    return sortDir === "asc" ? <ChevronUp className="w-3 h-3 text-indigo-500" /> : <ChevronDown className="w-3 h-3 text-indigo-500" />;
  };

  return (
    <div className="p-4 lg:p-8 max-w-[1400px] mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-[20px] text-gray-900" style={{ fontWeight: 600 }}>
          Template Library
        </h1>
        <p className="text-[13px] text-muted-foreground mt-0.5">
          Discover templates, start creation flows, and see trust metadata.
        </p>
      </div>

      {/* Search + View Toggle */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search templates (e.g., Tax Invoice, Credit Note, PO)..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full h-9 pl-10 pr-4 bg-white rounded-lg text-[13px] border border-gray-200 outline-none focus:ring-2 focus:ring-[#030213]/10"
          />
        </div>
        <div className="flex items-center bg-white border border-gray-200 rounded-lg p-0.5 shrink-0">
          <button
            onClick={() => setViewMode("grid")}
            className={`p-1.5 rounded-md transition-colors ${viewMode === "grid" ? "bg-gray-900 text-white" : "text-gray-400 hover:text-gray-600"}`}
            title="Grid view"
          >
            <LayoutGrid className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => setViewMode("table")}
            className={`p-1.5 rounded-md transition-colors ${viewMode === "table" ? "bg-gray-900 text-white" : "text-gray-400 hover:text-gray-600"}`}
            title="Table view"
          >
            <TableProperties className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-1">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3.5 py-1.5 rounded-full text-[12px] whitespace-nowrap transition-all border ${
              selectedCategory === cat
                ? "bg-[#030213] text-white border-[#030213]"
                : "bg-white text-gray-600 border-gray-200 hover:border-gray-300"
            }`}
            style={{ fontWeight: 500 }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Template Packs Banner */}
      <div className="flex gap-3 mb-6 overflow-x-auto pb-1">
        <button
          onClick={() => setSelectedCategory("Finance")}
          className="flex items-center gap-2.5 px-4 py-2.5 bg-white rounded-xl border border-gray-200 shrink-0 hover:border-gray-300 hover:shadow-sm transition-all"
        >
          <Sparkles className="w-4 h-4 text-amber-500" />
          <span className="text-[12px] text-gray-700" style={{ fontWeight: 500 }}>GST Compliance Pack</span>
          <span className="text-[11px] text-muted-foreground">
            {templates.length} templates
          </span>
        </button>
      </div>

      {/* Empty state */}
      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 bg-white rounded-xl border border-gray-200">
          <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center mb-3">
            <LayoutTemplate className="w-5 h-5 text-gray-400" />
          </div>
          <p className="text-[14px] text-gray-900" style={{ fontWeight: 500 }}>No templates found</p>
          <p className="text-[12px] text-muted-foreground mt-1">Try a different keyword.</p>
        </div>
      ) : viewMode === "grid" ? (
        /* ═══ Grid View ═══ */
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((template) => (
            <TemplateCard key={template.id} template={template} navigate={navigate} />
          ))}
        </div>
      ) : (
        /* ═══ Table View ═══ */
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-[12px]">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="text-left px-4 py-3">
                    <button onClick={() => toggleSort("name")} className="flex items-center gap-1 text-[10px] text-gray-500 uppercase tracking-wider hover:text-gray-700" style={{ fontWeight: 600 }}>
                      Template <SortIcon col="name" />
                    </button>
                  </th>
                  <th className="text-left px-4 py-3 hidden lg:table-cell">
                    <span className="text-[10px] text-gray-500 uppercase tracking-wider" style={{ fontWeight: 600 }}>For / To</span>
                  </th>
                  <th className="text-left px-4 py-3 hidden md:table-cell">
                    <span className="text-[10px] text-gray-500 uppercase tracking-wider" style={{ fontWeight: 600 }}>Badges</span>
                  </th>
                  <th className="text-center px-4 py-3">
                    <button onClick={() => toggleSort("requiredFields")} className="flex items-center gap-1 text-[10px] text-gray-500 uppercase tracking-wider hover:text-gray-700 mx-auto" style={{ fontWeight: 600 }}>
                      Fields <SortIcon col="requiredFields" />
                    </button>
                  </th>
                  <th className="text-center px-4 py-3 hidden sm:table-cell">
                    <button onClick={() => toggleSort("estimatedTime")} className="flex items-center gap-1 text-[10px] text-gray-500 uppercase tracking-wider hover:text-gray-700 mx-auto" style={{ fontWeight: 600 }}>
                      Time <SortIcon col="estimatedTime" />
                    </button>
                  </th>
                  <th className="text-center px-4 py-3 hidden sm:table-cell">
                    <button onClick={() => toggleSort("updatedAt")} className="flex items-center gap-1 text-[10px] text-gray-500 uppercase tracking-wider hover:text-gray-700 mx-auto" style={{ fontWeight: 600 }}>
                      Updated <SortIcon col="updatedAt" />
                    </button>
                  </th>
                  <th className="text-right px-4 py-3">
                    <span className="text-[10px] text-gray-500 uppercase tracking-wider" style={{ fontWeight: 600 }}>Actions</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((tpl) => (
                  <TemplateTableRow key={tpl.id} template={tpl} navigate={navigate} />
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

/* ─────────── Table Row ─────────── */
function TemplateTableRow({
  template,
  navigate,
}: {
  template: Template;
  navigate: (path: string) => void;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <tr
      className="border-b border-gray-100 hover:bg-indigo-50/30 transition-colors cursor-pointer group"
      onClick={() => navigate(`/editor/new?template=${template.id}`)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Template name + description */}
      <td className="px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gray-100 group-hover:bg-indigo-100 rounded-lg flex items-center justify-center shrink-0 transition-colors">
            <FileText className="w-3.5 h-3.5 text-gray-400 group-hover:text-indigo-500" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-[13px] text-gray-900 truncate" style={{ fontWeight: 500 }}>{template.name}</span>
              <span className="text-[10px] text-gray-400">{template.version}</span>
              {template.pack && (
                <span className="text-[9px] text-amber-600 bg-amber-50 px-1 py-0.5 rounded border border-amber-200 hidden xl:inline">{template.pack}</span>
              )}
            </div>
            <p className="text-[11px] text-gray-500 truncate max-w-[280px]">{template.description}</p>
          </div>
        </div>
      </td>

      {/* For / To */}
      <td className="px-4 py-3 hidden lg:table-cell">
        <div className="space-y-1">
          <div className="flex items-center gap-1.5">
            <UserPen className="w-3 h-3 text-indigo-400 shrink-0" />
            <span className="text-[10px] text-gray-600 truncate max-w-[160px]">{template.preparedBy}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Users className="w-3 h-3 text-violet-400 shrink-0" />
            <span className="text-[10px] text-gray-600 truncate max-w-[160px]">{template.preparedFor}</span>
          </div>
        </div>
      </td>

      {/* Badges */}
      <td className="px-4 py-3 hidden md:table-cell">
        <div className="flex flex-wrap gap-1">
          {template.badges.map((badge) => {
            const style = badgeStyles[badge];
            const Icon = style?.icon || Shield;
            return (
              <span
                key={badge}
                className={`inline-flex items-center gap-1 text-[9px] px-1.5 py-0.5 rounded-full border ${style?.bg || "bg-gray-50 border-gray-200"} ${style?.color || "text-gray-700"}`}
                style={{ fontWeight: 500 }}
              >
                <Icon className="w-2.5 h-2.5" />
                {badge.length > 20 ? badge.slice(0, 18) + "…" : badge}
              </span>
            );
          })}
        </div>
      </td>

      {/* Fields */}
      <td className="px-4 py-3 text-center">
        <span className="text-[12px] text-gray-700" style={{ fontWeight: 500 }}>{template.requiredFields}</span>
      </td>

      {/* Time */}
      <td className="px-4 py-3 text-center hidden sm:table-cell">
        <span className="text-[11px] text-gray-500">{template.estimatedTime}</span>
      </td>

      {/* Updated */}
      <td className="px-4 py-3 text-center hidden sm:table-cell">
        <span className="text-[11px] text-gray-500">{template.updatedAt}</span>
      </td>

      {/* Actions */}
      <td className="px-4 py-3 text-right">
        <div className="flex items-center justify-end gap-1.5">
          <button
            onClick={(e) => { e.stopPropagation(); navigate(`/form-fill/${template.id}`); }}
            className="w-7 h-7 bg-indigo-50 hover:bg-indigo-100 rounded-lg flex items-center justify-center transition-colors"
            title="Fill form"
          >
            <ClipboardList className="w-3.5 h-3.5 text-indigo-500" />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); navigate(`/editor/new?template=${template.id}`); }}
            className={`text-[11px] px-2.5 py-1.5 rounded-lg transition-all flex items-center gap-1 ${hovered ? "bg-indigo-600 text-white" : "bg-gray-100 text-gray-600"}`}
            style={{ fontWeight: 500 }}
          >
            Open <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      </td>
    </tr>
  );
}

/* ─────────── Template Card with hover summary ─────────── */
function TemplateCard({
  template,
  navigate,
}: {
  template: Template;
  navigate: (path: string) => void;
}) {
  const [showSummary, setShowSummary] = useState(false);
  const hoverTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const summaryRef = useRef<HTMLDivElement>(null);

  const handleMouseEnter = () => {
    hoverTimeout.current = setTimeout(() => setShowSummary(true), 420);
  };
  const handleMouseLeave = () => {
    if (hoverTimeout.current) clearTimeout(hoverTimeout.current);
    setShowSummary(false);
  };

  useEffect(() => {
    if (!showSummary) return;
    const handler = (e: MouseEvent) => {
      if (summaryRef.current && !summaryRef.current.contains(e.target as Node)) {
        setShowSummary(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [showSummary]);

  return (
    <div
      className="relative"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div
        onClick={() => navigate(`/editor/new?template=${template.id}`)}
        className="bg-white rounded-xl border border-gray-200 hover:border-indigo-300 hover:shadow-md transition-all overflow-hidden cursor-pointer group"
      >
        {/* Card Header */}
        <div className="p-5">
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className={`text-[11px] px-2 py-0.5 rounded-full border ${categoryColors[template.category] || ""}`}>
                {template.category}
              </span>
              {template.pack && (
                <span className="text-[10px] text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded border border-amber-200">
                  {template.pack}
                </span>
              )}
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-[11px] text-muted-foreground">{template.version}</span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  navigate(`/form-fill/${template.id}`);
                }}
                className="w-8 h-8 bg-indigo-50 hover:bg-indigo-100 rounded-lg flex items-center justify-center transition-colors group/btn"
                title="Fill form"
              >
                <ClipboardList className="w-4 h-4 text-indigo-500 group-hover/btn:text-indigo-700" />
              </button>
            </div>
          </div>

          <h3 className="text-[14px] text-gray-900 mb-1.5" style={{ fontWeight: 500 }}>
            {template.name}
          </h3>
          <p className="text-[12px] text-muted-foreground leading-relaxed line-clamp-2">
            {template.description}
          </p>

          {/* ── For / To info ── */}
          <div className="mt-3 flex flex-col gap-1.5">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1 shrink-0">
                <UserPen className="w-3 h-3 text-indigo-400" />
                <span className="text-[10px] text-indigo-600 uppercase tracking-wide" style={{ fontWeight: 600 }}>For</span>
              </div>
              <span className="text-[11px] text-gray-600 truncate">{template.preparedBy}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1 shrink-0">
                <Users className="w-3 h-3 text-violet-400" />
                <span className="text-[10px] text-violet-600 uppercase tracking-wide" style={{ fontWeight: 600 }}>To</span>
              </div>
              <span className="text-[11px] text-gray-600 truncate">{template.preparedFor}</span>
            </div>
          </div>

          {/* Trust Badges */}
          {template.badges.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-3">
              {template.badges.map((badge) => {
                const style = badgeStyles[badge];
                const Icon = style?.icon || Shield;
                return (
                  <span
                    key={badge}
                    className={`inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full border ${style?.bg || "bg-gray-50 border-gray-200"} ${style?.color || "text-gray-700"}`}
                    style={{ fontWeight: 500 }}
                  >
                    <Icon className="w-3 h-3" />
                    {badge}
                  </span>
                );
              })}
            </div>
          )}

          {/* Meta */}
          <div className="flex items-center gap-4 mt-4 pt-3 border-t border-gray-100">
            <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
              <Clock className="w-3 h-3" />
              {template.estimatedTime}
            </div>
            <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
              <ListChecks className="w-3 h-3" />
              {template.requiredFields} fields
            </div>
            <span className="text-[11px] text-muted-foreground">
              Updated {template.updatedAt}
            </span>
          </div>
        </div>

        {/* Footer hint */}
        <div className="px-5 pb-4 flex items-center justify-between">
          <span className="text-[11px] text-gray-400 group-hover:text-indigo-500 transition-colors flex items-center gap-1">
            Click to open in editor
            <ArrowRight className="w-3 h-3" />
          </span>
          <button
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/form-fill/${template.id}`);
            }}
            className="text-[11px] text-indigo-500 hover:text-indigo-700 flex items-center gap-1 transition-colors"
            style={{ fontWeight: 500 }}
          >
            <ClipboardList className="w-3 h-3" />
            Fill form
          </button>
        </div>
      </div>

      {/* ── Hover summary popover ── */}
      {showSummary && (
        <div
          ref={summaryRef}
          className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 w-[340px] max-w-[95vw] bg-white rounded-xl shadow-xl border border-gray-200 z-30 overflow-hidden animate-in fade-in-0 zoom-in-95 duration-150"
        >
          <div className="px-4 py-3 bg-gradient-to-r from-indigo-50 to-violet-50 border-b border-indigo-100 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Info className="w-3.5 h-3.5 text-indigo-500" />
              <span className="text-[12px] text-indigo-900" style={{ fontWeight: 600 }}>{template.name}</span>
            </div>
            <button
              onClick={(e) => { e.stopPropagation(); setShowSummary(false); }}
              className="p-0.5 hover:bg-indigo-100 rounded transition-colors"
            >
              <X className="w-3 h-3 text-indigo-400" />
            </button>
          </div>
          <div className="px-4 py-3">
            <p className="text-[11px] text-gray-700 leading-relaxed">{template.summary}</p>

            <div className="mt-3 grid grid-cols-2 gap-2">
              <div className="bg-indigo-50/60 rounded-lg px-2.5 py-2">
                <div className="flex items-center gap-1 mb-1">
                  <UserPen className="w-3 h-3 text-indigo-500" />
                  <span className="text-[9px] text-indigo-600 uppercase tracking-wider" style={{ fontWeight: 700 }}>Prepared by</span>
                </div>
                <p className="text-[10px] text-gray-700 leading-snug">{template.preparedBy}</p>
              </div>
              <div className="bg-violet-50/60 rounded-lg px-2.5 py-2">
                <div className="flex items-center gap-1 mb-1">
                  <Users className="w-3 h-3 text-violet-500" />
                  <span className="text-[9px] text-violet-600 uppercase tracking-wider" style={{ fontWeight: 700 }}>Issued to</span>
                </div>
                <p className="text-[10px] text-gray-700 leading-snug">{template.preparedFor}</p>
              </div>
            </div>

            <div className="mt-3 flex items-center gap-3 text-[10px] text-gray-400">
              <span className="flex items-center gap-1"><ListChecks className="w-3 h-3" />{template.requiredFields} fields</span>
              <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{template.estimatedTime}</span>
              <span>{template.version}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
