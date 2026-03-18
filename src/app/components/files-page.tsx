import { useState, useMemo, useCallback, type ReactNode } from "react";
import { useNavigate, useSearchParams } from "react-router";
import {
  FileText,
  Search,
  Plus,
  MoreHorizontal,
  Eye,
  Copy,
  Download,
  Send,
  PenTool,
  ChevronDown,
  Trash2,
  Archive,
  FilePen,
  Upload,
  Star,
  Lock,
  Unlock,
  GitBranch,
  Tag,
  RotateCcw,
  FolderOpen,
  FolderPlus,
  Folder,
  FolderInput,
  Printer,
  Share2,
  Link2,
  ArrowUpDown,
  CheckSquare,
  XCircle,
  LayoutGrid,
  List,
  FileCode,
  FileSpreadsheet,
  ShieldBan,
  ChevronRight,
  Home,
  Pencil,
  X,
  Check,
  FolderSymlink,
  Palette,
  ChevronsRight,
} from "lucide-react";
import { Button } from "./ui/button";
import {
  statusLabels,
  statusColors,
  categoryColors,
  folderColors,
  type Document,
  type Folder as FolderType,
} from "../data/mock-data";
import { useAppState } from "../data/app-context";
import { toast } from "sonner";
import { VersionHistoryModal } from "./version-history-modal";
import { ImportDocumentModal } from "./import-document-modal";
import { NewDocumentDialog } from "./new-document-dialog";
import { getActiveSigningRequestForDoc, signingStatusLabels, signingStatusColors } from "../data/signing-data";

const categories = ["All", "Finance"];

type SortKey = "updatedAt" | "title" | "status" | "version" | "owner";
type SortDir = "asc" | "desc";
type ViewMode = "list" | "grid";

