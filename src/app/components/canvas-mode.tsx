import React, { useState, useRef, useCallback, useEffect } from "react";
import {
  Plus,
  X,
  Printer,
  GripVertical,
  AlignCenter,
  AlignStartVertical,
  AlignEndVertical,
  ChevronDown,
  Trash2,
  Hash,
  Type,
  Table,
  Minus,
  Calendar,
  FileText,
  Building2,
  MapPin,
  Shield,
  Scale,
  Layers,
  CheckSquare,
  Wand2,
  MousePointer2,
  ZoomIn,
  ZoomOut,
  LayoutGrid,
  Copy,
  Image,
  List,
  ListOrdered,
  Quote,
  Code,
  AlertCircle,
  Link,
  BarChart3,
  Columns,
  StickyNote,
  Heading1,
  Heading2,
  Search,
  ClipboardCopy,
  Pencil,
  ArrowUpToLine,
  ArrowDownToLine,
  Undo2,
  Redo2,
  Palette,
  Lock,
  Unlock,
  Move,
  AlertTriangle,
  PenLine,
  CheckCircle2,
} from "lucide-react";
import { toast } from "sonner";
import {
  type SigningRequest,
  getSigningProgress,
  signingStatusLabels,
  signingStatusColors,
} from "../data/signing-data";

// ── Types ──
export interface CanvasBlock {
  id: string;
  type: string;
  label: string;
  x: number;
  y: number;
  width: number;
  height: number;
  color: string;
  icon: string;
  content: string;
  sectionId?: string;
}

// ═══════════════════════════════════════════════════════════
// MODULE-LEVEL CANVAS BLOCKS STORE
// Lives outside React — immune to mount/unmount/re-render.
// Keyed by docId so different docs don't clobber each other.
// ═══════════════════════════════════════════════════════════
const _canvasStore = new Map<string, CanvasBlock[]>();

/** Read cached blocks for a doc (returns empty array if none) */
export function getCanvasBlocksForDoc(docId: string): CanvasBlock[] {
  return _canvasStore.get(docId) || [];
}

/** Write cached blocks for a doc */
export function setCanvasBlocksForDoc(docId: string, blocks: CanvasBlock[]): void {
  _canvasStore.set(docId, blocks);
}

/** Clear cache for a doc (e.g. on delete) */
export function clearCanvasBlocksForDoc(docId: string): void {
  _canvasStore.delete(docId);
}

// ═══════════════════════════════════════════════════════════

interface CanvasModeProps {
  docId: string;              // unique doc identifier for the store
  docType: string;
  structure: { id: string; label: string; children?: { id: string; label: string }[] }[];
  canvasData: {
    companyName: string;
    companyGSTIN: string;
    documentNumberLabel: string;
    documentNumberValue: string;
    partyLabel: string;
    partyFields: { label: string; value: string }[];
    lineItemColumns: string[];
    lineItems: { desc: string; hsn: string; qty: string; rate: string; taxable: string; gst: string; total: string }[];
    summaryRows: { label: string; value: string }[];
    grandTotalLabel: string;
    grandTotalValue: string;
    declarationText: string;
    buyerLabel: string;
    buyerName: string;
    recipientLabel: string;
    recipientName: string;
    [key: string]: unknown;
  };
  onSwitchToStructured: (blocks: CanvasBlock[]) => void;
  onOpenPrintBuilder: (blocks: CanvasBlock[]) => void;
  signingRequest?: SigningRequest | null;
}

// ── Block type definitions ──
const DOCUMENT_BLOCK_TYPES = [
  { type: "company-header", label: "Company Header", icon: "Building2", color: "#eef2ff", content: "Company name, GSTIN, address" },
  { type: "document-details", label: "Document Details", icon: "Hash", color: "#f0fdf4", content: "Invoice/PO number, date, references" },
  { type: "party-details", label: "Party Details", icon: "MapPin", color: "#fef3c7", content: "Buyer/Vendor name, GSTIN, address" },
  { type: "line-items", label: "Line Items", icon: "Table", color: "#ede9fe", content: "Products/services table with quantities" },
  { type: "tax-summary", label: "Tax Summary", icon: "Scale", color: "#fce7f3", content: "Tax breakdown & grand total" },
  { type: "bank-details", label: "Bank Details", icon: "Shield", color: "#e0f2fe", content: "Bank account, IFSC, UPI" },
  { type: "signature", label: "Signature Block", icon: "FileText", color: "#f1f5f9", content: "Authorized signatory, stamps" },
  { type: "terms", label: "Terms & Conditions", icon: "Scale", color: "#fef9c3", content: "Payment terms, jurisdiction" },
];

const GENERAL_BLOCK_TYPES = [
  { type: "heading1", label: "Heading 1", icon: "Heading1", color: "#eef2ff", content: "Main heading" },
  { type: "heading2", label: "Heading 2", icon: "Heading2", color: "#e8eaff", content: "Subheading" },
  { type: "heading", label: "Heading", icon: "Type", color: "#f0f1ff", content: "Section heading text" },
  { type: "paragraph", label: "Paragraph", icon: "Type", color: "#f8f9fa", content: "Body text content" },
  { type: "list", label: "Bullet List", icon: "List", color: "#f0fdf4", content: "Unordered bullet list" },
  { type: "ordered-list", label: "Numbered List", icon: "ListOrdered", color: "#ecfdf5", content: "Numbered ordered list" },
  { type: "quote", label: "Blockquote", icon: "Quote", color: "#fef3c7", content: "Quoted text passage" },
  { type: "image", label: "Image", icon: "Image", color: "#fce7f3", content: "Image placeholder" },
  { type: "code", label: "Code Block", icon: "Code", color: "#f1f5f9", content: "Code or monospace text" },
  { type: "alert", label: "Alert / Banner", icon: "AlertCircle", color: "#fef9c3", content: "Info, warning, or error alert" },
  { type: "notes", label: "Notes / Callout", icon: "FileText", color: "#fff7ed", content: "Special notes or callouts" },
  { type: "divider", label: "Divider", icon: "Minus", color: "#f5f5f5", content: "Horizontal divider line" },
  { type: "chart", label: "Chart", icon: "BarChart3", color: "#ede9fe", content: "Data visualization chart" },
  { type: "columns", label: "Columns", icon: "Columns", color: "#e0f2fe", content: "Multi-column layout section" },
  { type: "sticky-note", label: "Sticky Note", icon: "StickyNote", color: "#fef9c3", content: "Freeform sticky note" },
  { type: "link", label: "Link / Embed", icon: "Link", color: "#e0f2fe", content: "URL link or embedded content" },
];

const BLOCK_TYPES = [...DOCUMENT_BLOCK_TYPES, ...GENERAL_BLOCK_TYPES];

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Building2, Hash, MapPin, Table, Scale, Shield, FileText, Type, Minus, Calendar, Layers,
  Image, List, ListOrdered, Quote, Code, AlertCircle, Link, BarChart3, Columns, StickyNote, Heading1, Heading2,
};

// ── Block color palette ──
const BLOCK_COLORS = [
  { name: "Indigo", value: "#eef2ff" },
  { name: "Green", value: "#f0fdf4" },
  { name: "Amber", value: "#fef3c7" },
  { name: "Purple", value: "#ede9fe" },
  { name: "Pink", value: "#fce7f3" },
  { name: "Blue", value: "#e0f2fe" },
  { name: "Slate", value: "#f1f5f9" },
  { name: "Yellow", value: "#fef9c3" },
  { name: "Rose", value: "#fff1f2" },
  { name: "Orange", value: "#fff7ed" },
  { name: "Cyan", value: "#ecfeff" },
  { name: "White", value: "#ffffff" },
];

// ── Major section IDs (need confirmation before deleting) ──
const MAJOR_SECTIONS = new Set([
  "company-header", "party-details", "line-items", "tax-summary",
  "bank-details", "signature", "document-details",
]);

// ── History management for undo/redo ──
const MAX_HISTORY = 50;

const SNAP_GRID = 20;
const MIN_BLOCK_W = 160;
const MIN_BLOCK_H = 80;

// ── Auto-Structure: Maps block types → template section order ──
const SECTION_ORDER = [
  "company-header", "document-details", "party-details", "line-items",
  "tax-summary", "bank-details", "terms", "signature",
];

function getAutoStructuredLayout(blocks: CanvasBlock[]): CanvasBlock[] {
  const sorted = [...blocks].sort((a, b) => {
    const ai = SECTION_ORDER.indexOf(a.type);
    const bi = SECTION_ORDER.indexOf(b.type);
    const oa = ai >= 0 ? ai : 100;
    const ob = bi >= 0 ? bi : 100;
    return oa - ob;
  });
  let y = 40;
  return sorted.map((block) => {
    const result = { ...block, x: 40, y, width: 680 };
    y += block.height + 24;
    return result;
  });
}

// Helper to build initial blocks from structure
function buildBlocksFromStructure(
  structure: CanvasModeProps["structure"],
  canvasData: CanvasModeProps["canvasData"]
): CanvasBlock[] {
  const initial: CanvasBlock[] = [];
  let y = 40;
  structure.forEach((section, i) => {
    const def = BLOCK_TYPES.find((t) => t.type === section.id) || BLOCK_TYPES.find((t) => t.type === "paragraph")!;
    const block: CanvasBlock = {
      id: `cb-${section.id}-${i}`,
      type: def.type,
      label: section.label,
      x: 40,
      y,
      width: 680,
      height: def.type === "line-items" ? 200 : def.type === "divider" ? 40 : 120,
      color: def.color,
      icon: def.icon,
      content: getBlockPreviewContent(def.type, canvasData),
      sectionId: section.id,
    };
    y += block.height + 24;
    initial.push(block);
  });
  return initial;
}