export function FilesPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initialStatus = searchParams.get("status") || "All";
  const {
    documents,
    folders,
    duplicateDocument,
    sendToReview,
    approveAndIssue,
    sendToSigning,
    exportDocument,
    deleteDocument,
    archiveDocument,
    restoreDocument,
    lockDocument,
    unlockDocument,
    starDocument,
    unstarDocument,
    revokeDocument,
    createVersion,
    moveToProject,
    addTag,
    bulkDelete,
    bulkArchive,
    bulkExport,
    importDocument,
    updateDocumentTitle,
    addFolder,
    deleteFolder,
    renameFolder,
    moveDocumentToFolder,
    copyFolder,
    moveFolderToFolder,
    updateFolderColor,
    bulkMoveToFolder,
  } = useAppState();

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedStatus, setSelectedStatus] = useState(initialStatus);
  const [activeAction, setActiveAction] = useState<string | null>(null);
  const [sortKey, setSortKey] = useState<SortKey>("updatedAt");
  const [sortDir, setSortDir] = useState<SortDir>("desc");
  const [viewMode, setViewMode] = useState<ViewMode>("list");
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [showSortMenu, setShowSortMenu] = useState(false);

  // Folder navigation
  const [currentFolderId, setCurrentFolderId] = useState<string | null>(null);

  // Modals
  const [versionDoc, setVersionDoc] = useState<Document | null>(null);
  const [showImport, setShowImport] = useState(false);
  const [showNewDoc, setShowNewDoc] = useState(false);
  const [showCreateFolder, setShowCreateFolder] = useState(false);
  const [newFolderName, setNewFolderName] = useState("");
  const [renameId, setRenameId] = useState<string | null>(null);
  const [renameValue, setRenameValue] = useState("");
  const [tagDocId, setTagDocId] = useState<string | null>(null);
  const [tagValue, setTagValue] = useState("");
  const [moveDocId, setMoveDocId] = useState<string | null>(null);
  const [moveValue, setMoveValue] = useState("");
  const [folderActionId, setFolderActionId] = useState<string | null>(null);
  const [renameFolderId, setRenameFolderId] = useState<string | null>(null);
  const [renameFolderValue, setRenameFolderValue] = useState("");
  const [moveToFolderDocId, setMoveToFolderDocId] = useState<string | null>(null);
  const [showBulkMoveToFolder, setShowBulkMoveToFolder] = useState(false);
  const [moveFolderPickerId, setMoveFolderPickerId] = useState<string | null>(null);
  const [colorPickerFolderId, setColorPickerFolderId] = useState<string | null>(null);

  // Breadcrumb trail
  const breadcrumbs = useMemo(() => {
    const trail: FolderType[] = [];
    let current = currentFolderId;
    while (current) {
      const f = folders.find((fo) => fo.id === current);
      if (f) {
        trail.unshift(f);
        current = f.parentId;
      } else break;
    }
    return trail;
  }, [currentFolderId, folders]);

  // Sub-folders of current folder
  const currentSubFolders = useMemo(() => {
    if (search) return [];
    return folders.filter((f) => f.parentId === currentFolderId);
  }, [folders, currentFolderId, search]);

  // Docs count for a folder (recursive)
  const folderDocCount = useCallback((folderId: string): number => {
    const directDocs = documents.filter((d) => d.folderId === folderId).length;
    const subFolders = folders.filter((f) => f.parentId === folderId);
    const subCount = subFolders.reduce((sum, sf) => sum + folderDocCount(sf.id), 0);
    return directDocs + subCount;
  }, [documents, folders]);

  // Filter docs
  const filteredDocs = useMemo(() => {
    let filtered = documents.filter((doc) => {
      const matchesSearch =
        !search ||
        doc.title.toLowerCase().includes(search.toLowerCase()) ||
        doc.docId.toLowerCase().includes(search.toLowerCase()) ||
        doc.owner.toLowerCase().includes(search.toLowerCase()) ||
        (doc.tags || []).some((t) => t.toLowerCase().includes(search.toLowerCase()));
      const matchesCategory = selectedCategory === "All" || doc.category === selectedCategory;
      const matchesStatus = selectedStatus === "All" || doc.status === selectedStatus;
      const matchesFolder = search ? true : (doc.folderId || null) === currentFolderId;
      return matchesSearch && matchesCategory && matchesStatus && matchesFolder;
    });

    filtered.sort((a, b) => {
      let cmp = 0;
      if (sortKey === "updatedAt") cmp = a.updatedAt.localeCompare(b.updatedAt);
      else if (sortKey === "title") cmp = a.title.localeCompare(b.title);
      else if (sortKey === "status") cmp = a.status.localeCompare(b.status);
      else if (sortKey === "version") cmp = a.version - b.version;
      else if (sortKey === "owner") cmp = a.owner.localeCompare(b.owner);
      return sortDir === "desc" ? -cmp : cmp;
    });

    return filtered;
  }, [search, selectedCategory, selectedStatus, documents, sortKey, sortDir, currentFolderId]);

  const statusCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    documents.forEach((d) => { counts[d.status] = (counts[d.status] || 0) + 1; });
    return counts;
  }, [documents]);

  const toggleSelect = useCallback((id: string) => {
    setSelectedIds((prev) => { const next = new Set(prev); if (next.has(id)) next.delete(id); else next.add(id); return next; });
  }, []);

  const selectAll = useCallback(() => {
    if (selectedIds.size === filteredDocs.length) setSelectedIds(new Set());
    else setSelectedIds(new Set(filteredDocs.map((d) => d.id)));
  }, [filteredDocs, selectedIds.size]);

  const clearSelection = useCallback(() => setSelectedIds(new Set()), []);

  const handleSort = (key: SortKey) => {
    if (sortKey === key) setSortDir((prev) => (prev === "asc" ? "desc" : "asc"));
    else { setSortKey(key); setSortDir("desc"); }
    setShowSortMenu(false);
  };

  const handleCreateFolder = () => {
    if (newFolderName.trim()) {
      addFolder(newFolderName.trim(), currentFolderId);
      setNewFolderName("");
      setShowCreateFolder(false);
    }
  };

  const handleRenameFolder = () => {
    if (renameFolderId && renameFolderValue.trim()) {
      renameFolder(renameFolderId, renameFolderValue.trim());
      setRenameFolderId(null);
      setRenameFolderValue("");
    }
  };

  const handleMoveDocToFolder = (docId: string, folderId: string | null) => {
    moveDocumentToFolder(docId, folderId);
    const folderName = folderId ? folders.find((f) => f.id === folderId)?.name || "folder" : "All Files";
    toast.success("Doclate moved", { description: `Moved to ${folderName}` });
    setMoveToFolderDocId(null);
  };

  const navigateToFolder = useCallback((folderId: string | null) => {
    setCurrentFolderId(folderId);
    setSelectedIds(new Set());
    setActiveAction(null);
    setFolderActionId(null);
  }, []);

  const currentFolderInfo = currentFolderId ? folders.find((f) => f.id === currentFolderId) : null;

  return (
    <div className="p-4 lg:p-8 max-w-[1400px] mx-auto">
      {/* ═══ HEADER ═══ */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-[20px] text-gray-900" style={{ fontWeight: 600 }}>Files</h1>
          <p className="text-[13px] text-muted-foreground mt-0.5">
            {currentFolderInfo
              ? currentFolderInfo.description || `Contents of ${currentFolderInfo.name}`
              : "Manage your Doclates and folders across the full lifecycle."}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="text-[12px] gap-1.5" onClick={() => { setNewFolderName(""); setShowCreateFolder(true); }}>
            <FolderPlus className="w-3.5 h-3.5" /> New Folder
          </Button>
          <Button variant="outline" size="sm" className="text-[12px] gap-1.5" onClick={() => setShowImport(true)}>
            <Upload className="w-3.5 h-3.5" /> Import
          </Button>
          <Button size="sm" className="text-[12px] gap-1.5" onClick={() => setShowNewDoc(true)}>
            <Plus className="w-3.5 h-3.5" /> New Doclate
          </Button>
        </div>
      </div>

      {/* ═══ BREADCRUMB NAVIGATION ═══ */}
      <div className="flex items-center gap-1 mb-5 min-h-[36px] overflow-x-auto pb-1">
        <button
          onClick={() => navigateToFolder(null)}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] transition-all shrink-0 ${
            currentFolderId === null
              ? "bg-gray-900 text-white shadow-sm"
              : "text-gray-500 hover:bg-gray-100 hover:text-gray-700"
          }`}
          style={{ fontWeight: 500 }}
        >
          <Home className="w-3.5 h-3.5" />
          All Files
        </button>
        {breadcrumbs.map((bc, idx) => {
          const fc = folderColors[bc.color] || folderColors.gray;
          const isLast = idx === breadcrumbs.length - 1;
          return (
            <div key={bc.id} className="flex items-center gap-1 shrink-0">
              <ChevronRight className="w-3.5 h-3.5 text-gray-300" />
              <button
                onClick={() => navigateToFolder(bc.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] transition-all ${
                  isLast ? `${fc.bg} ${fc.text} shadow-sm` : "text-gray-500 hover:bg-gray-100 hover:text-gray-700"
                }`}
                style={{ fontWeight: isLast ? 600 : 400 }}
              >
                <Folder className={`w-3.5 h-3.5 ${isLast ? fc.icon : ""}`} />
                {bc.name}
              </button>
            </div>
          );
        })}
        {currentFolderId && (
          <span className="text-[11px] text-gray-300 ml-2 shrink-0">
            Depth: {breadcrumbs.length}
          </span>
        )}
      </div>

      {/* ═══ STATUS TABS ═══ */}
      <div className="flex gap-1.5 mb-5 overflow-x-auto pb-1">
        {[
          { key: "All", label: "All", count: documents.length },
          { key: "draft", label: "Draft", count: statusCounts.draft || 0 },
          { key: "in_review", label: "In Review", count: statusCounts.in_review || 0 },
          { key: "issued", label: "Issued", count: statusCounts.issued || 0 },
          { key: "signed", label: "Signed", count: statusCounts.signed || 0 },
          { key: "archived", label: "Archived", count: statusCounts.archived || 0 },
        ].map((item) => (
          <button
            key={item.key}
            onClick={() => setSelectedStatus(item.key)}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg border text-[12px] whitespace-nowrap transition-all ${
              selectedStatus === item.key
                ? "bg-gray-900 text-white border-gray-900 shadow-sm"
                : "bg-white text-gray-600 border-gray-200 hover:border-gray-300 hover:bg-gray-50"
            }`}
            style={{ fontWeight: 500 }}
          >
            {item.label}
            <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${
              selectedStatus === item.key ? "bg-white/20" : "bg-gray-100"
            }`}>
              {item.count}
            </span>
          </button>
        ))}
      </div>

      {/* ═══ SEARCH & TOOLBAR ═══ */}
      <div className="flex flex-col sm:flex-row gap-3 mb-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search by title, docId, owner, tags..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full h-9 pl-10 pr-4 bg-white rounded-lg text-[13px] border border-gray-200 outline-none focus:ring-2 focus:ring-gray-900/10 focus:border-gray-300 transition-all"
          />
          {search && (
            <button onClick={() => setSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2">
              <X className="w-3.5 h-3.5 text-gray-400 hover:text-gray-600" />
            </button>
          )}
        </div>
        <div className="flex gap-2">
          <div className="relative">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="h-9 pl-3 pr-8 bg-white rounded-lg text-[12px] border border-gray-200 appearance-none cursor-pointer outline-none focus:ring-2 focus:ring-gray-900/10 transition-all"
            >
              {categories.map((c) => (
                <option key={c} value={c}>{c === "All" ? "All Categories" : c}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400 pointer-events-none" />
          </div>
          <div className="relative">
            <button onClick={() => setShowSortMenu(!showSortMenu)} className="h-9 px-3 bg-white rounded-lg text-[12px] border border-gray-200 hover:border-gray-300 flex items-center gap-1.5 transition-colors">
              <ArrowUpDown className="w-3.5 h-3.5 text-gray-400" />
              <span className="hidden sm:inline text-gray-600" style={{ fontWeight: 500 }}>Sort</span>
            </button>
            {showSortMenu && (
              <div>
                <div className="fixed inset-0 z-10" onClick={() => setShowSortMenu(false)} />
                <div className="absolute right-0 top-full mt-1 w-44 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-20">
                  {([
                    { key: "updatedAt" as SortKey, label: "Last Updated" },
                    { key: "title" as SortKey, label: "Title" },
                    { key: "status" as SortKey, label: "Status" },
                    { key: "version" as SortKey, label: "Version" },
                    { key: "owner" as SortKey, label: "Owner" },
                  ]).map((s) => (
                    <button key={s.key} onClick={() => handleSort(s.key)} className={`w-full flex items-center justify-between px-3 py-2 text-[12px] hover:bg-gray-50 ${sortKey === s.key ? "text-indigo-600" : "text-gray-700"}`}>
                      {s.label}
                      {sortKey === s.key && <span className="text-[10px] text-indigo-400" style={{ fontWeight: 500 }}>{sortDir === "asc" ? "A→Z" : "Z→A"}</span>}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
          <div className="flex items-center bg-white border border-gray-200 rounded-lg overflow-hidden">
            <button onClick={() => setViewMode("list")} className={`p-2 transition-colors ${viewMode === "list" ? "bg-gray-100 text-gray-800" : "text-gray-400 hover:text-gray-600"}`}>
              <List className="w-3.5 h-3.5" />
            </button>
            <button onClick={() => setViewMode("grid")} className={`p-2 transition-colors ${viewMode === "grid" ? "bg-gray-100 text-gray-800" : "text-gray-400 hover:text-gray-600"}`}>
              <LayoutGrid className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* ═══ BULK ACTION BAR ═══ */}
      {selectedIds.size > 0 && (
        <div className="mb-4 flex flex-wrap items-center gap-3 px-4 py-2.5 bg-indigo-50 border border-indigo-200 rounded-xl">
          <CheckSquare className="w-4 h-4 text-indigo-600 shrink-0" />
          <span className="text-[12px] text-indigo-800" style={{ fontWeight: 600 }}>{selectedIds.size} selected</span>
          <div className="flex items-center gap-1.5 ml-auto flex-wrap">
            <Button variant="outline" size="sm" className="text-[11px] h-7 border-indigo-200 text-indigo-700 hover:bg-indigo-100 gap-1" onClick={() => setShowBulkMoveToFolder(true)}>
              <FolderInput className="w-3 h-3" /> Move
            </Button>
            <Button variant="outline" size="sm" className="text-[11px] h-7 border-indigo-200 text-indigo-700 hover:bg-indigo-100 gap-1" onClick={() => bulkExport(Array.from(selectedIds), "PDF")}>
              <Download className="w-3 h-3" /> Export
            </Button>
            <Button variant="outline" size="sm" className="text-[11px] h-7 border-indigo-200 text-indigo-700 hover:bg-indigo-100 gap-1" onClick={() => { bulkArchive(Array.from(selectedIds)); clearSelection(); }}>
              <Archive className="w-3 h-3" /> Archive
            </Button>
            <Button variant="outline" size="sm" className="text-[11px] h-7 border-red-200 text-red-600 hover:bg-red-50 gap-1" onClick={() => { bulkDelete(Array.from(selectedIds)); clearSelection(); }}>
              <Trash2 className="w-3 h-3" /> Delete
            </Button>
            <button onClick={clearSelection} className="p-1 hover:bg-indigo-100 rounded-lg transition-colors ml-1">
              <XCircle className="w-4 h-4 text-indigo-400" />
            </button>
          </div>
        </div>
      )}

      {/* ═══ FOLDERS SECTION ═══ */}
      {(currentSubFolders.length > 0 || !search) && (
        <div className="mb-5">
          <div className="flex items-center gap-2 mb-3">
            <Folder className="w-3.5 h-3.5 text-gray-400" />
            <span className="text-[11px] text-gray-400 uppercase tracking-wider" style={{ fontWeight: 600 }}>
              Folders
            </span>
            {currentSubFolders.length > 0 && (
              <span className="text-[11px] text-gray-300 bg-gray-100 px-1.5 py-px rounded-full">
                {currentSubFolders.length}
              </span>
            )}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
            {currentSubFolders.map((folder) => {
              const fc = folderColors[folder.color] || folderColors.gray;
              const docCount = folderDocCount(folder.id);
              const subFolderCount = folders.filter((f) => f.parentId === folder.id).length;
              return (
                <div
                  key={folder.id}
                  className={`relative bg-white rounded-xl border ${fc.border} p-4 cursor-pointer transition-all hover:shadow-md hover:-translate-y-0.5 group`}
                  onClick={() => navigateToFolder(folder.id)}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className={`w-10 h-10 ${fc.bg} rounded-lg flex items-center justify-center transition-transform group-hover:scale-105`}>
                      <Folder className={`w-5 h-5 ${fc.icon}`} />
                    </div>
                    <div className="relative" onClick={(e) => e.stopPropagation()}>
                      <button
                        onClick={() => setFolderActionId(folderActionId === folder.id ? null : folder.id)}
                        className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                      >
                        <MoreHorizontal className="w-4 h-4 text-gray-400" />
                      </button>
                      {folderActionId === folder.id && (
                        <FolderContextMenu
                          folder={folder}
                          onClose={() => setFolderActionId(null)}
                          onRename={() => { setRenameFolderId(folder.id); setRenameFolderValue(folder.name); setFolderActionId(null); }}
                          onDelete={() => {
                            deleteFolder(folder.id);
                            setFolderActionId(null);
                            if (currentFolderId === folder.id) navigateToFolder(folder.parentId);
                          }}
                          onCopy={() => { copyFolder(folder.id); setFolderActionId(null); }}
                          onMove={() => { setMoveFolderPickerId(folder.id); setFolderActionId(null); }}
                          onChangeColor={() => { setColorPickerFolderId(folder.id); setFolderActionId(null); }}
                        />
                      )}
                    </div>
                  </div>
                  <p className="text-[13px] text-gray-900 truncate" style={{ fontWeight: 500 }}>{folder.name}</p>
                  {folder.description && (
                    <p className="text-[11px] text-gray-400 truncate mt-0.5">{folder.description}</p>
                  )}
                  <div className="flex items-center gap-3 mt-2.5">
                    <span className="text-[11px] text-gray-400 flex items-center gap-1">
                      <FileText className="w-3 h-3" />
                      {docCount}
                    </span>
                    {subFolderCount > 0 && (
                      <span className="text-[11px] text-gray-400 flex items-center gap-1">
                        <Folder className="w-3 h-3" />
                        {subFolderCount}
                      </span>
                    )}
                    <span className="text-[10px] text-gray-300 ml-auto">{folder.updatedAt}</span>
                  </div>
                </div>
              );
            })}

            {/* Create folder card */}
            <button
              onClick={() => { setNewFolderName(""); setShowCreateFolder(true); }}
              className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-200 p-4 text-center cursor-pointer hover:border-indigo-300 hover:bg-indigo-50/30 transition-all min-h-[130px] group"
            >
              <div className="w-10 h-10 rounded-lg bg-gray-100 group-hover:bg-indigo-100 flex items-center justify-center mb-2 transition-colors">
                <FolderPlus className="w-5 h-5 text-gray-300 group-hover:text-indigo-400 transition-colors" />
              </div>
              <span className="text-[12px] text-gray-400 group-hover:text-indigo-500 transition-colors" style={{ fontWeight: 500 }}>New Folder</span>
            </button>
          </div>
        </div>
      )}

      {/* ═══ DOCUMENTS SECTION ═══ */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
        {/* Section label */}
        <div className="flex items-center gap-2 px-4 lg:px-5 py-2.5 border-b border-gray-100">
          <FileText className="w-3.5 h-3.5 text-gray-400" />
          <span className="text-[11px] text-gray-400 uppercase tracking-wider" style={{ fontWeight: 600 }}>Doclates</span>
          <span className="text-[11px] text-gray-300 bg-gray-100 px-1.5 py-px rounded-full">
            {filteredDocs.length}
          </span>
          {search && (
            <span className="text-[11px] text-indigo-500 bg-indigo-50 px-2 py-0.5 rounded-full ml-1">
              searching across all folders
            </span>
          )}
        </div>

        {filteredDocs.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 px-4">
            <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center mb-4 border border-gray-100">
              {currentFolderId ? <FolderOpen className="w-6 h-6 text-gray-300" /> : <FileText className="w-6 h-6 text-gray-300" />}
            </div>
            <p className="text-[14px] text-gray-900" style={{ fontWeight: 500 }}>
              {currentFolderId ? "No Doclates in this folder" : "No Doclates found"}
            </p>
            <p className="text-[12px] text-muted-foreground mt-1 text-center max-w-[300px]">
              {search || selectedCategory !== "All" || selectedStatus !== "All"
                ? "Try adjusting your search or filters."
                : currentFolderId ? "Move Doclates here or create new ones." : "Create from a template to get started."}
            </p>
            <div className="flex gap-2 mt-4">
              <Button size="sm" className="text-[12px] gap-1.5" onClick={() => setShowNewDoc(true)}>
                <Plus className="w-3.5 h-3.5" /> New Doclate
              </Button>
            </div>
          </div>
        ) : viewMode === "list" ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50/50">
                  <th className="text-left px-4 lg:px-5 py-3 w-10">
                    <input type="checkbox" checked={selectedIds.size === filteredDocs.length && filteredDocs.length > 0} onChange={selectAll} className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer" />
                  </th>
                  <th className="text-left text-[11px] text-muted-foreground px-3 py-3 whitespace-nowrap" style={{ fontWeight: 500 }}>Doclate</th>
                  <th className="text-left text-[11px] text-muted-foreground px-3 py-3 whitespace-nowrap hidden md:table-cell" style={{ fontWeight: 500 }}>Category</th>
                  <th className="text-left text-[11px] text-muted-foreground px-3 py-3 whitespace-nowrap" style={{ fontWeight: 500 }}>Status</th>
                  <th className="text-left text-[11px] text-muted-foreground px-3 py-3 whitespace-nowrap hidden lg:table-cell" style={{ fontWeight: 500 }}>Version</th>
                  <th className="text-left text-[11px] text-muted-foreground px-3 py-3 whitespace-nowrap hidden lg:table-cell" style={{ fontWeight: 500 }}>Updated</th>
                  <th className="text-left text-[11px] text-muted-foreground px-3 py-3 whitespace-nowrap hidden xl:table-cell" style={{ fontWeight: 500 }}>Owner</th>
                  <th className="text-right text-[11px] text-muted-foreground px-4 lg:px-5 py-3 whitespace-nowrap" style={{ fontWeight: 500 }}>Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filteredDocs.map((doc) => (
                  <DocRow
                    key={doc.id}
                    doc={doc}
                    folders={folders}
                    navigate={navigate}
                    selected={selectedIds.has(doc.id)}
                    onToggleSelect={() => toggleSelect(doc.id)}
                    activeAction={activeAction}
                    setActiveAction={setActiveAction}
                    onDuplicate={() => { duplicateDocument(doc.id); setActiveAction(null); }}
                    onExport={(fmt) => { exportDocument(doc.id, fmt); setActiveAction(null); }}
                    onSendToReview={() => { sendToReview(doc.id); setActiveAction(null); }}
                    onIssue={() => { approveAndIssue(doc.id); setActiveAction(null); }}
                    onSendToSigning={() => { sendToSigning(doc.id); setActiveAction(null); }}
                    onArchive={() => { archiveDocument(doc.id); setActiveAction(null); }}
                    onRestore={() => { restoreDocument(doc.id); setActiveAction(null); }}
                    onDelete={() => { deleteDocument(doc.id); setActiveAction(null); }}
                    onLock={() => { lockDocument(doc.id); setActiveAction(null); }}
                    onUnlock={() => { unlockDocument(doc.id); setActiveAction(null); }}
                    onStar={() => { starDocument(doc.id); setActiveAction(null); }}
                    onUnstar={() => { unstarDocument(doc.id); setActiveAction(null); }}
                    onRevoke={() => { revokeDocument(doc.id); setActiveAction(null); }}
                    onCreateVersion={() => { createVersion(doc.id); setActiveAction(null); }}
                    onVersionHistory={() => { setVersionDoc(doc); setActiveAction(null); }}
                    onRename={() => { setRenameId(doc.id); setRenameValue(doc.title); setActiveAction(null); }}
                    onAddTag={() => { setTagDocId(doc.id); setTagValue(""); setActiveAction(null); }}
                    onMoveToProject={() => { setMoveDocId(doc.id); setMoveValue(doc.projectName || ""); setActiveAction(null); }}
                    onMoveToFolder={() => { setMoveToFolderDocId(doc.id); setActiveAction(null); }}
                  />
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 p-4">
            {filteredDocs.map((doc) => (
              <DocCard
                key={doc.id}
                doc={doc}
                folders={folders}
                navigate={navigate}
                selected={selectedIds.has(doc.id)}
                onToggleSelect={() => toggleSelect(doc.id)}
                onStar={() => doc.starred ? unstarDocument(doc.id) : starDocument(doc.id)}
              />
            ))}
          </div>
        )}
      </div>

      {/* ═══ FOOTER ═══ */}
      <div className="mt-3 flex items-center justify-between text-[11px] text-gray-400">
        <span>
          {filteredDocs.length} {filteredDocs.length === 1 ? "Doclate" : "Doclates"}
          {currentFolderId ? ` in ${breadcrumbs[breadcrumbs.length - 1]?.name || "folder"}` : ""}
          {currentSubFolders.length > 0 ? ` · ${currentSubFolders.length} folders` : ""}
        </span>
        <span>Sorted by {sortKey === "updatedAt" ? "Last Updated" : sortKey} ({sortDir === "desc" ? "newest first" : "oldest first"})</span>
      </div>

      {/* ══════════════════════════════════════════════ */}
      {/* ═══ MODALS ═══ */}
      {/* ══════════════════════════════════════════════ */}

      {/* Create Folder Modal */}
      {showCreateFolder && (
        <ModalOverlay onClose={() => setShowCreateFolder(false)}>
          <div className="w-full max-w-[440px] bg-white rounded-2xl shadow-2xl overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-indigo-50 rounded-lg flex items-center justify-center">
                  <FolderPlus className="w-4 h-4 text-indigo-600" />
                </div>
                <div>
                  <h3 className="text-[15px] text-gray-900" style={{ fontWeight: 600 }}>Create Folder</h3>
                  <p className="text-[11px] text-gray-400 flex items-center gap-1">
                    <ChevronsRight className="w-3 h-3" />
                    {currentFolderId
                      ? `Inside "${breadcrumbs[breadcrumbs.length - 1]?.name || "folder"}"`
                      : "In All Files (root)"}
                  </p>
                </div>
              </div>
              <button onClick={() => setShowCreateFolder(false)} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <X className="w-4 h-4 text-gray-400" />
              </button>
            </div>
            <div className="px-6 py-5">
              <label className="text-[12px] text-gray-700 mb-1.5 block" style={{ fontWeight: 500 }}>Folder name</label>
              <input
                autoFocus
                value={newFolderName}
                onChange={(e) => setNewFolderName(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter") handleCreateFolder(); }}
                placeholder="e.g., GST Q1 2027, Vendor Invoices..."
                className="w-full h-10 px-3 bg-gray-50 rounded-lg text-[13px] border border-gray-200 outline-none focus:ring-2 focus:ring-indigo-200 focus:border-indigo-300 mb-4 transition-all"
              />
              <div className="flex gap-2 justify-end">
                <Button variant="outline" size="sm" className="text-[12px]" onClick={() => setShowCreateFolder(false)}>Cancel</Button>
                <Button size="sm" className="text-[12px] bg-indigo-600 hover:bg-indigo-700 gap-1" onClick={handleCreateFolder} disabled={!newFolderName.trim()}>
                  <FolderPlus className="w-3.5 h-3.5" /> Create
                </Button>
              </div>
            </div>
          </div>
        </ModalOverlay>
      )}

      {/* Rename Folder Modal */}
      {renameFolderId && (
        <ModalOverlay onClose={() => setRenameFolderId(null)}>
          <div className="w-full max-w-[400px] bg-white rounded-2xl shadow-2xl overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
              <h3 className="text-[15px] text-gray-900" style={{ fontWeight: 600 }}>Rename Folder</h3>
              <button onClick={() => setRenameFolderId(null)} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <X className="w-4 h-4 text-gray-400" />
              </button>
            </div>
            <div className="px-6 py-5">
              <input
                autoFocus
                value={renameFolderValue}
                onChange={(e) => setRenameFolderValue(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter") handleRenameFolder(); }}
                className="w-full h-10 px-3 bg-gray-50 rounded-lg text-[13px] border border-gray-200 outline-none focus:ring-2 focus:ring-indigo-200 focus:border-indigo-300 mb-4 transition-all"
              />
              <div className="flex gap-2 justify-end">
                <Button variant="outline" size="sm" className="text-[12px]" onClick={() => setRenameFolderId(null)}>Cancel</Button>
                <Button size="sm" className="text-[12px] bg-indigo-600 hover:bg-indigo-700" onClick={handleRenameFolder}>Rename</Button>
              </div>
            </div>
          </div>
        </ModalOverlay>
      )}

      {/* Move to Folder Picker (single doc) */}
      {moveToFolderDocId && (
        <FolderPickerModal
          folders={folders}
          documents={documents}
          title="Move Doclate to Folder"
          onClose={() => setMoveToFolderDocId(null)}
          onSelect={(folderId) => { handleMoveDocToFolder(moveToFolderDocId, folderId); }}
          currentFolderId={documents.find((d) => d.id === moveToFolderDocId)?.folderId || null}
          excludeFolderIds={[]}
        />
      )}

      {/* Bulk Move to Folder */}
      {showBulkMoveToFolder && (
        <FolderPickerModal
          folders={folders}
          documents={documents}
          title={`Move ${selectedIds.size} Doclates to folder`}
          onClose={() => setShowBulkMoveToFolder(false)}
          onSelect={(folderId) => {
            bulkMoveToFolder(Array.from(selectedIds), folderId);
            clearSelection();
            setShowBulkMoveToFolder(false);
          }}
          currentFolderId={null}
          excludeFolderIds={[]}
        />
      )}

      {/* Move Folder to Folder */}
      {moveFolderPickerId && (
        <FolderPickerModal
          folders={folders}
          documents={documents}
          title={`Move "${folders.find((f) => f.id === moveFolderPickerId)?.name || "folder"}" to...`}
          onClose={() => setMoveFolderPickerId(null)}
          onSelect={(targetId) => {
            moveFolderToFolder(moveFolderPickerId, targetId);
            setMoveFolderPickerId(null);
          }}
          currentFolderId={folders.find((f) => f.id === moveFolderPickerId)?.parentId || null}
          excludeFolderIds={[moveFolderPickerId]}
        />
      )}

      {/* Color Picker for Folder */}
      {colorPickerFolderId && (
        <ModalOverlay onClose={() => setColorPickerFolderId(null)}>
          <div className="w-full max-w-[360px] bg-white rounded-2xl shadow-2xl overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
              <h3 className="text-[15px] text-gray-900" style={{ fontWeight: 600 }}>Folder Color</h3>
              <button onClick={() => setColorPickerFolderId(null)} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <X className="w-4 h-4 text-gray-400" />
              </button>
            </div>
            <div className="px-6 py-5">
              <div className="grid grid-cols-7 gap-3">
                {Object.entries(folderColors).map(([colorKey, fc]) => {
                  const isActive = folders.find((f) => f.id === colorPickerFolderId)?.color === colorKey;
                  return (
                    <button
                      key={colorKey}
                      onClick={() => { updateFolderColor(colorPickerFolderId, colorKey); setColorPickerFolderId(null); }}
                      className={`w-10 h-10 rounded-xl ${fc.bg} flex items-center justify-center transition-all hover:scale-110 ${isActive ? "ring-2 ring-offset-2 ring-indigo-400" : ""}`}
                    >
                      <Folder className={`w-5 h-5 ${fc.icon}`} />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </ModalOverlay>
      )}

      {/* Version History */}
      {versionDoc && (
        <VersionHistoryModal doc={versionDoc} open={!!versionDoc} onClose={() => setVersionDoc(null)} onCreateVersion={() => createVersion(versionDoc.id)} />
      )}

      {/* Import */}
      <ImportDocumentModal open={showImport} onClose={() => setShowImport(false)} onImport={importDocument} onNavigateToEditor={(id) => navigate(`/editor/${id}`)} folders={folders} onAddFolder={addFolder} />

      {/* New Document */}
      <NewDocumentDialog
        open={showNewDoc}
        onClose={() => setShowNewDoc(false)}
        onCreateFromTemplate={(tid) => {
          if (tid === "blank") {
            navigate("/editor/new?mode=canvas");
          } else {
            navigate(`/editor/new?template=${tid}`);
          }
        }}
        onOpenImport={() => setShowImport(true)}
        onCloneDocument={(docId) => duplicateDocument(docId)}
        onOpenFormFill={(tid) => navigate(`/form-fill/${tid}`)}
        documents={documents}
      />

      {/* Rename doc */}
      {renameId && (
        <ModalOverlay onClose={() => setRenameId(null)}>
          <div className="w-full max-w-[400px] bg-white rounded-2xl shadow-2xl overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
              <h3 className="text-[15px] text-gray-900" style={{ fontWeight: 600 }}>Rename Document</h3>
              <button onClick={() => setRenameId(null)} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <X className="w-4 h-4 text-gray-400" />
              </button>
            </div>
            <div className="px-6 py-5">
              <input autoFocus value={renameValue} onChange={(e) => setRenameValue(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && renameValue.trim()) { updateDocumentTitle(renameId, renameValue.trim()); setRenameId(null); } }} className="w-full h-10 px-3 bg-gray-50 rounded-lg text-[13px] border border-gray-200 outline-none focus:ring-2 focus:ring-indigo-200 focus:border-indigo-300 mb-4 transition-all" />
              <div className="flex gap-2 justify-end">
                <Button variant="outline" size="sm" className="text-[12px]" onClick={() => setRenameId(null)}>Cancel</Button>
                <Button size="sm" className="text-[12px] bg-indigo-600 hover:bg-indigo-700" onClick={() => { updateDocumentTitle(renameId, renameValue.trim()); setRenameId(null); }}>Rename</Button>
              </div>
            </div>
          </div>
        </ModalOverlay>
      )}

      {/* Add Tag */}
      {tagDocId && (
        <ModalOverlay onClose={() => setTagDocId(null)}>
          <div className="w-full max-w-[400px] bg-white rounded-2xl shadow-2xl overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
              <div>
                <h3 className="text-[15px] text-gray-900" style={{ fontWeight: 600 }}>Add Tag</h3>
                <p className="text-[11px] text-gray-400">Tags help organize and filter documents.</p>
              </div>
              <button onClick={() => setTagDocId(null)} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <X className="w-4 h-4 text-gray-400" />
              </button>
            </div>
            <div className="px-6 py-5">
              {(() => {
                const doc = documents.find((d) => d.id === tagDocId);
                const tags = doc?.tags || [];
                return tags.length > 0 ? (
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {tags.map((t) => (
                      <span key={t} className="flex items-center gap-1 text-[11px] px-2 py-0.5 bg-gray-100 rounded-full text-gray-600">{t}</span>
                    ))}
                  </div>
                ) : null;
              })()}
              <input autoFocus value={tagValue} onChange={(e) => setTagValue(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && tagValue.trim()) { addTag(tagDocId, tagValue.trim().toLowerCase()); setTagValue(""); } }} placeholder="Type tag and press Enter..." className="w-full h-10 px-3 bg-gray-50 rounded-lg text-[13px] border border-gray-200 outline-none focus:ring-2 focus:ring-indigo-200 focus:border-indigo-300 mb-4 transition-all" />
              <div className="flex gap-2 justify-end">
                <Button variant="outline" size="sm" className="text-[12px]" onClick={() => setTagDocId(null)}>Done</Button>
              </div>
            </div>
          </div>
        </ModalOverlay>
      )}

      {/* Move to project */}
      {moveDocId && (
        <ModalOverlay onClose={() => setMoveDocId(null)}>
          <div className="w-full max-w-[400px] bg-white rounded-2xl shadow-2xl overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
              <div>
                <h3 className="text-[15px] text-gray-900" style={{ fontWeight: 600 }}>Move to Project</h3>
                <p className="text-[11px] text-gray-400">Assign this Doclate to a project.</p>
              </div>
              <button onClick={() => setMoveDocId(null)} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <X className="w-4 h-4 text-gray-400" />
              </button>
            </div>
            <div className="px-6 py-5">
              <input autoFocus value={moveValue} onChange={(e) => setMoveValue(e.target.value)} placeholder="Project name..." className="w-full h-10 px-3 bg-gray-50 rounded-lg text-[13px] border border-gray-200 outline-none focus:ring-2 focus:ring-indigo-200 focus:border-indigo-300 mb-2 transition-all" />
              <div className="flex flex-wrap gap-1.5 mb-4">
                {["Webcraft Q4", "Steelworks Procurement", "GreenLeaf Engagement", "RCM Compliance Q4"].map((p) => (
                  <button key={p} onClick={() => setMoveValue(p)} className="text-[11px] px-2.5 py-1 bg-gray-100 rounded-full text-gray-600 hover:bg-gray-200 transition-colors">{p}</button>
                ))}
              </div>
              <div className="flex gap-2 justify-end">
                <Button variant="outline" size="sm" className="text-[12px]" onClick={() => setMoveDocId(null)}>Cancel</Button>
                <Button size="sm" className="text-[12px] bg-indigo-600 hover:bg-indigo-700" onClick={() => { moveToProject(moveDocId, moveValue.trim()); setMoveDocId(null); }}>Move</Button>
              </div>
            </div>
          </div>
        </ModalOverlay>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════ */
/* ═══ UTILITY COMPONENTS ═══ */
/* ═══════════════════════════════════════════ */

function ModalOverlay({ children, onClose }: { children: ReactNode; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" onClick={onClose} />
      <div className="relative z-10">{children}</div>
    </div>
  );
}

/* ═══════ FOLDER CONTEXT MENU ═══════ */

function FolderContextMenu({ folder, onClose, onRename, onDelete, onCopy, onMove, onChangeColor }: {
  folder: FolderType;
  onClose: () => void;
  onRename: () => void;
  onDelete: () => void;
  onCopy: () => void;
  onMove: () => void;
  onChangeColor: () => void;
}) {
  return (
    <div>
      <div className="fixed inset-0 z-10" onClick={onClose} />
      <div className="absolute right-0 top-full mt-1 w-48 bg-white rounded-xl shadow-xl border border-gray-200 py-1 z-20">
        <button onClick={onRename} className="w-full flex items-center gap-2.5 px-3 py-2 text-[12px] text-gray-700 hover:bg-gray-50 transition-colors">
          <Pencil className="w-3.5 h-3.5" /> Rename
        </button>
        <button onClick={onCopy} className="w-full flex items-center gap-2.5 px-3 py-2 text-[12px] text-gray-700 hover:bg-gray-50 transition-colors">
          <Copy className="w-3.5 h-3.5" /> Duplicate folder
        </button>
        <button onClick={onMove} className="w-full flex items-center gap-2.5 px-3 py-2 text-[12px] text-gray-700 hover:bg-gray-50 transition-colors">
          <FolderSymlink className="w-3.5 h-3.5" /> Move to...
        </button>
        <button onClick={onChangeColor} className="w-full flex items-center gap-2.5 px-3 py-2 text-[12px] text-gray-700 hover:bg-gray-50 transition-colors">
          <Palette className="w-3.5 h-3.5" /> Change color
        </button>
        <div className="border-t border-gray-100 my-1" />
        <button onClick={onDelete} className="w-full flex items-center gap-2.5 px-3 py-2 text-[12px] text-red-600 hover:bg-red-50 transition-colors">
          <Trash2 className="w-3.5 h-3.5" /> Delete folder
        </button>
      </div>
    </div>
  );
}

/* ═══════ FOLDER PICKER MODAL (recursive tree) ═══════ */

function FolderPickerModal({ folders, documents: _documents, title, onClose, onSelect, currentFolderId, excludeFolderIds }: {
  folders: FolderType[];
  documents: Document[];
  title: string;
  onClose: () => void;
  onSelect: (folderId: string | null) => void;
  currentFolderId: string | null;
  excludeFolderIds: string[];
}) {
  const [search, setSearch] = useState("");

  // Build a set of excluded folder IDs + their descendants
  const excludedSet = useMemo(() => {
    const set = new Set<string>();
    const addDescendants = (fid: string) => {
      set.add(fid);
      folders.filter((f) => f.parentId === fid).forEach((f) => addDescendants(f.id));
    };
    excludeFolderIds.forEach(addDescendants);
    return set;
  }, [excludeFolderIds, folders]);

  const filteredFolders = search
    ? folders.filter((f) => f.name.toLowerCase().includes(search.toLowerCase()) && !excludedSet.has(f.id))
    : [];

  const rootFolders = folders.filter((f) => f.parentId === null && !excludedSet.has(f.id));

  return (
    <ModalOverlay onClose={onClose}>
      <div className="w-full max-w-[440px] max-h-[70vh] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-indigo-50 rounded-lg flex items-center justify-center">
              <FolderInput className="w-4 h-4 text-indigo-600" />
            </div>
            <h3 className="text-[14px] text-gray-900" style={{ fontWeight: 600 }}>{title}</h3>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <X className="w-4 h-4 text-gray-400" />
          </button>
        </div>

        <div className="px-6 py-3 border-b border-gray-100 shrink-0">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
            <input
              autoFocus
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search folders..."
              className="w-full h-9 pl-9 pr-4 bg-gray-50 rounded-lg text-[12px] border border-gray-200 outline-none focus:ring-2 focus:ring-indigo-200 transition-all"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-3">
          {/* Root option */}
          <button
            onClick={() => onSelect(null)}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-all mb-1 ${
              currentFolderId === null ? "bg-indigo-50 text-indigo-700 ring-1 ring-indigo-200" : "hover:bg-gray-50 text-gray-700"
            }`}
          >
            <Home className="w-4 h-4 shrink-0" />
            <span className="text-[12px] flex-1" style={{ fontWeight: 500 }}>All Files (root)</span>
            {currentFolderId === null && <Check className="w-3.5 h-3.5 text-indigo-500 shrink-0" />}
          </button>

          {search ? (
            filteredFolders.length === 0 ? (
              <p className="text-[12px] text-gray-400 text-center py-4">No folders match your search.</p>
            ) : (
              filteredFolders.map((folder) => (
                <FolderPickerItem key={folder.id} folder={folder} folders={folders} currentFolderId={currentFolderId} onSelect={onSelect} excludedSet={excludedSet} depth={0} />
              ))
            )
          ) : (
            rootFolders.map((folder) => (
              <FolderPickerTreeItem key={folder.id} folder={folder} allFolders={folders} currentFolderId={currentFolderId} onSelect={onSelect} excludedSet={excludedSet} depth={0} />
            ))
          )}
        </div>

        <div className="px-6 py-3 border-t border-gray-100 shrink-0">
          <Button variant="outline" size="sm" className="w-full text-[12px]" onClick={onClose}>Cancel</Button>
        </div>
      </div>
    </ModalOverlay>
  );
}

function FolderPickerItem({ folder, folders, currentFolderId, onSelect }: {
  folder: FolderType; folders: FolderType[]; currentFolderId: string | null; onSelect: (folderId: string | null) => void; excludedSet: Set<string>; depth: number;
}) {
  const fc = folderColors[folder.color] || folderColors.gray;
  const isCurrent = currentFolderId === folder.id;
  // Build path
  const path: string[] = [];
  let parent = folder.parentId;
  while (parent) {
    const p = folders.find((f) => f.id === parent);
    if (p) { path.unshift(p.name); parent = p.parentId; } else break;
  }
  return (
    <button
      onClick={() => onSelect(folder.id)}
      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-all mb-0.5 ${
        isCurrent ? "bg-indigo-50 text-indigo-700 ring-1 ring-indigo-200" : "hover:bg-gray-50 text-gray-700"
      }`}
    >
      <Folder className={`w-4 h-4 ${fc.icon} shrink-0`} />
      <div className="flex-1 min-w-0">
        <span className="text-[12px] block truncate" style={{ fontWeight: 500 }}>{folder.name}</span>
        {path.length > 0 && (
          <span className="text-[10px] text-gray-400 block truncate">{path.join(" / ")}</span>
        )}
      </div>
      {isCurrent && <Check className="w-3.5 h-3.5 text-indigo-500 shrink-0" />}
    </button>
  );
}

function FolderPickerTreeItem({ folder, allFolders, currentFolderId, onSelect, excludedSet, depth }: {
  folder: FolderType; allFolders: FolderType[]; currentFolderId: string | null; onSelect: (folderId: string | null) => void; excludedSet: Set<string>; depth: number;
}) {
  const [expanded, setExpanded] = useState(depth < 2);
  const fc = folderColors[folder.color] || folderColors.gray;
  const isCurrent = currentFolderId === folder.id;
  const children = allFolders.filter((f) => f.parentId === folder.id && !excludedSet.has(f.id));

  return (
    <div>
      <div className="flex items-center gap-0.5 mb-0.5" style={{ paddingLeft: depth * 16 }}>
        {children.length > 0 ? (
          <button
            onClick={(e) => { e.stopPropagation(); setExpanded(!expanded); }}
            className="w-5 h-5 flex items-center justify-center shrink-0 hover:bg-gray-100 rounded transition-colors"
          >
            <ChevronRight className={`w-3 h-3 text-gray-400 transition-transform ${expanded ? "rotate-90" : ""}`} />
          </button>
        ) : (
          <span className="w-5" />
        )}
        <button
          onClick={() => onSelect(folder.id)}
          className={`flex-1 flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-left transition-all ${
            isCurrent ? "bg-indigo-50 text-indigo-700 ring-1 ring-indigo-200" : "hover:bg-gray-50 text-gray-700"
          }`}
        >
          <Folder className={`w-3.5 h-3.5 ${fc.icon} shrink-0`} />
          <span className="text-[12px] flex-1 truncate" style={{ fontWeight: 500 }}>{folder.name}</span>
          {isCurrent && <Check className="w-3.5 h-3.5 text-indigo-500 shrink-0" />}
        </button>
      </div>
      {expanded && children.map((child) => (
        <FolderPickerTreeItem key={child.id} folder={child} allFolders={allFolders} currentFolderId={currentFolderId} onSelect={onSelect} excludedSet={excludedSet} depth={depth + 1} />
      ))}
    </div>
  );
}

/* ═══════ DOC ROW ═══════ */

function DocRow({
  doc, folders, navigate, selected, onToggleSelect, activeAction, setActiveAction,
  onDuplicate, onExport, onSendToReview, onIssue, onSendToSigning, onArchive, onRestore, onDelete,
  onLock, onUnlock, onStar, onUnstar, onRevoke, onCreateVersion, onVersionHistory,
  onRename, onAddTag, onMoveToProject, onMoveToFolder,
}: {
  doc: Document; folders: FolderType[]; navigate: (path: string) => void; selected: boolean; onToggleSelect: () => void;
  activeAction: string | null; setActiveAction: (id: string | null) => void;
  onDuplicate: () => void; onExport: (f: string) => void; onSendToReview: () => void; onIssue: () => void;
  onSendToSigning: () => void; onArchive: () => void; onRestore: () => void; onDelete: () => void;
  onLock: () => void; onUnlock: () => void; onStar: () => void; onUnstar: () => void;
  onRevoke: () => void; onCreateVersion: () => void; onVersionHistory: () => void;
  onRename: () => void; onAddTag: () => void; onMoveToProject: () => void; onMoveToFolder: () => void;
}) {
  const folder = doc.folderId ? folders.find((f) => f.id === doc.folderId) : null;
  return (
    <tr className={`hover:bg-gray-50/80 transition-colors cursor-pointer ${selected ? "bg-indigo-50/40" : ""}`} onClick={() => navigate(`/editor/${doc.id}`)}>
      <td className="px-4 lg:px-5 py-3 w-10" onClick={(e) => e.stopPropagation()}>
        <input type="checkbox" checked={selected} onChange={onToggleSelect} className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer" />
      </td>
      <td className="px-3 py-3">
        <div className="flex items-center gap-3">
          <div className="relative w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center shrink-0">
            <FileText className="w-3.5 h-3.5 text-gray-500" />
            {doc.starred && <Star className="absolute -top-1 -right-1 w-3 h-3 text-amber-400 fill-amber-400" />}
            {doc.locked && <Lock className="absolute -bottom-1 -right-1 w-3 h-3 text-red-400" />}
          </div>
          <div className="min-w-0">
            <p className="text-[13px] text-gray-900 truncate max-w-[280px]" style={{ fontWeight: 500 }}>{doc.title}</p>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-[11px] text-muted-foreground">{doc.docId}</span>
              {folder && (
                <span className={`text-[9px] px-1.5 py-px rounded flex items-center gap-0.5 ${(folderColors[folder.color] || folderColors.gray).bg} ${(folderColors[folder.color] || folderColors.gray).text}`}>
                  <Folder className="w-2.5 h-2.5" />{folder.name}
                </span>
              )}
              {doc.projectName && <span className="text-[10px] text-indigo-500 bg-indigo-50 px-1.5 py-px rounded">{doc.projectName}</span>}
            </div>
          </div>
        </div>
      </td>
      <td className="px-3 py-3 hidden md:table-cell">
        <span className={`text-[11px] px-2 py-0.5 rounded-full border ${categoryColors[doc.category] || ""}`}>{doc.category}</span>
      </td>
      <td className="px-3 py-3">
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className={`text-[11px] px-2 py-0.5 rounded-full border ${statusColors[doc.status]?.bg} ${statusColors[doc.status]?.text}`}>{statusLabels[doc.status]}</span>
          {(() => {
            const sr = getActiveSigningRequestForDoc(doc.docId);
            if (!sr) return null;
            const sc = signingStatusColors[sr.status];
            return (
              <button
                onClick={(e) => { e.stopPropagation(); navigate(`/signing/${sr.id}`); }}
                className={`inline-flex items-center gap-1 text-[10px] px-1.5 py-0.5 rounded-full cursor-pointer transition-all hover:ring-1 hover:ring-current/20 hover:shadow-sm ${sc.bg} ${sc.text}`}
              >
                <PenTool className="w-2.5 h-2.5" />
                {signingStatusLabels[sr.status]}
              </button>
            );
          })()}
        </div>
      </td>
      <td className="px-3 py-3 text-[12px] text-gray-600 hidden lg:table-cell">v{doc.version}</td>
      <td className="px-3 py-3 text-[12px] text-gray-600 hidden lg:table-cell">{doc.updatedAt}</td>
      <td className="px-3 py-3 hidden xl:table-cell">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-white text-[9px]" style={{ fontWeight: 600 }}>{doc.ownerAvatar}</div>
          <span className="text-[12px] text-gray-600">{doc.owner}</span>
        </div>
      </td>
      <td className="px-4 lg:px-5 py-3 text-right">
        <div className="relative inline-block" onClick={(e) => e.stopPropagation()}>
          <button onClick={() => setActiveAction(activeAction === doc.id ? null : doc.id)} className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors">
            <MoreHorizontal className="w-4 h-4 text-gray-500" />
          </button>
          {activeAction === doc.id && (
            <ActionMenu doc={doc} navigate={navigate} setActiveAction={setActiveAction}
              onDuplicate={onDuplicate} onExport={onExport} onSendToReview={onSendToReview} onIssue={onIssue}
              onSendToSigning={onSendToSigning} onArchive={onArchive} onRestore={onRestore} onDelete={onDelete}
              onLock={onLock} onUnlock={onUnlock} onStar={onStar} onUnstar={onUnstar} onRevoke={onRevoke}
              onCreateVersion={onCreateVersion} onVersionHistory={onVersionHistory} onRename={onRename}
              onAddTag={onAddTag} onMoveToProject={onMoveToProject} onMoveToFolder={onMoveToFolder}
            />
          )}
        </div>
      </td>
    </tr>
  );
}

/* ═══════ DOC CARD ═══════ */

function DocCard({ doc, folders, navigate, selected, onToggleSelect, onStar }: {
  doc: Document; folders: FolderType[]; navigate: (path: string) => void; selected: boolean; onToggleSelect: () => void; onStar: () => void;
}) {
  const folder = doc.folderId ? folders.find((f) => f.id === doc.folderId) : null;
  return (
    <div onClick={() => navigate(`/editor/${doc.id}`)} className={`bg-white rounded-xl border p-4 cursor-pointer transition-all hover:shadow-md hover:-translate-y-0.5 ${selected ? "border-indigo-300 ring-1 ring-indigo-200 bg-indigo-50/30" : "border-gray-200 hover:border-gray-300"}`}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
          <input type="checkbox" checked={selected} onChange={onToggleSelect} className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer" />
        </div>
        <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
          <button onClick={onStar} className="p-1 hover:bg-gray-100 rounded transition-colors">
            <Star className={`w-3.5 h-3.5 ${doc.starred ? "text-amber-400 fill-amber-400" : "text-gray-300"}`} />
          </button>
          {doc.locked && <Lock className="w-3 h-3 text-red-400" />}
        </div>
      </div>
      <div className="w-full aspect-[3/4] bg-gray-50 rounded-lg border border-gray-100 mb-3 flex flex-col items-center justify-start pt-4 gap-1 px-3 overflow-hidden">
        <div className="w-full h-1.5 rounded-full bg-gray-200" />
        <div className="w-[80%] h-1 rounded-full bg-gray-100" />
        <div className="w-full h-1 rounded-full bg-gray-100" />
        <div className="w-[60%] h-1 rounded-full bg-gray-100 self-start" />
        <div className="w-full h-4 rounded bg-indigo-50 border border-indigo-100 mt-1" />
        <div className="w-full h-1 rounded-full bg-gray-100 mt-1" />
        <div className="w-[90%] h-1 rounded-full bg-gray-100" />
      </div>
      <p className="text-[12px] text-gray-900 truncate" style={{ fontWeight: 500 }}>{doc.title}</p>
      <p className="text-[10px] text-gray-400 mt-0.5">{doc.docId} · v{doc.version}</p>
      <div className="flex items-center gap-2 mt-2 flex-wrap">
        <span className={`text-[10px] px-1.5 py-0.5 rounded-full border ${statusColors[doc.status]?.bg} ${statusColors[doc.status]?.text}`}>{statusLabels[doc.status]}</span>
        {folder && (
          <span className={`text-[9px] px-1.5 py-px rounded flex items-center gap-0.5 ${(folderColors[folder.color] || folderColors.gray).bg} ${(folderColors[folder.color] || folderColors.gray).text}`}>
            <Folder className="w-2.5 h-2.5" />{folder.name}
          </span>
        )}
        {(() => {
          const sr = getActiveSigningRequestForDoc(doc.docId);
          if (!sr) return null;
          const sc = signingStatusColors[sr.status];
          return (
            <button
              onClick={(e) => { e.stopPropagation(); navigate(`/signing/${sr.id}`); }}
              className={`inline-flex items-center gap-1 text-[9px] px-1.5 py-0.5 rounded-full cursor-pointer transition-all hover:ring-1 hover:ring-current/20 hover:shadow-sm ${sc.bg} ${sc.text}`}
            >
              <PenTool className="w-2.5 h-2.5" />
              {signingStatusLabels[sr.status]}
            </button>
          );
        })()}
      </div>
      <div className="flex items-center gap-1.5 mt-2">
        <div className="w-5 h-5 rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-white text-[8px]" style={{ fontWeight: 600 }}>{doc.ownerAvatar}</div>
        <span className="text-[10px] text-gray-500">{doc.owner}</span>
        <span className="text-[10px] text-gray-400 ml-auto">{doc.updatedAt}</span>
      </div>
    </div>
  );
}

/* ═══════ ACTION MENU ═══════ */

function ActionMenu({
  doc, navigate, setActiveAction, onDuplicate, onExport, onSendToReview, onIssue, onSendToSigning,
  onArchive, onRestore, onDelete, onLock, onUnlock, onStar, onUnstar, onRevoke,
  onCreateVersion, onVersionHistory, onRename, onAddTag, onMoveToProject, onMoveToFolder,
}: {
  doc: Document; navigate: (path: string) => void; setActiveAction: (id: string | null) => void;
  onDuplicate: () => void; onExport: (f: string) => void; onSendToReview: () => void; onIssue: () => void;
  onSendToSigning: () => void; onArchive: () => void; onRestore: () => void; onDelete: () => void;
  onLock: () => void; onUnlock: () => void; onStar: () => void; onUnstar: () => void;
  onRevoke: () => void; onCreateVersion: () => void; onVersionHistory: () => void;
  onRename: () => void; onAddTag: () => void; onMoveToProject: () => void; onMoveToFolder: () => void;
}) {
  const [showExportSub, setShowExportSub] = useState(false);

  const MenuBtn = ({ icon: Icon, label, onClick, danger, disabled }: { icon: typeof Eye; label: string; onClick: () => void; danger?: boolean; disabled?: boolean }) => (
    <button onClick={onClick} disabled={disabled} className={`w-full flex items-center gap-2.5 px-3 py-2 text-[12px] transition-colors disabled:opacity-40 disabled:cursor-not-allowed ${danger ? "text-red-600 hover:bg-red-50" : "text-gray-700 hover:bg-gray-50"}`}>
      <Icon className="w-3.5 h-3.5 shrink-0" /> {label}
    </button>
  );
  const Divider = () => <div className="border-t border-gray-100 my-1" />;
  const SectionLabel = ({ label }: { label: string }) => (
    <div className="px-3 pt-2 pb-1"><span className="text-[9px] text-gray-400 uppercase tracking-wider" style={{ fontWeight: 600 }}>{label}</span></div>
  );

  return (
    <div>
      <div className="fixed inset-0 z-10" onClick={() => setActiveAction(null)} />
      <div className="absolute right-0 top-full mt-1 w-56 bg-white rounded-xl shadow-xl border border-gray-200 py-1 z-20 max-h-[420px] overflow-y-auto">
        <SectionLabel label="Open" />
        <MenuBtn icon={Eye} label="View details" onClick={() => { navigate(`/documents/${doc.id}`); setActiveAction(null); }} />
        <MenuBtn icon={FilePen} label="Edit in editor" onClick={() => { navigate(`/editor/${doc.id}`); setActiveAction(null); }} disabled={doc.locked} />
        <Divider />
        <SectionLabel label="Organize" />
        <MenuBtn icon={FilePen} label="Rename" onClick={onRename} />
        <MenuBtn icon={Star} label={doc.starred ? "Unstar" : "Star"} onClick={doc.starred ? onUnstar : onStar} />
        <MenuBtn icon={FolderInput} label="Move to folder" onClick={onMoveToFolder} />
        <MenuBtn icon={Tag} label="Add tag" onClick={onAddTag} />
        <MenuBtn icon={FolderOpen} label="Move to project" onClick={onMoveToProject} />
        <MenuBtn icon={Copy} label="Duplicate" onClick={onDuplicate} />
        <Divider />
        <SectionLabel label="Lifecycle" />
        <MenuBtn icon={GitBranch} label="Version history" onClick={onVersionHistory} />
        <MenuBtn icon={GitBranch} label="Create new version" onClick={onCreateVersion} />
        {doc.status === "draft" && <MenuBtn icon={Send} label="Send to review" onClick={onSendToReview} />}
        {doc.status === "in_review" && <MenuBtn icon={PenTool} label="Approve & issue" onClick={onIssue} />}
        {doc.status === "issued" && <MenuBtn icon={PenTool} label="Send to signing" onClick={onSendToSigning} />}
        {(doc.status === "issued" || doc.status === "signed") && <MenuBtn icon={ShieldBan} label="Revoke document" onClick={onRevoke} />}
        {doc.locked ? <MenuBtn icon={Unlock} label="Unlock" onClick={onUnlock} /> : <MenuBtn icon={Lock} label="Lock (read-only)" onClick={onLock} />}
        <Divider />
        <SectionLabel label="Share" />
        <MenuBtn icon={Share2} label="Share with team" onClick={() => { toast.info("Share dialog", { description: "Sharing is available in the full product (demo)" }); setActiveAction(null); }} />
        <MenuBtn icon={Link2} label="Copy share link" onClick={() => { toast.success("Link copied", { description: "Shareable link copied to clipboard (demo)" }); setActiveAction(null); }} />
        <Divider />
        <SectionLabel label="Export" />
        <div className="relative">
          <button onClick={() => setShowExportSub(!showExportSub)} className="w-full flex items-center gap-2.5 px-3 py-2 text-[12px] text-gray-700 hover:bg-gray-50 transition-colors">
            <Download className="w-3.5 h-3.5 shrink-0" /> Export as...
            <ChevronDown className={`w-3 h-3 ml-auto text-gray-400 transition-transform ${showExportSub ? "rotate-180" : ""}`} />
          </button>
          {showExportSub && (
            <div className="pl-8 pb-1">
              <button onClick={() => onExport("PDF")} className="w-full flex items-center gap-2 px-3 py-1.5 text-[11px] text-gray-600 hover:bg-gray-50"><FileText className="w-3 h-3 text-red-400" /> PDF</button>
              <button onClick={() => onExport("DOCX")} className="w-full flex items-center gap-2 px-3 py-1.5 text-[11px] text-gray-600 hover:bg-gray-50"><FileText className="w-3 h-3 text-blue-400" /> DOCX</button>
              <button onClick={() => onExport("JSON")} className="w-full flex items-center gap-2 px-3 py-1.5 text-[11px] text-gray-600 hover:bg-gray-50"><FileCode className="w-3 h-3 text-amber-400" /> JSON</button>
              <button onClick={() => onExport("XML")} className="w-full flex items-center gap-2 px-3 py-1.5 text-[11px] text-gray-600 hover:bg-gray-50"><FileCode className="w-3 h-3 text-purple-400" /> XML</button>
              <button onClick={() => onExport("XLSX")} className="w-full flex items-center gap-2 px-3 py-1.5 text-[11px] text-gray-600 hover:bg-gray-50"><FileSpreadsheet className="w-3 h-3 text-green-400" /> XLSX</button>
            </div>
          )}
        </div>
        <MenuBtn icon={Printer} label="Print" onClick={() => { toast.info("Print", { description: "Opening print dialog... (demo)" }); setActiveAction(null); }} />
        <Divider />
        <SectionLabel label="Danger zone" />
        {doc.status === "archived" ? <MenuBtn icon={RotateCcw} label="Restore from archive" onClick={onRestore} /> : <MenuBtn icon={Archive} label="Archive" onClick={onArchive} />}
        <MenuBtn icon={Trash2} label="Delete permanently" onClick={onDelete} danger />
      </div>
    </div>
  );
}