// ── Canvas Mode Component ──
export function CanvasMode({ docId, docType, structure, canvasData, onSwitchToStructured, onOpenPrintBuilder, signingRequest }: CanvasModeProps) {
  // Initialize blocks: check module-level store first, then build from structure
  const [blocks, setBlocksRaw] = useState<CanvasBlock[]>(() => {
    // 1) Check the module-level store (survives unmount/remount)
    const cached = getCanvasBlocksForDoc(docId);
    if (cached.length > 0) {
      return cached;
    }
    // 2) Build from template structure
    const fromStructure = buildBlocksFromStructure(structure, canvasData);
    // 3) Save to store immediately so it's there on remount even if no mutations happen
    if (fromStructure.length > 0) {
      setCanvasBlocksForDoc(docId, fromStructure);
    }
    return fromStructure;
  });

  // Wrapper: every time we set blocks, also write to the module-level store
  const setBlocks = useCallback((updater: CanvasBlock[] | ((prev: CanvasBlock[]) => CanvasBlock[])) => {
    setBlocksRaw((prev) => {
      const next = typeof updater === "function" ? updater(prev) : updater;
      // Synchronously write to the module-level store
      setCanvasBlocksForDoc(docId, next);
      return next;
    });
  }, [docId]);

  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [dragState, setDragState] = useState<{ blockId: string; startX: number; startY: number; origPositions: Map<string, { x: number; y: number }> } | null>(null);
  const [lassoState, setLassoState] = useState<{ startX: number; startY: number; currentX: number; currentY: number } | null>(null);
  const [showBlockPalette, setShowBlockPalette] = useState(false);
  const [canvasZoom, setCanvasZoom] = useState(100);
  const [showAutoStructurePreview, setShowAutoStructurePreview] = useState(false);
  const [resizeState, setResizeState] = useState<{ blockId: string; edge: string; startX: number; startY: number; origW: number; origH: number } | null>(null);
  const canvasContainerRef = useRef<HTMLDivElement>(null);
  const canvasInnerRef = useRef<HTMLDivElement>(null);

  // ── Context menu state ──
  const [contextMenu, setContextMenu] = useState<{ blockId: string; x: number; y: number } | null>(null);

  // ── Palette search state ──
  const [paletteSearch, setPaletteSearch] = useState("");
  const paletteSearchRef = useRef<HTMLInputElement>(null);

  // ── Inline editing state ──
  const [editingBlockId, setEditingBlockId] = useState<string | null>(null);
  const editTextareaRef = useRef<HTMLTextAreaElement>(null);

  // ── Undo/Redo history ──
  const historyRef = useRef<CanvasBlock[][]>([]);
  const historyIndexRef = useRef(-1);
  const isUndoRedoRef = useRef(false);

  // Push current state to history
  const pushHistory = useCallback((state: CanvasBlock[]) => {
    if (isUndoRedoRef.current) { isUndoRedoRef.current = false; return; }
    // Truncate future states
    historyRef.current = historyRef.current.slice(0, historyIndexRef.current + 1);
    historyRef.current.push(JSON.parse(JSON.stringify(state)));
    if (historyRef.current.length > MAX_HISTORY) historyRef.current.shift();
    historyIndexRef.current = historyRef.current.length - 1;
  }, []);

  // Initialize history with initial state
  useEffect(() => {
    if (historyRef.current.length === 0) {
      historyRef.current.push(JSON.parse(JSON.stringify(blocks)));
      historyIndexRef.current = 0;
    }
  }, []); // only on mount

  const canUndo = historyIndexRef.current > 0;
  const canRedo = historyIndexRef.current < historyRef.current.length - 1;

  const handleUndo = useCallback(() => {
    if (historyIndexRef.current <= 0) return;
    historyIndexRef.current--;
    const prev = historyRef.current[historyIndexRef.current];
    if (prev) {
      isUndoRedoRef.current = true;
      setBlocks(JSON.parse(JSON.stringify(prev)));
      toast.info("Undone");
    }
  }, [setBlocks]);

  const handleRedo = useCallback(() => {
    if (historyIndexRef.current >= historyRef.current.length - 1) return;
    historyIndexRef.current++;
    const next = historyRef.current[historyIndexRef.current];
    if (next) {
      isUndoRedoRef.current = true;
      setBlocks(JSON.parse(JSON.stringify(next)));
      toast.info("Redone");
    }
  }, [setBlocks]);

  // Track block changes for history (debounced to batch rapid updates like dragging)
  const historyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    if (isUndoRedoRef.current) return;
    if (historyTimerRef.current) clearTimeout(historyTimerRef.current);
    historyTimerRef.current = setTimeout(() => {
      pushHistory(blocks);
    }, 300);
    return () => { if (historyTimerRef.current) clearTimeout(historyTimerRef.current); };
  }, [blocks, pushHistory]);

  // ── Delete confirmation state ──
  const [deleteConfirm, setDeleteConfirm] = useState<{ blockId: string; label: string; type: string } | null>(null);
  const [deleteMultiConfirm, setDeleteMultiConfirm] = useState<{ count: number; hasMajor: boolean } | null>(null);

  // ── Locked blocks ──
  const [lockedIds, setLockedIds] = useState<Set<string>>(new Set());

  // ── Snap guides state ──
  const [snapGuides, setSnapGuides] = useState<{ x: number[]; y: number[] }>({ x: [], y: [] });

  // ── Snap to grid ──
  const snap = (v: number) => Math.round(v / SNAP_GRID) * SNAP_GRID;

  // ── Select handling ──
  const handleBlockMouseDown = useCallback((e: React.MouseEvent, blockId: string) => {
    e.stopPropagation();
    if (e.button !== 0) return;

    // Selection
    if (e.shiftKey) {
      setSelectedIds((prev) => {
        const next = new Set(prev);
        if (next.has(blockId)) next.delete(blockId); else next.add(blockId);
        return next;
      });
    } else if (!selectedIds.has(blockId)) {
      setSelectedIds(new Set([blockId]));
    }

    // Don't start drag for locked blocks
    if (lockedIds.has(blockId)) return;

    // Start drag (skip locked blocks in the selection)
    const sel = selectedIds.has(blockId) ? selectedIds : new Set([blockId]);
    const origPositions = new Map<string, { x: number; y: number }>();
    blocks.forEach((b) => {
      if (sel.has(b.id) && !lockedIds.has(b.id)) origPositions.set(b.id, { x: b.x, y: b.y });
    });
    setDragState({ blockId, startX: e.clientX, startY: e.clientY, origPositions });
  }, [blocks, selectedIds, lockedIds]);

  // ── Resize handling ──
  const handleResizeMouseDown = useCallback((e: React.MouseEvent, blockId: string, edge: string) => {
    e.stopPropagation();
    e.preventDefault();
    const block = blocks.find((b) => b.id === blockId);
    if (!block) return;
    setResizeState({ blockId, edge, startX: e.clientX, startY: e.clientY, origW: block.width, origH: block.height });
  }, [blocks]);

  // ── Mouse move (drag + lasso + resize) ──
  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      const scale = canvasZoom / 100;
      if (dragState) {
        const dx = (e.clientX - dragState.startX) / scale;
        const dy = (e.clientY - dragState.startY) / scale;
        setBlocks((prev) => {
          const draggedIds = new Set(dragState.origPositions.keys());
          const otherBlocks = prev.filter((b) => !draggedIds.has(b.id));
          const newBlocks = prev.map((b) => {
            const orig = dragState.origPositions.get(b.id);
            if (!orig) return b;
            return { ...b, x: snap(Math.max(0, orig.x + dx)), y: snap(Math.max(0, orig.y + dy)) };
          });
          // Compute snap guides (alignment with other blocks)
          const guidesX: number[] = [];
          const guidesY: number[] = [];
          const GUIDE_THRESHOLD = 8;
          newBlocks.forEach((nb) => {
            if (!draggedIds.has(nb.id)) return;
            otherBlocks.forEach((ob) => {
              // Left edge alignment
              if (Math.abs(nb.x - ob.x) < GUIDE_THRESHOLD) guidesX.push(ob.x);
              // Right edge alignment
              if (Math.abs(nb.x + nb.width - (ob.x + ob.width)) < GUIDE_THRESHOLD) guidesX.push(ob.x + ob.width);
              // Center X alignment
              if (Math.abs((nb.x + nb.width / 2) - (ob.x + ob.width / 2)) < GUIDE_THRESHOLD) guidesX.push(ob.x + ob.width / 2);
              // Top edge alignment
              if (Math.abs(nb.y - ob.y) < GUIDE_THRESHOLD) guidesY.push(ob.y);
              // Bottom edge alignment
              if (Math.abs(nb.y + nb.height - (ob.y + ob.height)) < GUIDE_THRESHOLD) guidesY.push(ob.y + ob.height);
              // Center Y alignment
              if (Math.abs((nb.y + nb.height / 2) - (ob.y + ob.height / 2)) < GUIDE_THRESHOLD) guidesY.push(ob.y + ob.height / 2);
            });
          });
          setSnapGuides({ x: [...new Set(guidesX)], y: [...new Set(guidesY)] });
          return newBlocks;
        });
      }
      if (lassoState) {
        setLassoState((prev) => prev ? { ...prev, currentX: e.clientX, currentY: e.clientY } : null);
      }
      if (resizeState) {
        const dx = (e.clientX - resizeState.startX) / scale;
        const dy = (e.clientY - resizeState.startY) / scale;
        setBlocks((prev) =>
          prev.map((b) => {
            if (b.id !== resizeState.blockId) return b;
            const newW = resizeState.edge.includes("r") ? Math.max(MIN_BLOCK_W, snap(resizeState.origW + dx)) : b.width;
            const newH = resizeState.edge.includes("b") ? Math.max(MIN_BLOCK_H, snap(resizeState.origH + dy)) : b.height;
            return { ...b, width: newW, height: newH };
          })
        );
      }
    };
    const handleUp = () => {
      if (lassoState && canvasInnerRef.current) {
        const rect = canvasInnerRef.current.getBoundingClientRect();
        const scale = canvasZoom / 100;
        const lx1 = (Math.min(lassoState.startX, lassoState.currentX) - rect.left) / scale;
        const ly1 = (Math.min(lassoState.startY, lassoState.currentY) - rect.top) / scale;
        const lx2 = (Math.max(lassoState.startX, lassoState.currentX) - rect.left) / scale;
        const ly2 = (Math.max(lassoState.startY, lassoState.currentY) - rect.top) / scale;
        const selected = new Set<string>();
        blocks.forEach((b) => {
          const bx1 = b.x;
          const by1 = b.y;
          const bx2 = b.x + b.width;
          const by2 = b.y + b.height;
          if (bx1 < lx2 && bx2 > lx1 && by1 < ly2 && by2 > ly1) {
            selected.add(b.id);
          }
        });
        setSelectedIds(selected);
      }
      setDragState(null);
      setLassoState(null);
      setResizeState(null);
      setSnapGuides({ x: [], y: [] });
    };
    if (dragState || lassoState || resizeState) {
      window.addEventListener("mousemove", handleMove);
      window.addEventListener("mouseup", handleUp);
      return () => {
        window.removeEventListener("mousemove", handleMove);
        window.removeEventListener("mouseup", handleUp);
      };
    }
  }, [dragState, lassoState, resizeState, blocks, canvasZoom, setBlocks]);

  // ── Canvas background click → lasso start ──
  const handleCanvasMouseDown = useCallback((e: React.MouseEvent) => {
    if (e.target !== e.currentTarget && !(e.target as HTMLElement).dataset.canvasBg) return;
    if (e.button !== 0) return;
    setSelectedIds(new Set());
    setLassoState({ startX: e.clientX, startY: e.clientY, currentX: e.clientX, currentY: e.clientY });
  }, []);

  // ── Add block ──
  const handleAddBlock = useCallback((typeDef: typeof BLOCK_TYPES[number]) => {
    const maxY = blocks.reduce((max, b) => Math.max(max, b.y + b.height), 0);
    const newBlock: CanvasBlock = {
      id: `cb-${Date.now()}`,
      type: typeDef.type,
      label: typeDef.label,
      x: 40,
      y: snap(maxY + 40),
      width: 680,
      height: typeDef.type === "line-items" ? 200 : typeDef.type === "divider" ? 40 : 120,
      color: typeDef.color,
      icon: typeDef.icon,
      content: typeDef.content,
    };
    setBlocks((prev) => [...prev, newBlock]);
    setShowBlockPalette(false);
    toast.success(`${typeDef.label} added to canvas`);
  }, [blocks, setBlocks]);

  // ── Delete selected (with confirmation for major sections) ──
  const handleDeleteSelected = useCallback(() => {
    if (selectedIds.size === 0) return;
    const selectedBlocks = blocks.filter((b) => selectedIds.has(b.id));
    const hasMajor = selectedBlocks.some((b) => MAJOR_SECTIONS.has(b.type));
    if (hasMajor) {
      setDeleteMultiConfirm({ count: selectedIds.size, hasMajor: true });
      return;
    }
    setBlocks((prev) => prev.filter((b) => !selectedIds.has(b.id)));
    toast.success(`${selectedIds.size} block${selectedIds.size > 1 ? "s" : ""} removed`);
    setSelectedIds(new Set());
  }, [selectedIds, blocks, setBlocks]);

  const confirmDeleteSelected = useCallback(() => {
    setBlocks((prev) => prev.filter((b) => !selectedIds.has(b.id)));
    toast.success(`${selectedIds.size} block${selectedIds.size > 1 ? "s" : ""} removed`);
    setSelectedIds(new Set());
    setDeleteMultiConfirm(null);
  }, [selectedIds, setBlocks]);

  // ── Delete single block (with confirmation for major sections) ──
  const handleDeleteBlock = useCallback((blockId: string) => {
    const block = blocks.find((b) => b.id === blockId);
    if (block && MAJOR_SECTIONS.has(block.type)) {
      setDeleteConfirm({ blockId, label: block.label, type: block.type });
      return;
    }
    setBlocks((prev) => prev.filter((b) => b.id !== blockId));
    setSelectedIds((prev) => {
      const next = new Set(prev);
      next.delete(blockId);
      return next;
    });
    toast.success("Block removed");
  }, [blocks, setBlocks]);

  const confirmDeleteBlock = useCallback(() => {
    if (!deleteConfirm) return;
    setBlocks((prev) => prev.filter((b) => b.id !== deleteConfirm.blockId));
    setSelectedIds((prev) => {
      const next = new Set(prev);
      next.delete(deleteConfirm.blockId);
      return next;
    });
    toast.success(`${deleteConfirm.label} removed`);
    setDeleteConfirm(null);
  }, [deleteConfirm, setBlocks]);

  // ── Duplicate single block ──
  const handleDuplicateSingle = useCallback((blockId: string) => {
    const block = blocks.find((b) => b.id === blockId);
    if (!block) return;
    const dup = { ...block, id: `cb-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, x: block.x + 40, y: block.y + 40 };
    setBlocks((prev) => [...prev, dup]);
    setSelectedIds(new Set([dup.id]));
    toast.success(`Duplicated ${block.label}`);
  }, [blocks, setBlocks]);

  // ── Copy block content to clipboard ──
  const handleCopyBlock = useCallback((blockId: string) => {
    const block = blocks.find((b) => b.id === blockId);
    if (!block) return;
    const text = `[${block.label}]\n${block.content}`;
    navigator.clipboard.writeText(text).then(() => {
      toast.success("Copied to clipboard");
    }).catch((_e) => {
      toast.error("Failed to copy");
    });
  }, [blocks]);

  // ── Bring to front / Send to back ──
  const handleBringToFront = useCallback((blockId: string) => {
    setBlocks((prev) => {
      const block = prev.find((b) => b.id === blockId);
      if (!block) return prev;
      return [...prev.filter((b) => b.id !== blockId), block];
    });
    toast.success("Moved to front");
  }, [setBlocks]);

  const handleSendToBack = useCallback((blockId: string) => {
    setBlocks((prev) => {
      const block = prev.find((b) => b.id === blockId);
      if (!block) return prev;
      return [block, ...prev.filter((b) => b.id !== blockId)];
    });
    toast.success("Moved to back");
  }, [setBlocks]);

  // ── Context menu handler ──
  const handleBlockContextMenu = useCallback((e: React.MouseEvent, blockId: string) => {
    e.preventDefault();
    e.stopPropagation();
    setSelectedIds((prev) => {
      if (!prev.has(blockId)) return new Set([blockId]);
      return prev;
    });
    setContextMenu({ blockId, x: e.clientX, y: e.clientY });
  }, []);

  // ── Close context menu on any click or Escape ──
  useEffect(() => {
    if (!contextMenu) return;
    const close = () => setContextMenu(null);
    const closeOnEsc = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    window.addEventListener("click", close);
    window.addEventListener("keydown", closeOnEsc);
    return () => { window.removeEventListener("click", close); window.removeEventListener("keydown", closeOnEsc); };
  }, [contextMenu]);

  // ── Editable block types (all content blocks including document sections) ──
  const EDITABLE_TYPES = new Set([
    "heading1", "heading2", "heading", "paragraph", "list", "ordered-list", "quote", "code", "alert", "notes", "sticky-note",
    "company-header", "document-details", "party-details", "line-items", "tax-summary", "bank-details", "signature", "terms",
  ]);

  // ── Start inline editing ──
  const handleStartEditing = useCallback((blockId: string) => {
    const block = blocks.find((b) => b.id === blockId);
    if (!block || !EDITABLE_TYPES.has(block.type)) return;
    setEditingBlockId(blockId);
  }, [blocks]);

  // ── Save inline edit ──
  const handleSaveEdit = useCallback((blockId: string, newContent: string) => {
    setBlocks((prev) => prev.map((b) => b.id === blockId ? { ...b, content: newContent } : b));
    setEditingBlockId(null);
  }, [setBlocks]);

  // ── Cancel inline edit ──
  const handleCancelEdit = useCallback(() => {
    setEditingBlockId(null);
  }, []);

  // ── Focus textarea when editing starts ──
  useEffect(() => {
    if (editingBlockId && editTextareaRef.current) {
      editTextareaRef.current.focus();
      editTextareaRef.current.select();
    }
  }, [editingBlockId]);

  // ── Lock / Unlock ──
  const handleToggleLock = useCallback((blockId: string) => {
    setLockedIds((prev) => {
      const next = new Set(prev);
      if (next.has(blockId)) { next.delete(blockId); toast.success("Block unlocked"); }
      else { next.add(blockId); toast.success("Block locked in place"); }
      return next;
    });
  }, []);

  // ── Change block color ──
  const handleChangeColor = useCallback((blockId: string, color: string) => {
    setBlocks((prev) => prev.map((b) => b.id === blockId ? { ...b, color } : b));
  }, [setBlocks]);

  // ── Rename block label ──
  const [renamingBlockId, setRenamingBlockId] = useState<string | null>(null);
  const renameInputRef = useRef<HTMLInputElement>(null);

  const handleRenameBlock = useCallback((blockId: string, newLabel: string) => {
    if (!newLabel.trim()) return;
    setBlocks((prev) => prev.map((b) => b.id === blockId ? { ...b, label: newLabel.trim() } : b));
    setRenamingBlockId(null);
    toast.success("Block renamed");
  }, [setBlocks]);

  useEffect(() => {
    if (renamingBlockId && renameInputRef.current) {
      renameInputRef.current.focus();
      renameInputRef.current.select();
    }
  }, [renamingBlockId]);

  // ── Select all (declared before keyboard useEffect that references it) ──
  const handleSelectAll = useCallback(() => {
    setSelectedIds(new Set(blocks.map((b) => b.id)));
  }, [blocks]);

  // ── Duplicate selected ──
  const handleDuplicateSelected = useCallback(() => {
    const newBlocks: CanvasBlock[] = [];
    blocks.forEach((b) => {
      if (selectedIds.has(b.id)) {
        newBlocks.push({ ...b, id: `cb-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, x: b.x + 40, y: b.y + 40 });
      }
    });
    setBlocks((prev) => [...prev, ...newBlocks]);
    setSelectedIds(new Set(newBlocks.map((b) => b.id)));
    toast.success(`Duplicated ${newBlocks.length} block${newBlocks.length > 1 ? "s" : ""}`);
  }, [blocks, selectedIds, setBlocks]);

  // ── Keyboard shortcuts ──
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't intercept if user is typing in an input/textarea
      const tag = (e.target as HTMLElement).tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || (e.target as HTMLElement).isContentEditable) return;

      // Delete / Backspace to remove selected
      if ((e.key === "Delete" || e.key === "Backspace") && selectedIds.size > 0) {
        e.preventDefault();
        handleDeleteSelected();
      }
      // Ctrl/Cmd+A to select all
      if ((e.ctrlKey || e.metaKey) && e.key === "a") {
        e.preventDefault();
        handleSelectAll();
      }
      // Ctrl/Cmd+Z to undo
      if ((e.ctrlKey || e.metaKey) && e.key === "z" && !e.shiftKey) {
        e.preventDefault();
        handleUndo();
      }
      // Ctrl/Cmd+Shift+Z or Ctrl/Cmd+Y to redo
      if ((e.ctrlKey || e.metaKey) && (e.key === "y" || (e.key === "z" && e.shiftKey))) {
        e.preventDefault();
        handleRedo();
      }
      // Ctrl/Cmd+D to duplicate selected
      if ((e.ctrlKey || e.metaKey) && e.key === "d" && selectedIds.size > 0) {
        e.preventDefault();
        handleDuplicateSelected();
      }
      // Escape to deselect all
      if (e.key === "Escape") {
        if (editingBlockId) return; // editing handles its own Escape
        setSelectedIds(new Set());
        setContextMenu(null);
      }
      // Arrow keys to nudge selected blocks
      if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key) && selectedIds.size > 0) {
        e.preventDefault();
        const step = e.shiftKey ? SNAP_GRID * 2 : SNAP_GRID;
        const dx = e.key === "ArrowLeft" ? -step : e.key === "ArrowRight" ? step : 0;
        const dy = e.key === "ArrowUp" ? -step : e.key === "ArrowDown" ? step : 0;
        setBlocks((prev) =>
          prev.map((b) => {
            if (!selectedIds.has(b.id) || lockedIds.has(b.id)) return b;
            return { ...b, x: Math.max(0, b.x + dx), y: Math.max(0, b.y + dy) };
          })
        );
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIds, handleDeleteSelected, handleSelectAll, handleUndo, handleRedo, handleDuplicateSelected, editingBlockId, setBlocks, lockedIds]);

  // ── Alignment helpers ──
  const alignSelected = useCallback((alignment: "left" | "center" | "right" | "top" | "bottom" | "distribute-h" | "distribute-v") => {
    const sel = blocks.filter((b) => selectedIds.has(b.id));
    if (sel.length < 2) { toast.info("Select 2+ blocks to align"); return; }
    setBlocks((prev) => {
      const selBlocks = prev.filter((b) => selectedIds.has(b.id));
      if (alignment === "left") {
        const minX = Math.min(...selBlocks.map((b) => b.x));
        return prev.map((b) => selectedIds.has(b.id) ? { ...b, x: minX } : b);
      }
      if (alignment === "right") {
        const maxR = Math.max(...selBlocks.map((b) => b.x + b.width));
        return prev.map((b) => selectedIds.has(b.id) ? { ...b, x: maxR - b.width } : b);
      }
      if (alignment === "center") {
        const minX = Math.min(...selBlocks.map((b) => b.x));
        const maxR = Math.max(...selBlocks.map((b) => b.x + b.width));
        const centerX = (minX + maxR) / 2;
        return prev.map((b) => selectedIds.has(b.id) ? { ...b, x: snap(centerX - b.width / 2) } : b);
      }
      if (alignment === "top") {
        const minY = Math.min(...selBlocks.map((b) => b.y));
        return prev.map((b) => selectedIds.has(b.id) ? { ...b, y: minY } : b);
      }
      if (alignment === "bottom") {
        const maxB = Math.max(...selBlocks.map((b) => b.y + b.height));
        return prev.map((b) => selectedIds.has(b.id) ? { ...b, y: maxB - b.height } : b);
      }
      if (alignment === "distribute-v") {
        const sorted = [...selBlocks].sort((a, b) => a.y - b.y);
        const minY = sorted[0].y;
        const maxBottom = sorted[sorted.length - 1].y + sorted[sorted.length - 1].height;
        const totalH = selBlocks.reduce((sum, b) => sum + b.height, 0);
        const gap = (maxBottom - minY - totalH) / (selBlocks.length - 1);
        let cY = minY;
        const posMap = new Map<string, number>();
        sorted.forEach((b) => { posMap.set(b.id, snap(cY)); cY += b.height + gap; });
        return prev.map((b) => posMap.has(b.id) ? { ...b, y: posMap.get(b.id)! } : b);
      }
      return prev;
    });
    toast.success(`Aligned ${alignment}`);
  }, [blocks, selectedIds, setBlocks]);

  // ── Auto-structure ──
  const handleAutoStructure = useCallback(() => {
    const structured = getAutoStructuredLayout(blocks);
    setBlocks(structured);
    setSelectedIds(new Set());
    setShowAutoStructurePreview(false);
    toast.success("Blocks auto-structured into document layout");
  }, [blocks, setBlocks]);

  // ── Canvas dimensions ──
  const canvasWidth = Math.max(900, ...blocks.map((b) => b.x + b.width + 100));
  const canvasHeight = Math.max(800, ...blocks.map((b) => b.y + b.height + 200));

  // ── Lasso rect calculation ──
  const getLassoRect = () => {
    if (!lassoState || !canvasInnerRef.current) return null;
    const rect = canvasInnerRef.current.getBoundingClientRect();
    const scale = canvasZoom / 100;
    return {
      left: (Math.min(lassoState.startX, lassoState.currentX) - rect.left) / scale,
      top: (Math.min(lassoState.startY, lassoState.currentY) - rect.top) / scale,
      width: Math.abs(lassoState.currentX - lassoState.startX) / scale,
      height: Math.abs(lassoState.currentY - lassoState.startY) / scale,
    };
  };
  const lassoRect = getLassoRect();

  return (
    <div className="flex flex-col h-full bg-[#f5f6f8]">
      {/* ── Toolbar ── */}
      <div className="h-10 bg-white border-b border-gray-200 flex items-center px-3 gap-2 shrink-0">
        {/* Block palette */}
        <div className="relative">
          <button
            onClick={() => setShowBlockPalette(!showBlockPalette)}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] text-gray-700 hover:bg-gray-100 transition-colors border border-gray-200"
            style={{ fontWeight: 500 }}
          >
            <Plus className="w-3 h-3 text-indigo-500" /> Add Block <ChevronDown className="w-2.5 h-2.5 text-gray-400" />
          </button>
          {showBlockPalette && (
            <div>
              <div className="fixed inset-0 z-10" onClick={() => { setShowBlockPalette(false); setPaletteSearch(""); }} />
              <div className="absolute left-0 top-full mt-1 w-64 bg-white rounded-xl shadow-xl border border-gray-200 py-1.5 z-20 max-h-[400px] overflow-hidden flex flex-col">
                {/* Search */}
                <div className="px-3 py-1.5 shrink-0">
                  <div className="relative">
                    <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-3 h-3 text-gray-400" />
                    <input
                      ref={paletteSearchRef}
                      type="text"
                      value={paletteSearch}
                      onChange={(e) => setPaletteSearch(e.target.value)}
                      placeholder="Search blocks..."
                      className="w-full pl-6 pr-2 py-1.5 text-[11px] text-gray-700 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:border-indigo-300 focus:ring-1 focus:ring-indigo-200"
                      autoFocus
                    />
                  </div>
                </div>
                <div className="overflow-y-auto flex-1">
                {(() => {
                  const q = paletteSearch.toLowerCase().trim();
                  const filterFn = (bt: { label: string; content: string }) =>
                    !q || bt.label.toLowerCase().includes(q) || bt.content.toLowerCase().includes(q);
                  const filteredGeneral = GENERAL_BLOCK_TYPES.filter(filterFn);
                  const filteredDocument = DOCUMENT_BLOCK_TYPES.filter(filterFn);
                  if (filteredGeneral.length === 0 && filteredDocument.length === 0) {
                    return (
                      <div className="px-3 py-4 text-center">
                        <p className="text-[11px] text-gray-400">No blocks match &ldquo;{paletteSearch}&rdquo;</p>
                      </div>
                    );
                  }
                  const renderRow = (bt: typeof BLOCK_TYPES[number]) => {
                    const IconComp = ICON_MAP[bt.icon] || Hash;
                    return (
                      <button
                        key={bt.type}
                        onClick={() => { handleAddBlock(bt); setPaletteSearch(""); }}
                        className="w-full flex items-center gap-2.5 px-3 py-2 text-[11px] text-gray-700 hover:bg-gray-50 transition-colors"
                      >
                        <div className="w-6 h-6 rounded-md flex items-center justify-center shrink-0" style={{ backgroundColor: bt.color }}>
                          <IconComp className="w-3 h-3 text-gray-600" />
                        </div>
                        <div className="flex-1 text-left min-w-0">
                          <p style={{ fontWeight: 500 }}>{bt.label}</p>
                          <p className="text-[9px] text-gray-400 truncate">{bt.content}</p>
                        </div>
                      </button>
                    );
                  };
                  return (
                    <div>
                      {filteredGeneral.length > 0 && (
                        <div>
                          <div className="px-3 py-1.5">
                            <span className="text-[9px] text-gray-400 uppercase tracking-wider" style={{ fontWeight: 600 }}>General</span>
                          </div>
                          {filteredGeneral.map(renderRow)}
                        </div>
                      )}
                      {filteredGeneral.length > 0 && filteredDocument.length > 0 && (
                        <div className="mx-3 my-1 border-t border-gray-100" />
                      )}
                      {filteredDocument.length > 0 && (
                        <div>
                          <div className="px-3 py-1.5">
                            <span className="text-[9px] text-gray-400 uppercase tracking-wider" style={{ fontWeight: 600 }}>Document Sections</span>
                          </div>
                          {filteredDocument.map(renderRow)}
                        </div>
                      )}
                    </div>
                  );
                })()}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Undo / Redo */}
        <div className="flex items-center gap-0.5">
          <button
            onClick={handleUndo}
            disabled={!canUndo}
            className={`p-1.5 rounded transition-colors ${canUndo ? "hover:bg-gray-100 text-gray-500" : "text-gray-300 cursor-not-allowed"}`}
            title="Undo (Ctrl+Z)"
          >
            <Undo2 className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={handleRedo}
            disabled={!canRedo}
            className={`p-1.5 rounded transition-colors ${canRedo ? "hover:bg-gray-100 text-gray-500" : "text-gray-300 cursor-not-allowed"}`}
            title="Redo (Ctrl+Shift+Z)"
          >
            <Redo2 className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="w-px h-5 bg-gray-200" />

        {/* Selection count */}
        {selectedIds.size > 0 && (
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full" style={{ fontWeight: 600 }}>
              {selectedIds.size} selected
            </span>
            <button onClick={handleDeleteSelected} className="p-1 hover:bg-red-50 rounded text-gray-400 hover:text-red-500" title="Delete selected">
              <Trash2 className="w-3.5 h-3.5" />
            </button>
            <button onClick={handleDuplicateSelected} className="p-1 hover:bg-gray-100 rounded text-gray-400 hover:text-gray-600" title="Duplicate">
              <Copy className="w-3.5 h-3.5" />
            </button>
            <div className="w-px h-4 bg-gray-200" />
            {/* Alignment */}
            <button onClick={() => alignSelected("left")} className="p-1 hover:bg-gray-100 rounded text-gray-400 hover:text-gray-600" title="Align left">
              <AlignStartVertical className="w-3.5 h-3.5" />
            </button>
            <button onClick={() => alignSelected("center")} className="p-1 hover:bg-gray-100 rounded text-gray-400 hover:text-gray-600" title="Align center">
              <AlignCenter className="w-3.5 h-3.5" />
            </button>
            <button onClick={() => alignSelected("right")} className="p-1 hover:bg-gray-100 rounded text-gray-400 hover:text-gray-600" title="Align right">
              <AlignEndVertical className="w-3.5 h-3.5" />
            </button>
            <button onClick={() => alignSelected("distribute-v")} className="p-1 hover:bg-gray-100 rounded text-gray-400 hover:text-gray-600" title="Distribute vertically">
              <LayoutGrid className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Select all */}
        <button
          onClick={handleSelectAll}
          className="flex items-center gap-1 px-2 py-1 rounded text-[10px] text-gray-500 hover:bg-gray-100 transition-colors"
          style={{ fontWeight: 500 }}
        >
          <CheckSquare className="w-3 h-3" /> All
        </button>

        {/* Block count */}
        <span className="text-[9px] text-gray-400 hidden sm:inline" style={{ fontWeight: 500 }}>
          {blocks.length} block{blocks.length !== 1 ? "s" : ""}
          {lockedIds.size > 0 && ` · ${lockedIds.size} locked`}
        </span>

        <div className="flex-1" />

        {/* Auto-Structure */}
        <button
          onClick={() => setShowAutoStructurePreview(true)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] text-indigo-600 hover:bg-indigo-50 transition-colors border border-indigo-200"
          style={{ fontWeight: 500 }}
        >
          <Wand2 className="w-3 h-3" /> Auto-Structure
        </button>

        {/* Print Layout */}
        <button
          onClick={() => onOpenPrintBuilder(blocks)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] text-gray-700 hover:bg-gray-100 transition-colors border border-gray-200"
          style={{ fontWeight: 500 }}
        >
          <Printer className="w-3 h-3" /> Print Layout
        </button>

        {/* Zoom */}
        <div className="flex items-center gap-0.5">
          <button onClick={() => setCanvasZoom(Math.max(50, canvasZoom - 10))} className="p-1 hover:bg-gray-100 rounded">
            <ZoomOut className="w-3 h-3 text-gray-500" />
          </button>
          <span className="text-[10px] text-gray-500 w-8 text-center" style={{ fontWeight: 500 }}>{canvasZoom}%</span>
          <button onClick={() => setCanvasZoom(Math.min(200, canvasZoom + 10))} className="p-1 hover:bg-gray-100 rounded">
            <ZoomIn className="w-3 h-3 text-gray-500" />
          </button>
        </div>
      </div>

      {/* ── Canvas area ── */}
      <div
        ref={canvasContainerRef}
        className="flex-1 overflow-auto bg-[#eef0f4]"
        onMouseDown={handleCanvasMouseDown}
      >
        <div
          ref={canvasInnerRef}
          className="relative bg-white"
          data-canvas-bg="true"
          onMouseDown={handleCanvasMouseDown}
          style={{
            width: canvasWidth,
            minHeight: canvasHeight,
            transform: `scale(${canvasZoom / 100})`,
            transformOrigin: "top left",
          }}
        >
          {/* Grid dots */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage: "radial-gradient(circle, #e5e7eb 1px, transparent 1px)",
              backgroundSize: `${SNAP_GRID}px ${SNAP_GRID}px`,
              opacity: 0.5,
            }}
          />

          {/* Blocks */}
          {blocks.map((block) => {
            const isSelected = selectedIds.has(block.id);
            const IconComp = ICON_MAP[block.icon] || Hash;
            return (
              <div
                key={block.id}
                className={`absolute group transition-shadow ${isSelected ? "ring-2 ring-indigo-500 shadow-lg shadow-indigo-100" : "ring-1 ring-gray-200 hover:ring-gray-300 hover:shadow-md"}`}
                style={{
                  left: block.x,
                  top: block.y,
                  width: block.width,
                  height: block.height,
                  backgroundColor: block.color,
                  borderRadius: 12,
                  cursor: dragState ? "grabbing" : "grab",
                  zIndex: isSelected ? 10 : 1,
                  userSelect: "none",
                }}
                onMouseDown={(e) => handleBlockMouseDown(e, block.id)}
                onContextMenu={(e) => handleBlockContextMenu(e, block.id)}
              >
                {/* Block header */}
                <div className="flex items-center gap-2 px-3 pt-2.5 pb-1">
                  {lockedIds.has(block.id) ? (
                    <Lock className="w-3 h-3 text-amber-400 shrink-0" />
                  ) : (
                    <GripVertical className="w-3 h-3 text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                  )}
                  <IconComp className="w-3.5 h-3.5 text-gray-500 shrink-0" />
                  {renamingBlockId === block.id ? (
                    <input
                      ref={renameInputRef}
                      defaultValue={block.label}
                      className="text-[11px] text-gray-800 bg-white border border-indigo-300 rounded px-1.5 py-0.5 outline-none flex-1 min-w-0"
                      style={{ fontWeight: 600 }}
                      onMouseDown={(e) => e.stopPropagation()}
                      onKeyDown={(e) => {
                        e.stopPropagation();
                        if (e.key === "Enter") handleRenameBlock(block.id, (e.target as HTMLInputElement).value);
                        if (e.key === "Escape") setRenamingBlockId(null);
                      }}
                      onBlur={(e) => handleRenameBlock(block.id, e.target.value)}
                    />
                  ) : (
                    <span
                      className="text-[11px] text-gray-800 truncate"
                      style={{ fontWeight: 600 }}
                      onDoubleClick={(e) => { e.stopPropagation(); setRenamingBlockId(block.id); }}
                    >
                      {block.label}
                    </span>
                  )}
                  <div className="ml-auto flex items-center gap-1">
                    {isSelected && (
                      <span className="text-[8px] text-indigo-500 bg-indigo-50 px-1.5 py-0.5 rounded" style={{ fontWeight: 600 }}>
                        SELECTED
                      </span>
                    )}
                    {lockedIds.has(block.id) && (
                      <span className="text-[7px] text-amber-500 bg-amber-50 px-1 py-0.5 rounded" style={{ fontWeight: 600 }}>LOCKED</span>
                    )}
                    <button
                      className="p-0.5 rounded hover:bg-red-100 text-gray-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all"
                      title="Delete block"
                      onMouseDown={(e) => { e.stopPropagation(); }}
                      onClick={(e) => { e.stopPropagation(); handleDeleteBlock(block.id); }}
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                </div>
                {/* Block content preview / inline edit */}
                <div
                  className="px-4 py-2 text-[10px] text-gray-500 leading-relaxed overflow-hidden"
                  style={{ maxHeight: block.height - 40 }}
                  onDoubleClick={(e) => {
                    if (EDITABLE_TYPES.has(block.type)) {
                      e.stopPropagation();
                      handleStartEditing(block.id);
                    }
                  }}
                >
                  {editingBlockId === block.id ? (
                    <textarea
                      ref={editTextareaRef}
                      defaultValue={block.content}
                      className="w-full h-full bg-white/90 border border-indigo-300 rounded-md px-2 py-1.5 text-[10px] text-gray-700 resize-none outline-none focus:ring-2 focus:ring-indigo-200"
                      style={{ minHeight: Math.max(40, block.height - 56), cursor: "text", userSelect: "text" }}
                      onMouseDown={(e) => e.stopPropagation()}
                      onKeyDown={(e) => {
                        e.stopPropagation();
                        if (e.key === "Escape") handleCancelEdit();
                        if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
                          handleSaveEdit(block.id, (e.target as HTMLTextAreaElement).value);
                        }
                      }}
                      onBlur={(e) => handleSaveEdit(block.id, e.target.value)}
                    />
                  ) : (
                    renderBlockContent(block, canvasData, signingRequest)
                  )}
                </div>
                {/* Resize handle (bottom-right) */}
                <div
                  className="absolute bottom-0 right-0 w-4 h-4 cursor-se-resize opacity-0 group-hover:opacity-100 transition-opacity"
                  onMouseDown={(e) => handleResizeMouseDown(e, block.id, "rb")}
                >
                  <svg className="w-4 h-4 text-gray-400" viewBox="0 0 16 16" fill="currentColor">
                    <path d="M14 14H10V12H12V10H14V14ZM14 8H12V6H14V8ZM8 14H6V12H8V14Z" />
                  </svg>
                </div>
              </div>
            );
          })}

          {/* Lasso selection rectangle */}
          {lassoRect && lassoRect.width > 5 && (
            <div
              className="absolute border-2 border-indigo-400 bg-indigo-100/20 pointer-events-none"
              style={{
                left: lassoRect.left,
                top: lassoRect.top,
                width: lassoRect.width,
                height: lassoRect.height,
                borderRadius: 4,
                zIndex: 100,
              }}
            />
          )}

          {/* Snap alignment guides */}
          {snapGuides.x.map((gx, i) => (
            <div
              key={`gx-${i}`}
              className="absolute pointer-events-none"
              style={{
                left: gx,
                top: 0,
                width: 1,
                height: canvasHeight,
                backgroundColor: "#6366f1",
                opacity: 0.4,
                zIndex: 50,
              }}
            />
          ))}
          {snapGuides.y.map((gy, i) => (
            <div
              key={`gy-${i}`}
              className="absolute pointer-events-none"
              style={{
                left: 0,
                top: gy,
                width: canvasWidth,
                height: 1,
                backgroundColor: "#6366f1",
                opacity: 0.4,
                zIndex: 50,
              }}
            />
          ))}

          {/* Empty state hint */}
          {blocks.length === 0 && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="text-center">
                <MousePointer2 className="w-8 h-8 text-gray-300 mx-auto mb-3" />
                <p className="text-[14px] text-gray-400" style={{ fontWeight: 500 }}>Click "Add Block" to start building</p>
                <p className="text-[11px] text-gray-300 mt-1">Drag blocks anywhere on this infinite canvas</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ── Auto-Structure Preview Modal ── */}
      {showAutoStructurePreview && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/40" onClick={() => setShowAutoStructurePreview(false)} />
          <div className="relative z-10 w-[560px] max-w-[95vw] bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-indigo-100 flex items-center justify-center">
                  <Wand2 className="w-4 h-4 text-indigo-600" />
                </div>
                <div>
                  <p className="text-[14px] text-gray-900" style={{ fontWeight: 600 }}>Auto-Structure</p>
                  <p className="text-[11px] text-gray-500">Organize {blocks.length} blocks into a document layout</p>
                </div>
              </div>
              <button onClick={() => setShowAutoStructurePreview(false)} className="p-1.5 hover:bg-gray-100 rounded-lg">
                <X className="w-4 h-4 text-gray-400" />
              </button>
            </div>
            <div className="p-6">
              {/* Preview of proposed structure */}
              <div className="bg-gray-50 rounded-xl p-4 mb-4 border border-gray-200">
                <p className="text-[10px] text-gray-400 uppercase tracking-wider mb-3" style={{ fontWeight: 600 }}>Proposed Order</p>
                <div className="space-y-1.5">
                  {getAutoStructuredLayout(blocks).map((block, idx) => {
                    const IconComp = ICON_MAP[block.icon] || Hash;
                    return (
                      <div key={block.id} className="flex items-center gap-2.5 px-3 py-2 bg-white rounded-lg border border-gray-100">
                        <span className="text-[10px] text-gray-400 w-4 text-right" style={{ fontWeight: 500 }}>{idx + 1}</span>
                        <div className="w-5 h-5 rounded flex items-center justify-center" style={{ backgroundColor: block.color }}>
                          <IconComp className="w-3 h-3 text-gray-500" />
                        </div>
                        <span className="text-[11px] text-gray-700" style={{ fontWeight: 500 }}>{block.label}</span>
                        <span className="text-[9px] text-gray-400 ml-auto">{block.width}x{block.height}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
              <p className="text-[10px] text-gray-400 mb-4">
                Blocks will be arranged vertically in standard document order. You can always drag to reposition after.
              </p>
              <div className="flex items-center gap-3">
                <button
                  onClick={handleAutoStructure}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-indigo-600 text-white rounded-xl text-[12px] hover:bg-indigo-700 transition-colors"
                  style={{ fontWeight: 600 }}
                >
                  <Wand2 className="w-3.5 h-3.5" /> Apply Structure
                </button>
                <button
                  onClick={() => { handleAutoStructure(); onSwitchToStructured(blocks); }}
                  className="flex items-center justify-center gap-2 px-4 py-2.5 border border-indigo-200 text-indigo-600 rounded-xl text-[12px] hover:bg-indigo-50 transition-colors"
                  style={{ fontWeight: 500 }}
                >
                  <Layers className="w-3.5 h-3.5" /> Structure & Switch
                </button>
                <button
                  onClick={() => setShowAutoStructurePreview(false)}
                  className="px-4 py-2.5 text-gray-500 text-[12px] hover:bg-gray-100 rounded-xl transition-colors"
                  style={{ fontWeight: 500 }}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── Context Menu ── */}
      {contextMenu && (() => {
        const ctxBlock = blocks.find((b) => b.id === contextMenu.blockId);
        const isEditable = ctxBlock && EDITABLE_TYPES.has(ctxBlock.type);
        const isLocked = lockedIds.has(contextMenu.blockId);
        return (
          <div
            className="fixed bg-white border border-gray-200 rounded-xl shadow-xl z-[200] py-1 min-w-[200px]"
            style={{ left: contextMenu.x, top: contextMenu.y }}
            onClick={(e) => e.stopPropagation()}
          >
            {isEditable && (
              <button
                onClick={() => { handleStartEditing(contextMenu.blockId); setContextMenu(null); }}
                className="w-full flex items-center gap-2.5 px-3 py-2 text-[11px] text-gray-700 hover:bg-gray-50 transition-colors"
              >
                <Pencil className="w-3.5 h-3.5 text-gray-400" /> Edit Content
              </button>
            )}
            <button
              onClick={() => { setRenamingBlockId(contextMenu.blockId); setContextMenu(null); }}
              className="w-full flex items-center gap-2.5 px-3 py-2 text-[11px] text-gray-700 hover:bg-gray-50 transition-colors"
            >
              <Type className="w-3.5 h-3.5 text-gray-400" /> Rename
            </button>
            <button
              onClick={() => { handleDuplicateSingle(contextMenu.blockId); setContextMenu(null); }}
              className="w-full flex items-center gap-2.5 px-3 py-2 text-[11px] text-gray-700 hover:bg-gray-50 transition-colors"
            >
              <Copy className="w-3.5 h-3.5 text-gray-400" /> Duplicate
            </button>
            <button
              onClick={() => { handleCopyBlock(contextMenu.blockId); setContextMenu(null); }}
              className="w-full flex items-center gap-2.5 px-3 py-2 text-[11px] text-gray-700 hover:bg-gray-50 transition-colors"
            >
              <ClipboardCopy className="w-3.5 h-3.5 text-gray-400" /> Copy Content
            </button>
            <div className="mx-2 my-1 border-t border-gray-100" />
            {/* Color picker */}
            <div className="px-3 py-1.5">
              <p className="text-[9px] text-gray-400 mb-1.5" style={{ fontWeight: 600 }}>COLOR</p>
              <div className="flex flex-wrap gap-1">
                {BLOCK_COLORS.map((c) => (
                  <button
                    key={c.value}
                    onClick={() => { handleChangeColor(contextMenu.blockId, c.value); setContextMenu(null); }}
                    className={`w-5 h-5 rounded-full border-2 transition-all hover:scale-110 ${ctxBlock?.color === c.value ? "border-indigo-500 ring-1 ring-indigo-300" : "border-gray-200"}`}
                    style={{ backgroundColor: c.value }}
                    title={c.name}
                  />
                ))}
              </div>
            </div>
            <div className="mx-2 my-1 border-t border-gray-100" />
            <button
              onClick={() => { handleToggleLock(contextMenu.blockId); setContextMenu(null); }}
              className="w-full flex items-center gap-2.5 px-3 py-2 text-[11px] text-gray-700 hover:bg-gray-50 transition-colors"
            >
              {isLocked ? <Unlock className="w-3.5 h-3.5 text-gray-400" /> : <Lock className="w-3.5 h-3.5 text-gray-400" />}
              {isLocked ? "Unlock Position" : "Lock Position"}
            </button>
            <button
              onClick={() => { handleBringToFront(contextMenu.blockId); setContextMenu(null); }}
              className="w-full flex items-center gap-2.5 px-3 py-2 text-[11px] text-gray-700 hover:bg-gray-50 transition-colors"
            >
              <ArrowUpToLine className="w-3.5 h-3.5 text-gray-400" /> Bring to Front
            </button>
            <button
              onClick={() => { handleSendToBack(contextMenu.blockId); setContextMenu(null); }}
              className="w-full flex items-center gap-2.5 px-3 py-2 text-[11px] text-gray-700 hover:bg-gray-50 transition-colors"
            >
              <ArrowDownToLine className="w-3.5 h-3.5 text-gray-400" /> Send to Back
            </button>
            <div className="mx-2 my-1 border-t border-gray-100" />
            <button
              onClick={() => { handleDeleteBlock(contextMenu.blockId); setContextMenu(null); }}
              className="w-full flex items-center gap-2.5 px-3 py-2 text-[11px] text-red-600 hover:bg-red-50 transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" /> Delete
            </button>
          </div>
        );
      })()}

      {/* ── Delete Confirmation Dialog (single block) ── */}
      {deleteConfirm && (
        <div className="fixed inset-0 z-[300] flex items-center justify-center">
          <div className="absolute inset-0 bg-black/40" onClick={() => setDeleteConfirm(null)} />
          <div className="relative z-10 w-[400px] max-w-[95vw] bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-red-500" />
              </div>
              <div>
                <p className="text-[14px] text-gray-900" style={{ fontWeight: 600 }}>Delete {deleteConfirm.label}?</p>
                <p className="text-[11px] text-gray-500">This is a major document section</p>
              </div>
            </div>
            <div className="px-6 py-4">
              <p className="text-[12px] text-gray-600 leading-relaxed">
                <span style={{ fontWeight: 600 }}>{deleteConfirm.label}</span> is a critical section of your document.
                Removing it may affect the document structure and any data it contains. This action can be undone with <span className="px-1 py-0.5 bg-gray-100 rounded text-[10px]" style={{ fontWeight: 600 }}>Ctrl+Z</span>.
              </p>
            </div>
            <div className="px-6 py-3 bg-gray-50 flex items-center justify-end gap-2">
              <button
                onClick={() => setDeleteConfirm(null)}
                className="px-4 py-2 text-[12px] text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                style={{ fontWeight: 500 }}
              >
                Cancel
              </button>
              <button
                onClick={confirmDeleteBlock}
                className="px-4 py-2 text-[12px] text-white bg-red-600 hover:bg-red-700 rounded-lg transition-colors"
                style={{ fontWeight: 600 }}
              >
                Delete Section
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Delete Confirmation Dialog (multi-select with major sections) ── */}
      {deleteMultiConfirm && (
        <div className="fixed inset-0 z-[300] flex items-center justify-center">
          <div className="absolute inset-0 bg-black/40" onClick={() => setDeleteMultiConfirm(null)} />
          <div className="relative z-10 w-[400px] max-w-[95vw] bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-red-500" />
              </div>
              <div>
                <p className="text-[14px] text-gray-900" style={{ fontWeight: 600 }}>Delete {deleteMultiConfirm.count} blocks?</p>
                <p className="text-[11px] text-gray-500">Selection includes major document sections</p>
              </div>
            </div>
            <div className="px-6 py-4">
              <p className="text-[12px] text-gray-600 leading-relaxed">
                Your selection includes important document sections that may contain critical data.
                This action can be undone with <span className="px-1 py-0.5 bg-gray-100 rounded text-[10px]" style={{ fontWeight: 600 }}>Ctrl+Z</span>.
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {blocks.filter((b) => selectedIds.has(b.id) && MAJOR_SECTIONS.has(b.type)).map((b) => (
                  <span key={b.id} className="text-[10px] text-red-600 bg-red-50 px-2 py-1 rounded-full" style={{ fontWeight: 500 }}>
                    {b.label}
                  </span>
                ))}
              </div>
            </div>
            <div className="px-6 py-3 bg-gray-50 flex items-center justify-end gap-2">
              <button
                onClick={() => setDeleteMultiConfirm(null)}
                className="px-4 py-2 text-[12px] text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                style={{ fontWeight: 500 }}
              >
                Cancel
              </button>
              <button
                onClick={confirmDeleteSelected}
                className="px-4 py-2 text-[12px] text-white bg-red-600 hover:bg-red-700 rounded-lg transition-colors"
                style={{ fontWeight: 600 }}
              >
                Delete All
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ── Block content renderer ──
function renderBlockContent(block: CanvasBlock, canvasData: CanvasModeProps["canvasData"], signingRequest?: SigningRequest | null): React.ReactNode {
  const isEmpty = !canvasData.companyName && canvasData.lineItemColumns.length === 0;

  switch (block.type) {
    case "company-header":
      if (isEmpty) return <p className="text-[10px] text-gray-400 italic">Company name, GSTIN, address</p>;
      return (
        <div>
          <p className="text-[13px] text-gray-900" style={{ fontWeight: 700 }}>{canvasData.companyName}</p>
          <p className="text-[9px] text-gray-500 mt-0.5">{canvasData.companyGSTIN}</p>
        </div>
      );
    case "document-details":
      if (isEmpty) return <p className="text-[10px] text-gray-400 italic">Document number, date, references</p>;
      return (
        <div className="grid grid-cols-2 gap-2">
          <div>
            <p className="text-[8px] text-gray-400" style={{ fontWeight: 500 }}>{canvasData.documentNumberLabel}</p>
            <p className="text-[10px] text-indigo-600" style={{ fontWeight: 500 }}>{canvasData.documentNumberValue}</p>
          </div>
        </div>
      );
    case "party-details":
      if (isEmpty || canvasData.partyFields.length === 0) return <p className="text-[10px] text-gray-400 italic">Party name, GSTIN, address details</p>;
      return (
        <div>
          <p className="text-[8px] text-gray-400 uppercase" style={{ fontWeight: 600 }}>{canvasData.partyLabel}</p>
          <div className="grid grid-cols-2 gap-1 mt-1">
            {canvasData.partyFields.slice(0, 4).map((f) => (
              <div key={f.label}>
                <p className="text-[8px] text-gray-400">{f.label}</p>
                <p className="text-[9px] text-gray-700 truncate" style={{ fontWeight: 500 }}>{f.value}</p>
              </div>
            ))}
          </div>
        </div>
      );
    case "line-items":
      if (isEmpty || canvasData.lineItemColumns.length === 0) {
        return (
          <div>
            <div className="flex gap-2 text-[8px] text-gray-300 pb-1 border-b border-gray-200" style={{ fontWeight: 600 }}>
              <span className="flex-1">#</span><span className="flex-1">Description</span><span className="flex-1">Qty</span><span className="flex-1">Rate</span><span className="flex-1">Total</span>
            </div>
            <p className="text-[9px] text-gray-300 italic mt-2">Add line items here...</p>
          </div>
        );
      }
      return (
        <div>
          <div className="flex gap-2 text-[8px] text-gray-400 pb-1 border-b border-gray-200" style={{ fontWeight: 600 }}>
            {canvasData.lineItemColumns.slice(0, 5).map((col) => (
              <span key={col} className="flex-1 truncate">{col}</span>
            ))}
          </div>
          {canvasData.lineItems.slice(0, 3).map((item, i) => (
            <div key={i} className="flex gap-2 text-[8px] text-gray-600 py-0.5 border-b border-gray-100">
              <span className="flex-1 truncate">{item.desc}</span>
              <span className="flex-1 truncate">{item.hsn}</span>
              <span className="flex-1 truncate text-right">{item.qty}</span>
              <span className="flex-1 truncate text-right">{item.total}</span>
            </div>
          ))}
        </div>
      );
    case "tax-summary":
      if (isEmpty || canvasData.summaryRows.length === 0) return <p className="text-[10px] text-gray-400 italic">Tax breakdown & totals</p>;
      return (
        <div>
          {canvasData.summaryRows.slice(0, 4).map((r) => (
            <div key={r.label} className="flex justify-between text-[9px] py-0.5">
              <span className="text-gray-500">{r.label}</span>
              <span className="text-gray-700" style={{ fontWeight: 500 }}>{r.value}</span>
            </div>
          ))}
          <div className="flex justify-between text-[10px] pt-1 mt-1 border-t border-gray-300" style={{ fontWeight: 600 }}>
            <span className="text-gray-900">{canvasData.grandTotalLabel}</span>
            <span className="text-gray-900">{canvasData.grandTotalValue}</span>
          </div>
        </div>
      );
    case "signature": {
      if (isEmpty) return <p className="text-[10px] text-gray-400 italic">Authorized signatory, stamps</p>;
      const sigProgress = signingRequest ? getSigningProgress(signingRequest) : null;
      return (
        <div>
          {signingRequest && sigProgress && (
            <div className={`flex items-center gap-1.5 mb-2 px-2 py-1 rounded ${signingStatusColors[signingRequest.status].bg}`}>
              <PenLine className={`w-2.5 h-2.5 ${signingStatusColors[signingRequest.status].text}`} />
              <span className={`text-[8px] ${signingStatusColors[signingRequest.status].text}`} style={{ fontWeight: 600 }}>
                {signingStatusLabels[signingRequest.status]}
              </span>
              <span className="text-[8px] text-gray-500">&middot; {sigProgress.label}</span>
              {sigProgress.percent > 0 && (
                <div className="flex-1 max-w-[60px] h-1 bg-gray-200 rounded-full overflow-hidden ml-auto">
                  <div className={`h-full rounded-full ${signingRequest.status === "completed" ? "bg-emerald-500" : "bg-indigo-500"}`} style={{ width: `${sigProgress.percent}%` }} />
                </div>
              )}
            </div>
          )}
          <div className="flex justify-between">
            <div>
              <p className="text-[8px] text-gray-400" style={{ fontWeight: 500 }}>{canvasData.buyerLabel}</p>
              <p className="text-[9px] text-gray-700" style={{ fontWeight: 500 }}>{canvasData.buyerName}</p>
              {sigProgress?.signers.find((s) => s.status === "signed") ? (
                <div className="w-16 h-6 mt-1 border border-emerald-300 bg-emerald-50 rounded flex items-center justify-center">
                  <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                </div>
              ) : (
                <div className="w-16 h-6 mt-1 border-b border-gray-300" />
              )}
            </div>
            <div className="text-right">
              <p className="text-[8px] text-gray-400" style={{ fontWeight: 500 }}>{canvasData.recipientLabel}</p>
              <p className="text-[9px] text-gray-700" style={{ fontWeight: 500 }}>{canvasData.recipientName}</p>
              {signingRequest?.status === "completed" ? (
                <div className="w-16 h-6 mt-1 border border-emerald-300 bg-emerald-50 rounded flex items-center justify-center ml-auto">
                  <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                </div>
              ) : signingRequest ? (
                <p className="text-[8px] text-amber-500 mt-1" style={{ fontWeight: 500 }}>Awaiting</p>
              ) : null}
            </div>
          </div>
        </div>
      );
    }
    case "heading1": {
      const def = GENERAL_BLOCK_TYPES.find((t) => t.type === "heading1");
      const isCustom = def && block.content !== def.content;
      return <p className="text-[16px] text-gray-800" style={{ fontWeight: 700 }}>{isCustom ? block.content : "Main Heading"}</p>;
    }
    case "heading2": {
      const def = GENERAL_BLOCK_TYPES.find((t) => t.type === "heading2");
      const isCustom = def && block.content !== def.content;
      return <p className="text-[13px] text-gray-700" style={{ fontWeight: 600 }}>{isCustom ? block.content : "Subheading"}</p>;
    }
    case "heading": {
      const def = GENERAL_BLOCK_TYPES.find((t) => t.type === "heading");
      const isCustom = def && block.content !== def.content;
      return <p className="text-[12px] text-gray-700" style={{ fontWeight: 600 }}>{isCustom ? block.content : "Section heading text"}</p>;
    }
    case "paragraph": {
      const def = GENERAL_BLOCK_TYPES.find((t) => t.type === "paragraph");
      const isCustom = def && block.content !== def.content;
      return <p className="text-[10px] text-gray-500 leading-relaxed whitespace-pre-wrap">{isCustom ? block.content : "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."}</p>;
    }
    case "list": {
      const def = GENERAL_BLOCK_TYPES.find((t) => t.type === "list");
      const isCustom = def && block.content !== def.content;
      if (isCustom) return <p className="text-[10px] text-gray-500 whitespace-pre-wrap">{block.content}</p>;
      return (
        <div className="space-y-0.5">
          <p className="text-[10px] text-gray-500">&#x2022; First item in the list</p>
          <p className="text-[10px] text-gray-500">&#x2022; Second item in the list</p>
          <p className="text-[10px] text-gray-500">&#x2022; Third item in the list</p>
        </div>
      );
    }
    case "ordered-list": {
      const def = GENERAL_BLOCK_TYPES.find((t) => t.type === "ordered-list");
      const isCustom = def && block.content !== def.content;
      if (isCustom) return <p className="text-[10px] text-gray-500 whitespace-pre-wrap">{block.content}</p>;
      return (
        <div className="space-y-0.5">
          <p className="text-[10px] text-gray-500">1. First numbered item</p>
          <p className="text-[10px] text-gray-500">2. Second numbered item</p>
          <p className="text-[10px] text-gray-500">3. Third numbered item</p>
        </div>
      );
    }
    case "quote": {
      const def = GENERAL_BLOCK_TYPES.find((t) => t.type === "quote");
      const isCustom = def && block.content !== def.content;
      return (
        <div className="border-l-2 border-indigo-300 pl-3">
          <p className="text-[10px] text-gray-500 italic whitespace-pre-wrap">{isCustom ? block.content : "\"The best way to predict the future is to create it.\"\n-- Peter Drucker"}</p>
        </div>
      );
    }
    case "image":
      return (
        <div className="flex items-center justify-center h-full">
          <div className="w-full h-16 rounded-lg bg-gray-100 border border-dashed border-gray-300 flex items-center justify-center">
            <p className="text-[10px] text-gray-400 italic">Image placeholder</p>
          </div>
        </div>
      );
    case "code": {
      const def = GENERAL_BLOCK_TYPES.find((t) => t.type === "code");
      const isCustom = def && block.content !== def.content;
      return (
        <div className="bg-gray-900 rounded-md px-3 py-2">
          {isCustom ? (
            <p className="text-[9px] text-green-400 whitespace-pre-wrap" style={{ fontFamily: "monospace" }}>{block.content}</p>
          ) : (
            <div>
              <p className="text-[9px] text-green-400" style={{ fontFamily: "monospace" }}>const greeting = &quot;Hello, World!&quot;;</p>
              <p className="text-[9px] text-gray-400" style={{ fontFamily: "monospace" }}>console.log(greeting);</p>
            </div>
          )}
        </div>
      );
    }
    case "alert": {
      const def = GENERAL_BLOCK_TYPES.find((t) => t.type === "alert");
      const isCustom = def && block.content !== def.content;
      return (
        <div className="bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
          <p className="text-[10px] text-amber-700" style={{ fontWeight: 600 }}>Notice</p>
          <p className="text-[9px] text-amber-600 whitespace-pre-wrap">{isCustom ? block.content : "This is an alert or banner message for important information."}</p>
        </div>
      );
    }
    case "notes": {
      const def = GENERAL_BLOCK_TYPES.find((t) => t.type === "notes");
      const isCustom = def && block.content !== def.content;
      return <p className="text-[10px] text-gray-500 italic whitespace-pre-wrap">{isCustom ? block.content : "Special notes or callouts"}</p>;
    }
    case "chart":
      return (
        <div className="flex items-end gap-1.5 h-12 px-2">
          <div className="flex-1 bg-indigo-200 rounded-t" style={{ height: "60%" }} />
          <div className="flex-1 bg-indigo-300 rounded-t" style={{ height: "85%" }} />
          <div className="flex-1 bg-indigo-400 rounded-t" style={{ height: "45%" }} />
          <div className="flex-1 bg-indigo-500 rounded-t" style={{ height: "95%" }} />
          <div className="flex-1 bg-indigo-300 rounded-t" style={{ height: "70%" }} />
          <div className="flex-1 bg-indigo-200 rounded-t" style={{ height: "50%" }} />
        </div>
      );
    case "columns":
      return (
        <div className="flex gap-2">
          <div className="flex-1 bg-gray-50 border border-dashed border-gray-200 rounded p-1.5">
            <p className="text-[8px] text-gray-400 text-center">Column 1</p>
          </div>
          <div className="flex-1 bg-gray-50 border border-dashed border-gray-200 rounded p-1.5">
            <p className="text-[8px] text-gray-400 text-center">Column 2</p>
          </div>
        </div>
      );
    case "sticky-note": {
      const def = GENERAL_BLOCK_TYPES.find((t) => t.type === "sticky-note");
      const isCustom = def && block.content !== def.content;
      return <p className="text-[10px] text-amber-700 italic whitespace-pre-wrap">{isCustom ? block.content : "Quick note or reminder..."}</p>;
    }
    case "divider":
      return <div className="border-t border-gray-300 my-2" />;
    default:
      return <p className="text-[10px] text-gray-400 italic">{block.content}</p>;
  }
}

function getBlockPreviewContent(type: string, _canvasData: CanvasModeProps["canvasData"]): string {
  const def = BLOCK_TYPES.find((t) => t.type === type);
  return def?.content || "Content block";
}