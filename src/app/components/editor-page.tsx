import React, { useState, useRef, useCallback, useEffect } from "react";
import { useParams, useNavigate, useSearchParams } from "react-router";
import {
  ArrowLeft,
  Undo2,
  Redo2,
  Type,
  List,
  ListOrdered,
  Minus,
  Table,
  MessageSquare,
  Sparkles,
  AlertTriangle,
  Check,
  ChevronRight,
  ChevronDown,
  ChevronLeft,
  FileText,
  Hash,
  MapPin,
  Building2,
  Calendar,
  Plus,
  Eye,
  BadgeCheck,
  X,
  Bold,
  Italic,
  Underline,
  AlignLeft,
  AlignCenter,
  AlignRight,
  GripVertical,
  Send,
  Trash2,
  Search,
  ZoomIn,
  ZoomOut,
  Link,
  Pencil,
  PanelRightClose,
  PanelRightOpen,
  PanelLeftClose,
  PanelLeftOpen,
  Maximize2,
  Minimize2,
  CreditCard,
  Shield,
  Scale,
  Stamp,
  Users,
  Landmark,
  Globe,
  Phone,
  CircleDot,
  ArrowDown,
  ArrowUp,
  Package,
  Percent,
  ChevronUp,
  Layers,
  Crosshair,
  Printer,
  ScanLine,
  MoreHorizontal,
  Copy,
  Archive,
  FilePlus2,
  ArrowRightLeft,
  ExternalLink,
  Download,
  Lock,
  Unlock,
  Star,
  StarOff,
  FileSpreadsheet,
  BarChart3,
  Snowflake,
  LayoutDashboard,
  PenLine,
  Wand2,
} from "lucide-react";
import { DndProvider, useDrag, useDrop } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import { Drawer } from "vaul";
import { Button } from "./ui/button";
import { useAppState } from "../data/app-context";
import { templates } from "../data/mock-data";
import { IssueModal } from "./issue-modal";
import { PresenceAvatars, CollaborativeCursors, CollaborativeHighlight } from "./collaborative-presence";
import { toast } from "sonner";
import {
  templateStructures,
  getSectionProperties,
  templateCanvasData,
  templateValidations,
  type StructureNode,
} from "../data/template-structures";
import {
  TAX_INVOICE_BLOCKS,
  getDefaultEnabledBlocks,
  isCanonicalBlockId,
} from "../data/block-registry";
import { TaxInvoice } from "./templates/TaxInvoice";
import { SelectionOverlay } from "./editor/SelectionOverlay";
import { SpreadsheetBlock, type SpreadsheetHandle } from "./spreadsheet-block";
import { SpreadsheetChart } from "./spreadsheet-chart";
import { CanvasMode, type CanvasBlock, getCanvasBlocksForDoc } from "./canvas-mode";
import { PrintLayoutBuilder } from "./print-layout-builder";
import {
  getActiveSigningRequestForDoc,
  getSigningProgress,
  signingStatusLabels,
  signingStatusColors,
  signerStatusLabels,
} from "../data/signing-data";

// ── Block palette for insert menu ──
const blockTypes = [
  { label: "Heading 1", icon: Type, shortcut: "H1" },
  { label: "Heading 2", icon: Type, shortcut: "H2" },
  { label: "Paragraph", icon: Type, shortcut: "P" },
  { label: "Bulleted List", icon: List, shortcut: "UL" },
  { label: "Numbered List", icon: ListOrdered, shortcut: "OL" },
  { label: "Divider", icon: Minus, shortcut: "HR" },
  { label: "Table", icon: Table, shortcut: "TB" },
  { label: "Spreadsheet", icon: FileSpreadsheet, shortcut: "SS" },
  { label: "Callout/Note", icon: MessageSquare, shortcut: "CN" },
  { label: "Signature Placeholder", icon: FileText, shortcut: "SIG" },
  { label: "Date Field", icon: Calendar, shortcut: "DT" },
  { label: "Reference Number", icon: Hash, shortcut: "REF" },
  { label: "Address Block", icon: MapPin, shortcut: "ADDR" },
  { label: "Company Header", icon: Building2, shortcut: "CH" },
];

// ── Block placement types — determines HOW a block renders on canvas ──
type BlockPlacement = "table-column" | "summary-row" | "detail-row" | "signature-area" | "term-item" | "field" | "qr-placeholder";

interface BlockPlacementMeta {
  placement: BlockPlacement;
  sampleValues?: string[];
  sampleLabel?: string;
  sampleValue?: string;
}

const blockPlacementMap: Record<string, BlockPlacementMeta> = {
  "blk-discount-col": { placement: "table-column", sampleValues: ["₹0", "₹150", "₹0"] },
  "blk-cess": { placement: "table-column", sampleValues: ["—", "₹250", "—"] },
  "blk-uom": { placement: "table-column", sampleValues: ["Nos", "Hrs", "Kgs"] },
  "blk-batch": { placement: "table-column", sampleValues: ["B-2024-001", "B-2024-002", "B-2024-003"] },
  "blk-rcm": { placement: "summary-row", sampleLabel: "Reverse Charge (RCM)", sampleValue: "Not Applicable" },
  "blk-tcs": { placement: "summary-row", sampleLabel: "TCS @0.1%", sampleValue: "₹125" },
  "blk-rounding": { placement: "summary-row", sampleLabel: "Round Off", sampleValue: "+₹0.50" },
  "blk-words": { placement: "summary-row", sampleLabel: "Amount in Words", sampleValue: "Two Lakh Fifty-Two Thousand Only" },
  "blk-upi": { placement: "qr-placeholder", sampleLabel: "UPI ID", sampleValue: "company@upi" },
  "blk-swift": { placement: "detail-row", sampleLabel: "SWIFT Code", sampleValue: "SBININBB104" },
  "blk-payment-terms": { placement: "detail-row", sampleLabel: "Payment Terms", sampleValue: "Net 30 Days from Invoice Date" },
  "blk-dsc": { placement: "signature-area", sampleLabel: "Digital Signature (DSC)", sampleValue: "Class 2 DSC Placeholder" },
  "blk-stamp": { placement: "signature-area", sampleLabel: "Company Stamp", sampleValue: "Stamp Area" },
  "blk-witness": { placement: "signature-area", sampleLabel: "Witness", sampleValue: "Witness Signature" },
  "blk-date-signed": { placement: "signature-area", sampleLabel: "Date of Signing", sampleValue: "03/03/2026" },
  "blk-jurisdiction": { placement: "term-item", sampleLabel: "Jurisdiction", sampleValue: "All disputes shall be subject to the exclusive jurisdiction of courts in Hyderabad, Telangana." },
  "blk-force-majeure": { placement: "term-item", sampleLabel: "Force Majeure", sampleValue: "Neither party shall be liable for delays caused by events beyond reasonable control including natural disasters, pandemics, or government actions." },
  "blk-orig-sha": { placement: "field", sampleLabel: "Original Doc Hash", sampleValue: "e3b0c44298fc1c149..." },
  "blk-orig-copy": { placement: "field", sampleLabel: "Attach Original Copy", sampleValue: "INV-2024-001.pdf" },
  "blk-tracking": { placement: "field", sampleLabel: "Tracking Number", sampleValue: "DTDC-9876543210" },
  "blk-incoterms": { placement: "field", sampleLabel: "Incoterms", sampleValue: "FOB — Hyderabad" },
  "blk-notification": { placement: "field", sampleLabel: "Notification Ref.", sampleValue: "CBIC Notification 13/2017-CT(R)" },
  "blk-itc-note": { placement: "field", sampleLabel: "ITC Eligibility", sampleValue: "ITC claimable in the month of payment under RCM" },
};

// ── Recommended blocks per section ──
interface BlockRecommendation {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  description: string;
  category: "compliance" | "detail" | "layout" | "identity";
}

const recommendedBlocksMap: Record<string, BlockRecommendation[]> = {
  "company-header": [
    { id: "blk-pan", label: "PAN Number", icon: CreditCard, description: "Required for TDS compliance (Section 206AA)", category: "compliance" },
    { id: "blk-website", label: "Website URL", icon: Globe, description: "Add company website for brand identification", category: "identity" },
    { id: "blk-phone", label: "Landline / Alternate No.", icon: Phone, description: "Secondary contact for correspondence", category: "detail" },
    { id: "blk-logo-upload", label: "Company Logo", icon: CircleDot, description: "Upload brand logo for letterhead", category: "identity" },
  ],
  "party-details": [
    { id: "blk-place-supply", label: "Place of Supply", icon: MapPin, description: "Mandatory under IGST Act §10 for inter-state supply", category: "compliance" },
    { id: "blk-state-code", label: "State Code", icon: Hash, description: "Two-digit GST state code for return matching", category: "compliance" },
    { id: "blk-dl-addr", label: "Delivery Address", icon: MapPin, description: "Separate delivery address per Rule 46(b)", category: "detail" },
    { id: "blk-alt-contact", label: "Alternate Contact", icon: Users, description: "CC / secondary point of contact for buyer", category: "detail" },
    { id: "blk-msme", label: "MSME Registration", icon: Shield, description: "MSME Udyam number for compliance tracking", category: "compliance" },
  ],
  "line-items": [
    { id: "blk-discount-col", label: "Discount Column", icon: Percent, description: "Per-line discount field (Rule 46(e))", category: "layout" },
    { id: "blk-cess", label: "Cess Column", icon: Scale, description: "Additional cess for specific goods (alcohol, tobacco, etc.)", category: "compliance" },
    { id: "blk-uom", label: "Unit of Measure", icon: Package, description: "HSN-mapped UoM (Nos, Hrs, Kgs etc.)", category: "detail" },
    { id: "blk-batch", label: "Batch / Serial No.", icon: Hash, description: "Track items by batch for warranty or recall", category: "detail" },
  ],
  "tax-summary": [
    { id: "blk-rcm", label: "Reverse Charge Flag", icon: Shield, description: "Mark if tax payable under reverse charge mechanism", category: "compliance" },
    { id: "blk-tcs", label: "TCS Collected", icon: Landmark, description: "Tax Collected at Source (§206C) if applicable", category: "compliance" },
    { id: "blk-rounding", label: "Rounding Adjustment", icon: CircleDot, description: "Round-off to nearest rupee with tracking", category: "layout" },
    { id: "blk-words", label: "Amount in Words", icon: Type, description: "Mandatory total in words per Rule 46(m)", category: "compliance" },
  ],
  "bank-details": [
    { id: "blk-upi", label: "UPI / QR Code", icon: CreditCard, description: "Instant payment via UPI ID or QR", category: "detail" },
    { id: "blk-swift", label: "SWIFT Code", icon: Globe, description: "For international wire transfers", category: "detail" },
    { id: "blk-payment-terms", label: "Payment Terms", icon: Calendar, description: "Net 30 / Net 60 or milestone-based terms", category: "layout" },
  ],
  "signature-block": [
    { id: "blk-dsc", label: "Digital Signature (DSC)", icon: Shield, description: "Class 2/3 DSC placeholder for e-filing", category: "compliance" },
    { id: "blk-stamp", label: "Company Stamp", icon: Stamp, description: "Company seal / rubber stamp area", category: "identity" },
    { id: "blk-witness", label: "Witness Signature", icon: Users, description: "Third-party witness line for high-value docs", category: "detail" },
    { id: "blk-date-signed", label: "Date of Signing", icon: Calendar, description: "Auto-populated date when Doclate is signed", category: "detail" },
  ],
  "original-invoice": [
    { id: "blk-orig-sha", label: "Original Doc Hash", icon: Shield, description: "SHA-256 of original invoice for integrity", category: "compliance" },
    { id: "blk-orig-copy", label: "Attach Original Copy", icon: FileText, description: "Attach PDF copy of original invoice", category: "detail" },
  ],
  "delivery-details": [
    { id: "blk-tracking", label: "Tracking Number", icon: Package, description: "Carrier tracking number for shipment", category: "detail" },
    { id: "blk-incoterms", label: "Incoterms", icon: Globe, description: "Delivery terms (FOB, CIF, etc.)", category: "compliance" },
  ],
  "terms": [
    { id: "blk-jurisdiction", label: "Jurisdiction Clause", icon: Scale, description: "Courts of jurisdiction for disputes", category: "compliance" },
    { id: "blk-force-majeure", label: "Force Majeure", icon: Shield, description: "Protection against unforeseen events", category: "compliance" },
  ],
  "rcm-details": [
    { id: "blk-notification", label: "Notification Reference", icon: FileText, description: "CBIC notification number for RCM applicability", category: "compliance" },
    { id: "blk-itc-note", label: "ITC Eligibility Note", icon: Landmark, description: "Note on ITC claim timing under RCM", category: "compliance" },
  ],
};

// ── Full block library ──
const fullBlockLibrary: (BlockRecommendation & { forSection: string })[] = Object.entries(recommendedBlocksMap).flatMap(
  ([sectionId, blocks]) => blocks.map((b) => ({ ...b, forSection: sectionId }))
);

// ── Tax Invoice global feature groups (matches reference UI) ──
const TAX_INVOICE_FEATURE_GROUPS: Array<{
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  features: Array<{ id: string; label: string; icon: React.ComponentType<{ className?: string }>; description: string; isAddon?: boolean; addonKey?: string }>;
}> = [
  {
    label: "Essentials",
    icon: Sparkles,
    features: [
      { id: "blk-manual-inv-no", label: "Enter Invoice No Manually", icon: Hash, description: "Override auto-generated invoice number" },
      { id: "feat-payment-details", label: "Payment Details", icon: CreditCard, description: "Bank account and UPI details", isAddon: true, addonKey: "closing.payment-details" },
    ],
  },
  {
    label: "Pricing & Adjustments",
    icon: Percent,
    features: [
      { id: "blk-discount-col", label: "Discount", icon: Percent, description: "Per-line item discount (Rule 46(e))" },
      { id: "blk-rounding", label: "Round-off Total Amount", icon: CircleDot, description: "Round off to nearest rupee" },
    ],
  },
  {
    label: "References",
    icon: Link,
    features: [
      { id: "blk-po-ref", label: "Purchase Order details", icon: FileText, description: "Buyer PO number and date" },
      { id: "blk-wo-ref", label: "Work order reference", icon: Hash, description: "Work order or contract reference" },
      { id: "blk-salesperson", label: "Sales Person", icon: Users, description: "Name of the sales representative" },
      { id: "blk-ecom", label: "Sold via E-commerce", icon: Globe, description: "E-commerce operator GSTIN (§52)" },
    ],
  },
  {
    label: "Logistics & Compliance",
    icon: Shield,
    features: [
      { id: "blk-tracking", label: "Dispatch Details", icon: Package, description: "Transporter ID and dispatch date" },
      { id: "blk-rcm", label: "Reverse charge applicable?", icon: Scale, description: "Applicable under §9(3)/§9(4)" },
    ],
  },
  {
    label: "Notes & Attachments",
    icon: MessageSquare,
    features: [
      { id: "blk-additional-notes", label: "Additional Notes", icon: MessageSquare, description: "Free-form notes or terms and conditions" },
    ],
  },
];

interface Comment {
  id: string;
  author: string;
  avatar: string;
  text: string;
  time: string;
  section?: string;
}

// ── DnD item type ──
const SECTION_DND_TYPE = "STRUCTURE_SECTION";

// ── Resolve template type from doc or URL ──
function resolveTemplateType(doc: { templateName?: string; editorMode?: string; title: string } | undefined, searchParams: URLSearchParams): string {
  if (doc?.templateName) return doc.templateName;
  const tplId = searchParams.get("template");
  // Blank doc: no template param, or explicitly blank, or doc has canvas editorMode with no templateName
  if (!tplId || tplId === "blank") {
    if (!doc?.templateName && (doc?.editorMode === "canvas" || searchParams.get("mode") === "canvas")) {
      return "Blank";
    }
  }
  if (tplId && tplId !== "blank") {
    const tpl = templates.find((t) => t.id === tplId);
    if (tpl) return tpl.name;
  }
  const title = doc?.title || "";
  if (title.includes("Self") && title.includes("Invoice")) return "Self Invoice (RCM)";
  if (title.includes("Invoice")) return "Tax Invoice";
  if (title.includes("Purchase") || title.includes("PO")) return "Purchase Order";
  if (title.includes("Credit")) return "Credit Note";
  if (title.includes("Debit")) return "Debit Note";
  if (title.includes("Bill of Supply")) return "Bill of Supply";
  if (doc && !doc.templateName) return "Blank";
  return "Blank"; // safety fallback — all known paths resolve above
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type CanvasModeProps_t = any;

// ─────────────────────────────────────────
// EDITOR PAGE
// ─────────────────────────────────────────
export function EditorPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { documents, updateDocumentTitle, createDocumentFromTemplate, updateDocumentEditorMode, sidebarCollapsed, setSidebarCollapsed, editorFullScreen, setEditorFullScreen, duplicateDocument, deleteDocument, archiveDocument, exportDocument, lockDocument, unlockDocument, starDocument, unstarDocument } = useAppState();

  const doc = documents.find((d) => d.id === id);
  const docType = resolveTemplateType(doc, searchParams);

  // If opening /editor/new?template=t2, auto-create the document
  const [createdDocId, setCreatedDocId] = useState<string | null>(null);

  useEffect(() => {
    if (!doc && id === "new" && !createdDocId) {
      const tplId = searchParams.get("template");
      const isBlank = !tplId;
      const tpl = tplId ? templates.find((t) => t.id === tplId) : null;
      const docTitle = isBlank ? "Untitled Doclate" : `${tpl?.name || "Tax Invoice"} - New Client`;
      const newId = createDocumentFromTemplate(isBlank ? "blank" : (tplId || "t1"), docTitle);
      setCreatedDocId(newId);
      // Persist canvas mode for blank docs (always default blank to canvas)
      if (isBlank || searchParams.get("mode") === "canvas") {
        updateDocumentEditorMode(newId, "canvas");
        setEditorMode("canvas");
      }
    }
  }, [doc, id, createdDocId, searchParams, createDocumentFromTemplate, updateDocumentEditorMode]);

  // Reset fullscreen when leaving editor
  useEffect(() => {
    return () => { setEditorFullScreen(false); };
  }, [setEditorFullScreen]);

  const effectiveDoc = doc || (createdDocId ? documents.find((d) => d.id === createdDocId) : undefined);

  const title = effectiveDoc?.title || "New Doclate";

  // ── Signing module bridge — detect active signing request for this doc ──
  const signingRequest = effectiveDoc?.docId ? getActiveSigningRequestForDoc(effectiveDoc.docId) : null;
  const signingProgress = signingRequest ? getSigningProgress(signingRequest) : null;

  // Template-aware data
  const initialStructure = templateStructures[docType] || [];
  const sectionProperties = getSectionProperties(docType);
  const canvasData = templateCanvasData[docType] || templateCanvasData["Blank"];
  const validations = templateValidations[docType] || [];

  // Mutable structure (for DnD reorder + add/remove)
  const [structure, setStructure] = useState<StructureNode[]>(() => [...initialStructure]);
  const [addedBlockIds, setAddedBlockIds] = useState<Set<string>>(new Set());

  // enabledBlocks: controls which addon sections are visible on the canvas.
  // Initialized from the block registry defaults; toggled by the inspector.
  const [enabledBlocks, setEnabledBlocks] = useState<Record<string, boolean>>(
    () => getDefaultEnabledBlocks(TAX_INVOICE_BLOCKS)
  );

  // panels
  // selectedBlockId holds the canonical block ID of the currently selected region.
  // For Tax Invoice: "billing.company-header", "items.product-grid", etc.
  // For other templates: legacy section IDs like "company-header" are still used.
  const [selectedBlockId, setSelectedBlockId] = useState(initialStructure[0]?.id || "billing.company-header");
  const docStorageKey = effectiveDoc ? `doclate-expanded-${effectiveDoc.id}` : null;
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>(() => {
    if (docStorageKey) {
      try {
        const stored = localStorage.getItem(docStorageKey);
        if (stored) return JSON.parse(stored);
      } catch (_e) { /* ignore */ }
    }
    const initial: Record<string, boolean> = {};
    initialStructure.forEach((node) => { initial[node.id] = true; });
    return initial;
  });
  const [rightPanelOpen, setRightPanelOpen] = useState(true);
  const [leftPanelOpen, setLeftPanelOpen] = useState(true);
  const [rightTab, setRightTab] = useState<"blocks" | "validation">("blocks");
  const [structureFilter, setStructureFilter] = useState("");
  const [blockLibSearch, setBlockLibSearch] = useState("");

  // toolbar state
  const [boldActive, setBoldActive] = useState(false);
  const [italicActive, setItalicActive] = useState(false);
  const [underlineActive, setUnderlineActive] = useState(false);
  const [alignActive, setAlignActive] = useState<"left" | "center" | "right">("left");
  const [zoomLevel, setZoomLevel] = useState(100);
  const [autoFitZoom, setAutoFitZoom] = useState(false);

  // Editor actions menu
  const [showActionsMenu, setShowActionsMenu] = useState(false);
  const [showTemplateSwitcher, setShowTemplateSwitcher] = useState(false);
  const actionsMenuRef = useRef<HTMLDivElement>(null);
  const templateSwitcherRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!showActionsMenu && !showTemplateSwitcher) return;
    const handler = (e: MouseEvent) => {
      if (showActionsMenu && actionsMenuRef.current && !actionsMenuRef.current.contains(e.target as Node)) setShowActionsMenu(false);
      if (showTemplateSwitcher && templateSwitcherRef.current && !templateSwitcherRef.current.contains(e.target as Node)) setShowTemplateSwitcher(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [showActionsMenu, showTemplateSwitcher]);

  // Page layout state (persisted per document)
  type PageSize = "A4" | "Letter" | "Legal" | "Infinite" | "Auto-fit";
  type PageOrientation = "Portrait" | "Landscape";
  const layoutStorageKey = effectiveDoc ? `doclate-layout-${effectiveDoc.id}` : null;
  const [pageSize, setPageSize] = useState<PageSize>(() => {
    if (layoutStorageKey) {
      try { const s = localStorage.getItem(layoutStorageKey); if (s) { const p = JSON.parse(s); return p.size || "A4"; } } catch (_e) { /* ignore */ }
    }
    return "A4";
  });
  const [pageOrientation, setPageOrientation] = useState<PageOrientation>(() => {
    if (layoutStorageKey) {
      try { const s = localStorage.getItem(layoutStorageKey); if (s) { const p = JSON.parse(s); return p.orientation || "Portrait"; } } catch (_e) { /* ignore */ }
    }
    return "Portrait";
  });
  const [showPageLayoutMenu, setShowPageLayoutMenu] = useState(false);

  // Persist page layout choice
  useEffect(() => {
    if (layoutStorageKey) {
      try { localStorage.setItem(layoutStorageKey, JSON.stringify({ size: pageSize, orientation: pageOrientation })); } catch (_e) { /* ignore */ }
    }
  }, [pageSize, pageOrientation, layoutStorageKey]);

  // Auto-fit uses A4 dimensions as its print target — content is arranged to fit A4 pages
  const pageDimensions: Record<PageSize, { w: number; h: number | null }> = {
    A4: { w: 816, h: 1056 },
    Letter: { w: 816, h: 1056 },
    Legal: { w: 816, h: 1344 },
    Infinite: { w: 816, h: null },
    "Auto-fit": { w: 816, h: 1056 }, // A4 print target
  };

  // Suggested layout based on doc type — enhanced per template
  const suggestedLayout: { size: PageSize; orientation: PageOrientation; reason: string } = (() => {
    if (docType.includes("Purchase Order")) return { size: "A4", orientation: "Landscape", reason: "Landscape fits wide item tables with many columns" };
    if (docType.includes("Bill of Supply")) return { size: "A4", orientation: "Portrait", reason: "Compact layout — no tax breakup columns" };
    if (docType.includes("Credit") || docType.includes("Debit")) return { size: "A4", orientation: "Portrait", reason: "Standard A4 for credit/debit notes with original ref" };
    if (docType.includes("Self Invoice")) return { size: "A4", orientation: "Portrait", reason: "A4 Portrait for RCM self-invoice with compliance fields" };
    return { size: "A4", orientation: "Portrait", reason: "Standard A4 Portrait for GST Tax Invoice" };
  })();
  const isSuggestedActive = pageSize === suggestedLayout.size && pageOrientation === suggestedLayout.orientation;

  const getCanvasDimensions = () => {
    if (pageSize === "Auto-fit") {
      // Auto-fit: uses A4 printable dimensions for layout, but scales to viewport
      const dims = pageDimensions["Auto-fit"];
      return { maxWidth: dims.w, minHeight: dims.h ?? 1056 };
    }
    const dims = pageDimensions[pageSize];
    if (pageSize === "Infinite") return { maxWidth: dims.w, minHeight: 600 };
    const isLandscape = pageOrientation === "Landscape";
    return {
      maxWidth: isLandscape ? (dims.h ?? dims.w) : dims.w,
      minHeight: isLandscape ? dims.w : (dims.h ?? 600),
    };
  };

  const canvasDims = getCanvasDimensions();
  const pageLayoutLabel = pageSize === "Infinite" ? "Infinite" : pageSize === "Auto-fit" ? "Auto-fit · A4" : `${pageSize} · ${pageOrientation}`;
  const isLandscapeLayout = pageOrientation === "Landscape" && pageSize !== "Infinite" && pageSize !== "Auto-fit";
  const isInfiniteLayout = pageSize === "Infinite"; // Auto-fit is NOT infinite — it uses A4 page breaks
  const isAutoFitLayout = pageSize === "Auto-fit";

  // Dynamic grid columns based on orientation: landscape gets more horizontal space
  const gridColsClass = isLandscapeLayout
    ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
    : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";
  const gridCols2Class = isLandscapeLayout
    ? "grid-cols-1 sm:grid-cols-3"
    : "grid-cols-1 sm:grid-cols-2";
  // Summary width adapts to landscape
  const summaryWidthClass = isLandscapeLayout ? "w-96" : "w-72";
  // Table min-width adapts
  const tableMinWidth = isLandscapeLayout ? "min-w-[700px]" : "min-w-[500px]";

  // Floating toolbar
  const [floatingToolbar, setFloatingToolbar] = useState<{ x: number; y: number; fieldId: string } | null>(null);
  const floatingToolbarRef = useRef<HTMLDivElement>(null);

  const handleFieldClick = useCallback((e: React.MouseEvent, fieldId: string) => {
    e.stopPropagation();
    setSpreadsheetFocused(false);
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const paperEl = paperRef.current;
    if (!paperEl) return;
    const paperRect = paperEl.getBoundingClientRect();
    setFloatingToolbar({
      x: rect.left - paperRect.left + rect.width / 2,
      y: rect.top - paperRect.top - 8,
      fieldId,
    });
  }, []);

  // Dismiss floating toolbar on outside click
  useEffect(() => {
    if (!floatingToolbar) return;
    const handler = (e: MouseEvent) => {
      if (floatingToolbarRef.current && !floatingToolbarRef.current.contains(e.target as Node)) {
        setFloatingToolbar(null);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [floatingToolbar]);

  // Spreadsheet view for line items
  const [lineItemsMode, setLineItemsMode] = useState<"table" | "spreadsheet">("table");
  const [spreadsheetExpanded, setSpreadsheetExpanded] = useState(false);
  const spreadsheetRef = useRef<SpreadsheetHandle>(null);
  const [spreadsheetBlockHeight, setSpreadsheetBlockHeight] = useState(420);
  const [showSpreadsheetExport, setShowSpreadsheetExport] = useState(false);
  const [showFreezeMenu, setShowFreezeMenu] = useState(false);
  const [showChartModal, setShowChartModal] = useState(false);
  const [chartData, setChartData] = useState<{ labels: string[]; series: { name: string; values: number[] }[] } | null>(null);
  const [spreadsheetFocused, setSpreadsheetFocused] = useState(false);

  // Canvas mode (infinite free-form paper)
  type EditorMode = "structured" | "canvas";
  const resolvedInitialMode: EditorMode = effectiveDoc?.editorMode || (searchParams.get("mode") === "canvas" ? "canvas" : "structured");
  const [editorMode, setEditorMode] = useState<EditorMode>(resolvedInitialMode);
  const [showCanvasHint, setShowCanvasHint] = useState(() => {
    if (resolvedInitialMode !== "canvas") return false;
    try { return localStorage.getItem("doclate-canvas-hint-dismissed") !== "true"; } catch (_e) { return true; }
  });
  const [showPrintBuilder, setShowPrintBuilder] = useState(false);
  const [printBuilderBlocks, setPrintBuilderBlocks] = useState<CanvasBlock[]>([]);

  // Get effective doc id for canvas block store
  const effectiveDocId = effectiveDoc?.id || createdDocId || "new";

  // Auto-dismiss canvas hint after 10 seconds
  useEffect(() => {
    if (!showCanvasHint) return;
    const timer = setTimeout(() => setShowCanvasHint(false), 10000);
    return () => clearTimeout(timer);
  }, [showCanvasHint]);

  // Sync editor mode from persisted doc (handles reopening and async doc creation)
  const syncedDocIdRef = useRef<string | null>(null);
  useEffect(() => {
    if (effectiveDoc?.editorMode && effectiveDoc.id !== syncedDocIdRef.current) {
      syncedDocIdRef.current = effectiveDoc.id;
      setEditorMode(effectiveDoc.editorMode);
      if (effectiveDoc.editorMode === "canvas") {
        try { if (localStorage.getItem("doclate-canvas-hint-dismissed") !== "true") setShowCanvasHint(true); } catch (_e) { /* ignore */ }
      }
    }
  }, [effectiveDoc?.id, effectiveDoc?.editorMode]);

  // Persist editor mode changes to document model
  const handleSetEditorMode = useCallback((mode: EditorMode) => {
    setEditorMode(mode);
    if (effectiveDoc?.id) {
      updateDocumentEditorMode(effectiveDoc.id, mode);
    }
    if (mode === "canvas") {
      try { if (localStorage.getItem("doclate-canvas-hint-dismissed") !== "true") setShowCanvasHint(true); } catch (_e) { /* ignore */ }
    }
  }, [effectiveDoc?.id, updateDocumentEditorMode]);

  // modals & save
  const [showBlockMenu, setShowBlockMenu] = useState(false);
  const [showIssueModal, setShowIssueModal] = useState(false);
  const [saved, setSaved] = useState(true);
  const [lastSaved, setLastSaved] = useState("1 min ago");
  const [previewMode, setPreviewMode] = useState(false);
  const [searchInDoc, setSearchInDoc] = useState("");



  // comments
  const [comments, setComments] = useState<Comment[]>(
    docType === "Blank" ? [] : [
      { id: "cm1", author: "Arjun Mehta", avatar: "AM", text: docType === "Tax Invoice" ? "Check the IGST calculation — should it be CGST+SGST since supplier is also in TS?" : `Review the ${docType} details before issuing.`, time: "10 min ago", section: "tax-summary" },
    ]
  );
  const [newComment, setNewComment] = useState("");

  const canvasRef = useRef<HTMLDivElement>(null);
  const paperRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  // ── Mobile detection ──
  const [isMobile, setIsMobile] = useState(false);
  const [mobileLeftPanelOpen, setMobileLeftPanelOpen] = useState(false);
  const [mobileInitialized, setMobileInitialized] = useState(false);
  useEffect(() => {
    const mql = window.matchMedia("(max-width: 1023px)");
    setIsMobile(mql.matches);
    // Auto-fit as default on mobile for best out-of-box experience
    if (mql.matches && !mobileInitialized) {
      setMobileInitialized(true);
      if (!layoutStorageKey || !localStorage.getItem(layoutStorageKey)) {
        setPageSize("Auto-fit");
        setAutoFitZoom(true);
      }
    }
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mql.addEventListener("change", handler);
    return () => mql.removeEventListener("change", handler);
  }, [mobileInitialized, layoutStorageKey]);

  // ── Auto-fit zoom: compute zoom to fit A4 printable content within viewport width ──
  useEffect(() => {
    if (!autoFitZoom || !canvasRef.current) return;
    const handleResize = () => {
      const container = canvasRef.current;
      if (!container) return;
      const containerW = container.clientWidth - (isMobile ? 16 : 64);
      const paperW = canvasDims.maxWidth; // Always A4 width (816px) for Auto-fit
      const fitZoom = Math.min(200, Math.max(50, Math.round((containerW / paperW) * 100)));
      setZoomLevel(fitZoom);
    };
    handleResize();
    const observer = new ResizeObserver(handleResize);
    observer.observe(canvasRef.current);
    return () => observer.disconnect();
  }, [autoFitZoom, isMobile, pageSize, canvasDims.maxWidth]);

  // ── Fit to Width helper (one-shot zoom to fit width, without Auto-fit mode) ──
  const fitToWidth = useCallback(() => {
    const container = canvasRef.current;
    if (!container) return;
    const containerW = container.clientWidth - (isMobile ? 16 : 64);
    const paperW = canvasDims.maxWidth;
    const fitZoom = Math.min(200, Math.max(50, Math.round((containerW / paperW) * 100)));
    setAutoFitZoom(false);
    setZoomLevel(fitZoom);
    toast.info(`Fit to width: ${fitZoom}%`);
  }, [isMobile, canvasDims.maxWidth]);

  // ── Mobile bottom sheet ──
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false);
  const [mobileSheetTab, setMobileSheetTab] = useState<"properties" | "validation">("properties");

  // ── Tap-to-place (mobile) ──
  const [armedField, setArmedField] = useState<string | null>(null);
  const mobileFieldTypes = [
    { label: "Heading", icon: Type },
    { label: "Paragraph", icon: Type },
    { label: "Table", icon: Table },
    { label: "Divider", icon: Minus },
    { label: "Signature", icon: FileText },
    { label: "Date", icon: Calendar },
    { label: "Reference", icon: Hash },
    { label: "Address", icon: MapPin },
  ];

  // ── Mobile toolbar expanded ──
  const [mobileToolbarExpanded, setMobileToolbarExpanded] = useState(false);

  // ── Auto page break computation ──
  const [contentHeight, setContentHeight] = useState(0);

  const getPaperPadding = () => {
    if (isMobile) return { px: 16, py: 16 };
    if (isLandscapeLayout) return { px: 64, py: 40 };
    return { px: 64, py: 64 };
  };

  const paperPadding = getPaperPadding();
  const usablePageHeight = isInfiniteLayout ? Infinity : canvasDims.minHeight - paperPadding.py * 2;
  const dynamicTotalPages = isInfiniteLayout ? 1 : Math.max(1, Math.ceil(contentHeight / Math.max(usablePageHeight, 1)));

  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = dynamicTotalPages;

  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setContentHeight(entry.contentRect.height);
      }
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Clamp current page when total pages changes
  useEffect(() => {
    if (currentPage > dynamicTotalPages) {
      setCurrentPage(Math.max(1, dynamicTotalPages));
    }
  }, [dynamicTotalPages, currentPage]);

  // Scroll spy — update current page from scroll position
  useEffect(() => {
    const el = canvasRef.current;
    if (!el || isInfiniteLayout || usablePageHeight === Infinity) return;
    const handler = () => {
      const scrollY = el.scrollTop;
      const page = Math.min(dynamicTotalPages, Math.floor(scrollY / usablePageHeight) + 1);
      setCurrentPage(page);
    };
    el.addEventListener("scroll", handler, { passive: true });
    return () => el.removeEventListener("scroll", handler);
  }, [isInfiniteLayout, usablePageHeight, dynamicTotalPages]);

  // ── DnD reorder ──
  const moveSection = useCallback((fromIndex: number, toIndex: number) => {
    setStructure((prev) => {
      const next = [...prev];
      const [moved] = next.splice(fromIndex, 1);
      next.splice(toIndex, 0, moved);
      return next;
    });
    markDirty();
    toast.success("Section reordered");
  }, []);

  // ── Block add / remove ──
  const handleAddBlock = useCallback((block: BlockRecommendation, targetSectionId: string) => {
    setStructure((prev) =>
      prev.map((section) => {
        if (section.id !== targetSectionId) return section;
        const newChild: StructureNode = {
          id: block.id,
          label: block.label,
          type: "field",
          icon: section.icon,
        };
        return { ...section, children: [...(section.children || []), newChild] };
      })
    );
    setAddedBlockIds((prev) => new Set(prev).add(block.id));
    markDirty();
    toast.success(`${block.label} added to ${structure.find((s) => s.id === targetSectionId)?.label || "section"}`);
  }, [structure]);

  const handleRemoveBlock = useCallback((blockId: string, targetSectionId: string) => {
    setStructure((prev) =>
      prev.map((section) => {
        if (section.id !== targetSectionId) return section;
        return { ...section, children: (section.children || []).filter((c) => c.id !== blockId) };
      })
    );
    setAddedBlockIds((prev) => { const next = new Set(prev); next.delete(blockId); return next; });
    markDirty();
    toast.success("Block removed");
  }, []);

  // ── Section delete confirmation state ──
  const [sectionDeleteConfirm, setSectionDeleteConfirm] = useState<{ sectionId: string; label: string } | null>(null);

  const MAJOR_STRUCTURED_SECTIONS = new Set([
    // Legacy IDs (PO, Credit Note, etc.)
    "company-header", "party-details", "line-items", "tax-summary",
    "bank-details", "signature-block", "invoice-details",
    // Canonical IDs (Tax Invoice)
    "billing", "items", "closing",
    "billing.company-header", "billing.billing-address",
    "items.product-grid", "items.tax-summary",
    "closing.payment-details", "closing.signature",
  ]);

  const executeRemoveSection = useCallback((sectionId: string) => {
    setStructure((prev) => {
      const next = prev.filter((s) => s.id !== sectionId);
      if (selectedBlockId === sectionId) {
        const defaultId = docType === "Tax Invoice" ? "billing.company-header" : "company-header";
        setSelectedBlockId(next[0]?.id || defaultId);
      }
      return next;
    });
    markDirty();
    toast.success("Section removed");
  }, [selectedBlockId, docType]);

  const handleRemoveSection = useCallback((sectionId: string) => {
    if (MAJOR_STRUCTURED_SECTIONS.has(sectionId)) {
      const sectionLabel = structure.find((s) => s.id === sectionId)?.label || sectionId;
      setSectionDeleteConfirm({ sectionId, label: sectionLabel });
      return;
    }
    executeRemoveSection(sectionId);
  }, [structure, executeRemoveSection]);

  // ── Scroll to page ──
  const scrollToPage = useCallback((page: number) => {
    setCurrentPage(page);
    if (canvasRef.current && !isInfiniteLayout && usablePageHeight !== Infinity) {
      const scrollTarget = (page - 1) * usablePageHeight;
      canvasRef.current.scrollTo({ top: scrollTarget, behavior: "smooth" });
    }
  }, [isInfiniteLayout, usablePageHeight]);

  // ── Actions ──
  const scrollToSection = useCallback((blockId: string) => {
    setSelectedBlockId(blockId);
    // For canonical IDs (group.name), use data-block-id; for legacy IDs use canvas-{id}
    let el: HTMLElement | null = null;
    if (isCanonicalBlockId(blockId)) {
      el = document.querySelector<HTMLElement>(`[data-block-id="${CSS.escape(blockId)}"]`);
    } else {
      el = document.getElementById(`canvas-${blockId}`);
      // Fallback: group node with no canvas element — scroll to first child block
      if (!el) {
        el = document.querySelector<HTMLElement>(`[data-block-id^="${CSS.escape(blockId)}."]`);
      }
    }
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, []);

  const toggleExpand = (nodeId: string) => setExpandedSections((p) => {
    const next = { ...p, [nodeId]: !p[nodeId] };
    if (docStorageKey) { try { localStorage.setItem(docStorageKey, JSON.stringify(next)); } catch (_e) { /* ignore */ } }
    return next;
  });

  const allExpanded = structure.length > 0 && structure.every((n) => expandedSections[n.id]);
  const toggleAllExpand = () => {
    const next: Record<string, boolean> = {};
    const targetState = !allExpanded;
    structure.forEach((n) => { next[n.id] = targetState; });
    setExpandedSections(next);
    if (docStorageKey) { try { localStorage.setItem(docStorageKey, JSON.stringify(next)); } catch (_e) { /* ignore */ } }
  };

  const markDirty = () => {
    setSaved(false);
    setTimeout(() => { setSaved(true); setLastSaved("just now"); }, 800);
  };

  const handleTapToPlace = useCallback((sectionId: string) => {
    if (!armedField) return;
    const blockId = `tap-${Date.now()}`;
    setStructure((prev) =>
      prev.map((section) => {
        if (section.id !== sectionId) return section;
        const newChild: StructureNode = { id: blockId, label: armedField, type: "field", icon: section.icon };
        return { ...section, children: [...(section.children || []), newChild] };
      })
    );
    setAddedBlockIds((prev) => new Set(prev).add(blockId));
    markDirty();
    toast.success(`${armedField} placed in ${structure.find((s) => s.id === sectionId)?.label || "section"}`);
    setArmedField(null);
  }, [armedField, structure]);

  const handleInsertBlock = (label: string) => {
    setShowBlockMenu(false);
    // Special: Spreadsheet block switches line items to spreadsheet mode
    if (label === "Spreadsheet") {
      setLineItemsMode("spreadsheet");
      // Use canonical ID for Tax Invoice, legacy for other templates
      const lineItemsId = docType === "Tax Invoice" ? "items.product-grid" : "line-items";
      setSelectedBlockId(lineItemsId);
      scrollToSection(lineItemsId);
      toast.success("Switched to Spreadsheet mode for Line Items");
      return;
    }
    const blockId = `inserted-${Date.now()}`;
    // Add the inserted block as a child of the currently selected section
    setStructure((prev) =>
      prev.map((section) => {
        if (section.id !== selectedBlockId) return section;
        const newChild: StructureNode = { id: blockId, label, type: "field", icon: section.icon };
        return { ...section, children: [...(section.children || []), newChild] };
      })
    );
    setAddedBlockIds((prev) => new Set(prev).add(blockId));
    markDirty();
    toast.success(`${label} inserted into ${structure.find((s) => s.id === selectedBlockId)?.label || "section"}`);
  };



  const handleAddComment = () => {
    if (!newComment.trim()) return;
    setComments((p) => [...p, { id: `cm-${Date.now()}`, author: "Priya Sharma", avatar: "PS", text: newComment.trim(), time: "just now", section: selectedBlockId }]);
    setNewComment(""); toast.success("Comment added");
  };

  const currentProps = sectionProperties[selectedBlockId] || [];
  const currentLabel = structure.find((s) => s.id === selectedBlockId)?.label ||
    structure.flatMap((s) => s.children || []).find((c) => c.id === selectedBlockId)?.label || "Block";

  // ── Filter structure ──
  const filteredTree = structureFilter
    ? structure.filter((s) =>
        s.label.toLowerCase().includes(structureFilter.toLowerCase()) ||
        s.children?.some((c) => c.label.toLowerCase().includes(structureFilter.toLowerCase()))
      )
    : structure;

  // ── Recommended blocks for selected section ──
  const recommended = recommendedBlocksMap[selectedBlockId] || [];
  const availableRecommended = recommended.filter((b) => !addedBlockIds.has(b.id));
  const addedRecommended = recommended.filter((b) => addedBlockIds.has(b.id));

  // ── Added blocks per section (for canvas rendering) ──
  interface AddedBlockInfo {
    id: string;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    category: string;
    placement: BlockPlacement;
    sampleValues?: string[];
    sampleLabel?: string;
    sampleValue?: string;
  }

  const getAddedBlocksForSection = useCallback((sectionId: string): AddedBlockInfo[] => {
    // For canonical IDs (e.g. "billing.billing-address"), use the parent group node.
    const groupId = isCanonicalBlockId(sectionId) ? sectionId.split(".")[0] : sectionId;
    const section = structure.find((s) => s.id === groupId);
    if (!section || !section.children) return [];
    const allBlocks = Object.values(recommendedBlocksMap).flat();
    return section.children
      .filter((c) => addedBlockIds.has(c.id))
      .map((c) => {
        const blockDef = allBlocks.find((b) => b.id === c.id);
        const placementMeta = blockPlacementMap[c.id];
        return {
          id: c.id,
          label: c.label,
          icon: blockDef?.icon || Hash,
          category: blockDef?.category || "detail",
          placement: placementMeta?.placement || "field",
          sampleValues: placementMeta?.sampleValues,
          sampleLabel: placementMeta?.sampleLabel || c.label,
          sampleValue: placementMeta?.sampleValue || "—",
        };
      });
  }, [structure, addedBlockIds]);

  // ── Filtered block library ──
  const filteredLibrary = blockLibSearch
    ? fullBlockLibrary.filter((b) =>
        b.label.toLowerCase().includes(blockLibSearch.toLowerCase()) ||
        b.description.toLowerCase().includes(blockLibSearch.toLowerCase())
      )
    : [];

  // ══════════════════════════════════════════════
  // RENDER
  // ══════════════════════════════════════════════
  return (
    <DndProvider backend={HTML5Backend}>
      <div className="flex flex-col h-full bg-[#f5f6f8]">
        <IssueModal
          isOpen={showIssueModal}
          onClose={() => setShowIssueModal(false)}
          documentTitle={title}
          docId={effectiveDoc?.docId || effectiveDocId}
          docType={docType}
        />

        {/* ── Section Delete Confirmation Dialog ── */}
        {sectionDeleteConfirm && (
          <div className="fixed inset-0 z-[300] flex items-center justify-center">
            <div className="absolute inset-0 bg-black/40" onClick={() => setSectionDeleteConfirm(null)} />
            <div className="relative z-10 w-[420px] max-w-[95vw] bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-100 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center">
                  <AlertTriangle className="w-5 h-5 text-red-500" />
                </div>
                <div>
                  <p className="text-[14px] text-gray-900" style={{ fontWeight: 600 }}>Delete &ldquo;{sectionDeleteConfirm.label}&rdquo;?</p>
                  <p className="text-[11px] text-gray-500">This is a major document section</p>
                </div>
              </div>
              <div className="px-6 py-4">
                <p className="text-[12px] text-gray-600 leading-relaxed">
                  Removing <span style={{ fontWeight: 600 }}>{sectionDeleteConfirm.label}</span> will delete this section
                  and all its child fields from the document structure. Any data entered in this section&apos;s fields will be lost.
                </p>
              </div>
              <div className="px-6 py-3 bg-gray-50 flex items-center justify-end gap-2">
                <button
                  onClick={() => setSectionDeleteConfirm(null)}
                  className="px-4 py-2 text-[12px] text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                  style={{ fontWeight: 500 }}
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    executeRemoveSection(sectionDeleteConfirm.sectionId);
                    setSectionDeleteConfirm(null);
                  }}
                  className="px-4 py-2 text-[12px] text-white bg-red-600 hover:bg-red-700 rounded-lg transition-colors"
                  style={{ fontWeight: 600 }}
                >
                  Delete Section
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ═══ TOP BAR — Row 1 ═══ */}
        <div className="h-[52px] bg-white border-b border-gray-200 flex items-center px-2 lg:px-4 gap-2 lg:gap-3 shrink-0">
          {/* Sidebar collapse toggle (desktop) */}
          {!editorFullScreen && (
            <button
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              className="p-1.5 hover:bg-gray-100 rounded-lg shrink-0 hidden lg:flex"
              title={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            >
              {sidebarCollapsed ? <PanelLeftOpen className="w-4 h-4 text-gray-500" /> : <PanelLeftClose className="w-4 h-4 text-gray-500" />}
            </button>
          )}
          {/* Back / exit fullscreen */}
          <button onClick={() => { if (editorFullScreen) { setEditorFullScreen(false); } else { navigate(-1); } }} className="p-1.5 hover:bg-gray-100 rounded-lg shrink-0">
            <ArrowLeft className="w-4 h-4 text-gray-500" />
          </button>
          <div className="w-7 h-7 bg-indigo-500 rounded-lg flex items-center justify-center shrink-0 hidden sm:flex">
            <FileText className="w-3.5 h-3.5 text-white" />
          </div>
          <div className="flex items-center gap-1.5 lg:gap-2.5 flex-1 min-w-0">
            <input
              type="text"
              defaultValue={docType}
              onBlur={(e) => effectiveDoc && updateDocumentTitle(effectiveDoc.id, e.target.value)}
              className="text-[13px] lg:text-[14px] text-gray-900 bg-transparent border-none outline-none truncate max-w-[120px] lg:max-w-[200px]"
              style={{ fontWeight: 600 }}
            />
            <span className="text-[10px] lg:text-[11px] px-1.5 lg:px-2 py-0.5 rounded bg-amber-100 text-amber-800 shrink-0" style={{ fontWeight: 500 }}>
              {effectiveDoc?.status === "draft" ? "Draft" : effectiveDoc?.status === "in_review" ? "In Review" : effectiveDoc?.status === "issued" ? "Issued" : "Draft"}
            </span>
            <div className="hidden sm:flex items-center gap-1 text-[11px] text-gray-400 shrink-0">
              <div className={`w-1.5 h-1.5 rounded-full ${saved ? "bg-emerald-400" : "bg-amber-400"}`} />
              <span>Saved {lastSaved}</span>
            </div>
          </div>
          <div className="hidden lg:flex items-center"><PresenceAvatars /></div>
          <div className="hidden lg:block w-px h-6 bg-gray-200" />
          <button
            onClick={() => { setEditorFullScreen(!editorFullScreen); if (!editorFullScreen) setSidebarCollapsed(true); toast.info(editorFullScreen ? "Exited full screen" : "Full screen mode"); }}
            className="p-1.5 hover:bg-gray-100 rounded-lg shrink-0 hidden lg:flex"
            title={editorFullScreen ? "Exit full screen" : "Full screen"}
          >
            {editorFullScreen ? <Minimize2 className="w-4 h-4 text-gray-500" /> : <Maximize2 className="w-4 h-4 text-gray-500" />}
          </button>

          {/* ── Actions menu ── */}
          <div className="relative" ref={actionsMenuRef}>
            <button
              onClick={() => { setShowActionsMenu(!showActionsMenu); setShowTemplateSwitcher(false); }}
              className={`p-1.5 rounded-lg shrink-0 transition-colors ${showActionsMenu ? "bg-gray-200" : "hover:bg-gray-100"}`}
              title="Actions"
            >
              <MoreHorizontal className="w-4 h-4 text-gray-500" />
            </button>
            {showActionsMenu && (
              <div className="absolute right-0 top-full mt-1 w-56 bg-white rounded-xl shadow-xl border border-gray-200 py-1.5 z-30">
                <div className="px-3 py-1.5">
                  <span className="text-[10px] text-gray-400 uppercase tracking-wider" style={{ fontWeight: 600 }}>Doclate Actions</span>
                </div>
                <button
                  onClick={() => { window.open(`/editor/new?template=${templates.find((t) => t.name === docType)?.id || "t1"}`, "_blank"); setShowActionsMenu(false); }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 text-[12px] text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  <FilePlus2 className="w-3.5 h-3.5 text-indigo-500" />
                  <span>New Doclate</span>
                  <span className="ml-auto text-[10px] text-gray-400">opens new tab</span>
                </button>
                <button
                  onClick={() => {
                    if (effectiveDoc) {
                      duplicateDocument(effectiveDoc.id);
                      toast.success("Copy created", { description: `Duplicated "${title}"` });
                    }
                    setShowActionsMenu(false);
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 text-[12px] text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  <Copy className="w-3.5 h-3.5 text-gray-500" />
                  Create Copy
                </button>
                <button
                  onClick={() => { setShowTemplateSwitcher(true); setShowActionsMenu(false); }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 text-[12px] text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  <ArrowRightLeft className="w-3.5 h-3.5 text-gray-500" />
                  Switch Template
                </button>
                <div className="my-1 border-t border-gray-100" />
                <button
                  onClick={() => {
                    if (effectiveDoc) { exportDocument(effectiveDoc.id, "PDF"); }
                    setShowActionsMenu(false);
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 text-[12px] text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  <Download className="w-3.5 h-3.5 text-gray-500" />
                  Export as PDF
                </button>
                <button
                  onClick={() => {
                    if (effectiveDoc) { exportDocument(effectiveDoc.id, "JSON"); }
                    setShowActionsMenu(false);
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 text-[12px] text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-gray-500" />
                  Export as JSON
                </button>
                <div className="my-1 border-t border-gray-100" />
                {signingRequest ? (
                  <button
                    onClick={() => { navigate(`/signing/${signingRequest.id}`); setShowActionsMenu(false); }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 text-[12px] text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    <PenLine className="w-3.5 h-3.5 text-indigo-500" />
                    <span>View Signing Request</span>
                    <span className={`ml-auto text-[9px] px-1.5 py-0.5 rounded-full ${signingStatusColors[signingRequest.status].bg} ${signingStatusColors[signingRequest.status].text}`} style={{ fontWeight: 600 }}>
                      {signingStatusLabels[signingRequest.status]}
                    </span>
                  </button>
                ) : (
                  <button
                    onClick={() => { navigate(`/signing/new${effectiveDoc?.docId ? `?docId=${effectiveDoc.docId}` : ""}`); setShowActionsMenu(false); }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 text-[12px] text-indigo-600 hover:bg-indigo-50 transition-colors"
                  >
                    <PenLine className="w-3.5 h-3.5" />
                    <span style={{ fontWeight: 500 }}>Send for Signing</span>
                    <Send className="w-3 h-3 ml-auto text-indigo-400" />
                  </button>
                )}
                <div className="my-1 border-t border-gray-100" />
                {effectiveDoc?.starred ? (
                  <button
                    onClick={() => { if (effectiveDoc) { unstarDocument(effectiveDoc.id); toast.info("Removed from starred"); } setShowActionsMenu(false); }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 text-[12px] text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    <StarOff className="w-3.5 h-3.5 text-amber-500" />
                    Remove Star
                  </button>
                ) : (
                  <button
                    onClick={() => { if (effectiveDoc) { starDocument(effectiveDoc.id); toast.success("Starred"); } setShowActionsMenu(false); }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 text-[12px] text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    <Star className="w-3.5 h-3.5 text-amber-500" />
                    Add Star
                  </button>
                )}
                {effectiveDoc?.locked ? (
                  <button
                    onClick={() => { if (effectiveDoc) { unlockDocument(effectiveDoc.id); toast.info("Doclate unlocked"); } setShowActionsMenu(false); }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 text-[12px] text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    <Unlock className="w-3.5 h-3.5 text-gray-500" />
                    Unlock
                  </button>
                ) : (
                  <button
                    onClick={() => { if (effectiveDoc) { lockDocument(effectiveDoc.id); toast.info("Doclate locked"); } setShowActionsMenu(false); }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 text-[12px] text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    <Lock className="w-3.5 h-3.5 text-gray-500" />
                    Lock
                  </button>
                )}
                <div className="my-1 border-t border-gray-100" />
                <button
                  onClick={() => {
                    if (effectiveDoc) { archiveDocument(effectiveDoc.id); toast.success("Archived", { description: `"${title}" moved to archive` }); navigate("/files"); }
                    setShowActionsMenu(false);
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 text-[12px] text-amber-600 hover:bg-amber-50 transition-colors"
                >
                  <Archive className="w-3.5 h-3.5" />
                  Archive
                </button>
                <button
                  onClick={() => {
                    if (effectiveDoc) { deleteDocument(effectiveDoc.id); toast.success("Deleted", { description: `"${title}" permanently deleted` }); navigate("/files"); }
                    setShowActionsMenu(false);
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 text-[12px] text-red-600 hover:bg-red-50 transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Delete
                </button>
              </div>
            )}
          </div>

          {/* ── Template switcher modal ── */}
          {showTemplateSwitcher && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <div className="absolute inset-0 bg-black/30" onClick={() => setShowTemplateSwitcher(false)} />
              <div ref={templateSwitcherRef} className="relative w-full max-w-[420px] bg-white rounded-2xl shadow-2xl overflow-hidden">
                <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 bg-indigo-50 rounded-lg flex items-center justify-center">
                      <ArrowRightLeft className="w-4 h-4 text-indigo-500" />
                    </div>
                    <div>
                      <h3 className="text-[14px] text-gray-900" style={{ fontWeight: 600 }}>Switch Template</h3>
                      <p className="text-[11px] text-gray-500">Re-open current data with a different template layout</p>
                    </div>
                  </div>
                  <button onClick={() => setShowTemplateSwitcher(false)} className="p-1.5 hover:bg-gray-100 rounded-lg">
                    <X className="w-4 h-4 text-gray-400" />
                  </button>
                </div>
                <div className="p-4 max-h-[360px] overflow-y-auto space-y-1.5">
                  {templates.map((tpl) => {
                    const isCurrent = tpl.name === docType;
                    return (
                      <button
                        key={tpl.id}
                        disabled={isCurrent}
                        onClick={() => {
                          setShowTemplateSwitcher(false);
                          navigate(`/editor/new?template=${tpl.id}`);
                          toast.info("Template switched", { description: `Opened ${tpl.name} editor` });
                        }}
                        className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl text-left transition-all ${isCurrent ? "bg-indigo-50 border border-indigo-200 cursor-default" : "hover:bg-gray-50 border border-transparent"}`}
                      >
                        <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${isCurrent ? "bg-indigo-100" : "bg-gray-100"}`}>
                          <FileText className={`w-4 h-4 ${isCurrent ? "text-indigo-600" : "text-gray-500"}`} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <span className={`text-[13px] ${isCurrent ? "text-indigo-700" : "text-gray-900"}`} style={{ fontWeight: 500 }}>{tpl.name}</span>
                            {isCurrent && <span className="text-[9px] px-1.5 py-0.5 bg-indigo-200 text-indigo-800 rounded" style={{ fontWeight: 600 }}>CURRENT</span>}
                          </div>
                          <p className="text-[11px] text-gray-500 truncate">{tpl.description}</p>
                          <div className="flex items-center gap-2 mt-0.5">
                            <span className="text-[10px] text-gray-400">{tpl.requiredFields} fields</span>
                            <span className="text-gray-300">·</span>
                            <span className="text-[10px] text-gray-400">{tpl.estimatedTime}</span>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
                <div className="px-5 py-3 border-t border-gray-100 bg-gray-50">
                  <p className="text-[10px] text-gray-400">Switching creates a new Doclate from the chosen template. Your current Doclate is preserved.</p>
                </div>
              </div>
            </div>
          )}

          <Button variant="outline" size="sm" className={`text-[12px] h-8 hidden sm:inline-flex ${previewMode ? "bg-indigo-50 border-indigo-200 text-indigo-600" : ""}`} onClick={() => { setPreviewMode(!previewMode); toast.info(previewMode ? "Back to editor" : "PDF Preview"); }}>
            <Eye className="w-3.5 h-3.5" /> <span className="hidden md:inline">{previewMode ? "Exit PDF" : "Preview"}</span>
          </Button>
          <Button variant="outline" size="sm" className="text-[12px] h-8 hidden md:inline-flex" onClick={() => {
            // Use persisted canvas blocks if available (e.g. blank docs), otherwise build from structure
            const cachedBlocks = getCanvasBlocksForDoc(effectiveDocId);
            const canvasBlocks: CanvasBlock[] = cachedBlocks.length > 0
              ? cachedBlocks
              : structure.map((s, i) => ({
                id: `cb-${s.id}-${i}`,
                type: s.id,
                label: s.label,
                x: 40,
                y: 40 + i * 144,
                width: 680,
                height: s.id === "line-items" ? 200 : 120,
                color: "#f5f5f5",
                icon: "Hash",
                content: s.label,
                sectionId: s.id,
              }));
            setPrintBuilderBlocks(canvasBlocks);
            setShowPrintBuilder(true);
          }}>
            <Printer className="w-3.5 h-3.5" /> <span className="hidden lg:inline">Print Layout</span>
          </Button>
          <Button variant="ghost" size="sm" className="text-[12px] h-8 text-gray-600 hidden md:inline-flex" onClick={() => navigate(-1)}>Cancel</Button>
          <Button size="sm" className="text-[11px] lg:text-[12px] h-8 bg-[#030213] hover:bg-[#1a1a2e] shrink-0" onClick={() => setShowIssueModal(true)}>
            <BadgeCheck className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Save &amp; Issue</span><span className="sm:hidden">Issue</span>
          </Button>
        </div>

        {/* ═══ TOP BAR — Row 2 (desktop full / mobile compact) ═══ */}
        <div className="bg-white border-b border-gray-200 shrink-0">
          {/* Desktop toolbar */}
          <div className="hidden lg:flex h-10 items-center px-4 gap-2">
            {/* Editor Mode toggle */}
            <div className="flex items-center gap-0.5 bg-gray-100 rounded-lg p-0.5 shrink-0">
              <button
                onClick={() => handleSetEditorMode("structured")}
                className={`flex items-center gap-1 px-2.5 py-1 rounded-md text-[10px] transition-all ${editorMode === "structured" ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-700"}`}
                style={{ fontWeight: 500 }}
              >
                <PenLine className="w-3 h-3" /> Structured
              </button>
              <button
                onClick={() => handleSetEditorMode("canvas")}
                className={`flex items-center gap-1 px-2.5 py-1 rounded-md text-[10px] transition-all ${editorMode === "canvas" ? "bg-white text-indigo-600 shadow-sm" : "text-gray-500 hover:text-gray-700"}`}
                style={{ fontWeight: 500 }}
              >
                <LayoutDashboard className="w-3 h-3" /> Canvas
              </button>
            </div>
            <div className="w-px h-5 bg-gray-200" />
            <div className="flex items-center gap-1.5 text-[12px] text-gray-600 shrink-0">
              <span className="text-gray-400">Pages:</span>
              <button onClick={() => scrollToPage(Math.max(1, currentPage - 1))} className="p-0.5 hover:bg-gray-100 rounded"><ChevronLeft className="w-3.5 h-3.5" /></button>
              <span className="w-6 h-6 flex items-center justify-center bg-gray-100 rounded text-[11px]" style={{ fontWeight: 500 }}>{currentPage}</span>
              <span className="text-gray-400">of {totalPages}</span>
              <button onClick={() => scrollToPage(Math.min(totalPages, currentPage + 1))} className="p-0.5 hover:bg-gray-100 rounded"><ChevronRight className="w-3.5 h-3.5" /></button>
            </div>
            <div className="w-px h-5 bg-gray-200" />
            <div className="flex items-center gap-1.5 bg-gray-100 rounded-lg px-2.5 h-7">
              <Search className="w-3.5 h-3.5 text-gray-400" />
              <input type="text" placeholder="Search in Doclate" value={searchInDoc} onChange={(e) => setSearchInDoc(e.target.value)} className="bg-transparent text-[12px] outline-none w-[140px] placeholder-gray-400" />
            </div>
            <div className="w-px h-5 bg-gray-200" />
            <div className="flex items-center gap-1 shrink-0">
              <button onClick={() => { setAutoFitZoom(false); setZoomLevel(Math.max(50, zoomLevel - 10)); }} className="p-1 hover:bg-gray-100 rounded"><ZoomOut className="w-3.5 h-3.5 text-gray-500" /></button>
              <button
                onClick={() => { setAutoFitZoom(!autoFitZoom); if (!autoFitZoom) toast.info("Auto-fit zoom enabled"); }}
                className={`text-[11px] w-10 text-center px-1 py-0.5 rounded transition-colors ${autoFitZoom ? "bg-indigo-100 text-indigo-600" : "text-gray-600 hover:bg-gray-100"}`}
                style={{ fontWeight: 500 }}
                title={autoFitZoom ? "Auto-fit zoom (click to disable)" : "Click for auto-fit zoom"}
              >
                {autoFitZoom ? "Fit" : `${zoomLevel}%`}
              </button>
              <button onClick={() => { setAutoFitZoom(false); setZoomLevel(Math.min(200, zoomLevel + 10)); }} className="p-1 hover:bg-gray-100 rounded"><ZoomIn className="w-3.5 h-3.5 text-gray-500" /></button>
              <button
                onClick={fitToWidth}
                className="text-[10px] px-1.5 py-0.5 rounded text-gray-500 hover:bg-gray-100 hover:text-gray-700 transition-colors ml-0.5"
                style={{ fontWeight: 500 }}
                title="Fit to width (one-shot)"
              >
                <ScanLine className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="w-px h-5 bg-gray-200" />
            <ToolbarBtn active={false} onClick={() => { if (lineItemsMode === "spreadsheet") { spreadsheetRef.current?.undo(); } else { toast.info("Undo"); } }}><Undo2 className="w-3.5 h-3.5" /></ToolbarBtn>
            <ToolbarBtn active={false} onClick={() => { if (lineItemsMode === "spreadsheet") { spreadsheetRef.current?.redo(); } else { toast.info("Redo"); } }}><Redo2 className="w-3.5 h-3.5" /></ToolbarBtn>
            {/* ── Spreadsheet-specific toolbar controls ── */}
            {lineItemsMode === "spreadsheet" && (
              <div className="flex items-center gap-0.5 ml-2 pl-2 border-l border-gray-200">
                <ToolbarBtn active={!!spreadsheetRef.current?.getActiveBold()} onClick={() => spreadsheetRef.current?.toggleBold()}><Bold className="w-3.5 h-3.5" /></ToolbarBtn>
                <ToolbarBtn active={!!spreadsheetRef.current?.getActiveItalic()} onClick={() => spreadsheetRef.current?.toggleItalic()}><Italic className="w-3.5 h-3.5" /></ToolbarBtn>
                <div className="w-px h-5 bg-gray-200 mx-0.5" />
                <ToolbarBtn active={false} onClick={() => spreadsheetRef.current?.setAlign("left")}><AlignLeft className="w-3.5 h-3.5" /></ToolbarBtn>
                <ToolbarBtn active={false} onClick={() => spreadsheetRef.current?.setAlign("center")}><AlignCenter className="w-3.5 h-3.5" /></ToolbarBtn>
                <ToolbarBtn active={false} onClick={() => spreadsheetRef.current?.setAlign("right")}><AlignRight className="w-3.5 h-3.5" /></ToolbarBtn>
                <div className="w-px h-5 bg-gray-200 mx-0.5" />
                <ToolbarBtn active={false} onClick={() => spreadsheetRef.current?.addRow()}>
                  <span className="flex items-center gap-0.5 text-[10px]"><Plus className="w-3 h-3" />Row</span>
                </ToolbarBtn>
                <ToolbarBtn active={false} onClick={() => spreadsheetRef.current?.addColumn()}>
                  <span className="flex items-center gap-0.5 text-[10px]"><Plus className="w-3 h-3" />Col</span>
                </ToolbarBtn>
                <div className="w-px h-5 bg-gray-200 mx-0.5" />
                <ToolbarBtn active={false} onClick={() => spreadsheetRef.current?.handleCopy()}><Copy className="w-3.5 h-3.5" /></ToolbarBtn>
                <ToolbarBtn active={false} onClick={() => spreadsheetRef.current?.toggleSearch()}><Search className="w-3.5 h-3.5" /></ToolbarBtn>
                <ToolbarBtn active={false} onClick={() => spreadsheetRef.current?.toggleFuncHelper()}>
                  <span className="flex items-center gap-0.5 text-[10px]"><Sparkles className="w-3 h-3" />fx</span>
                </ToolbarBtn>
                <div className="w-px h-5 bg-gray-200 mx-0.5" />
                {/* Freeze panes */}
                <div className="relative">
                  <ToolbarBtn active={(spreadsheetRef.current?.getFrozenRows() || 0) > 0 || (spreadsheetRef.current?.getFrozenCols() || 0) > 0} onClick={() => setShowFreezeMenu(!showFreezeMenu)}>
                    <span className="flex items-center gap-0.5 text-[10px]"><Snowflake className="w-3 h-3" /></span>
                  </ToolbarBtn>
                  {showFreezeMenu && (
                    <div>
                      <div className="fixed inset-0 z-10" onClick={() => setShowFreezeMenu(false)} />
                      <div className="absolute left-0 top-full mt-1 w-52 bg-white rounded-xl shadow-xl border border-gray-200 py-1.5 z-20">
                        <div className="px-3 py-1">
                          <span className="text-[9px] text-gray-400 uppercase tracking-wider" style={{ fontWeight: 600 }}>Freeze Panes</span>
                        </div>
                        <button
                          onClick={() => { spreadsheetRef.current?.setFrozenRows(1); setShowFreezeMenu(false); toast.success("Froze top row"); }}
                          className="w-full flex items-center gap-2 px-3 py-1.5 text-[11px] text-gray-700 hover:bg-gray-50"
                        >
                          <Snowflake className="w-3 h-3 text-indigo-400" /> Freeze top row
                        </button>
                        <button
                          onClick={() => { spreadsheetRef.current?.setFrozenCols(1); setShowFreezeMenu(false); toast.success("Froze first column"); }}
                          className="w-full flex items-center gap-2 px-3 py-1.5 text-[11px] text-gray-700 hover:bg-gray-50"
                        >
                          <Snowflake className="w-3 h-3 text-indigo-400" /> Freeze first column
                        </button>
                        <button
                          onClick={() => { spreadsheetRef.current?.setFrozenRows(1); spreadsheetRef.current?.setFrozenCols(1); setShowFreezeMenu(false); toast.success("Froze row 1 & column A"); }}
                          className="w-full flex items-center gap-2 px-3 py-1.5 text-[11px] text-gray-700 hover:bg-gray-50"
                        >
                          <Snowflake className="w-3 h-3 text-indigo-400" /> Freeze row 1 &amp; col A
                        </button>
                        <button
                          onClick={() => { spreadsheetRef.current?.setFrozenRows(2); setShowFreezeMenu(false); toast.success("Froze top 2 rows"); }}
                          className="w-full flex items-center gap-2 px-3 py-1.5 text-[11px] text-gray-700 hover:bg-gray-50"
                        >
                          <Snowflake className="w-3 h-3 text-blue-400" /> Freeze top 2 rows
                        </button>
                        <button
                          onClick={() => { spreadsheetRef.current?.setFrozenCols(2); setShowFreezeMenu(false); toast.success("Froze first 2 columns"); }}
                          className="w-full flex items-center gap-2 px-3 py-1.5 text-[11px] text-gray-700 hover:bg-gray-50"
                        >
                          <Snowflake className="w-3 h-3 text-blue-400" /> Freeze first 2 columns
                        </button>
                        {((spreadsheetRef.current?.getFrozenRows() || 0) > 0 || (spreadsheetRef.current?.getFrozenCols() || 0) > 0) && (
                          <div>
                            <div className="my-1 border-t border-gray-100" />
                            <button
                              onClick={() => { spreadsheetRef.current?.setFrozenRows(0); spreadsheetRef.current?.setFrozenCols(0); setShowFreezeMenu(false); toast.info("Unfroze all panes"); }}
                              className="w-full flex items-center gap-2 px-3 py-1.5 text-[11px] text-red-600 hover:bg-red-50"
                            >
                              <X className="w-3 h-3" /> Unfreeze all
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
                {/* Chart from selection */}
                <ToolbarBtn active={showChartModal} onClick={() => {
                  const data = spreadsheetRef.current?.getSelectedChartData();
                  if (data && data.series.length > 0) {
                    setChartData(data);
                    setShowChartModal(true);
                  } else {
                    toast.info("Select a data range first (header row + data rows, multiple columns)");
                  }
                }}>
                  <span className="flex items-center gap-0.5 text-[10px]"><BarChart3 className="w-3 h-3" /></span>
                </ToolbarBtn>
              </div>
            )}
            <div className="ml-auto relative shrink-0">
              <button
                onClick={() => setShowPageLayoutMenu(!showPageLayoutMenu)}
                className="flex items-center gap-1 text-[11px] text-indigo-600 hover:bg-indigo-50 px-2 py-1 rounded-lg transition-colors"
              >
                <FileText className="w-3 h-3" />
                <span style={{ fontWeight: 500 }}>{pageLayoutLabel}</span>
                <ChevronDown className="w-3 h-3" />
              </button>
              {showPageLayoutMenu && (
                <div>
                  <div className="fixed inset-0 z-10" onClick={() => setShowPageLayoutMenu(false)} />
                  <div className="absolute right-0 top-full mt-1 w-64 bg-white rounded-xl shadow-lg border border-gray-200 py-2 z-20">
                    {/* Suggested preset */}
                    <button
                      onClick={() => { setPageSize(suggestedLayout.size); setPageOrientation(suggestedLayout.orientation); setAutoFitZoom(false); toast.info(`Suggested: ${suggestedLayout.size} ${suggestedLayout.orientation}`); setShowPageLayoutMenu(false); }}
                      className={`w-full flex items-center gap-2.5 px-3 py-2.5 text-[12px] hover:bg-indigo-50/60 transition-colors ${isSuggestedActive && pageSize !== "Auto-fit" ? "text-indigo-600 bg-indigo-50/50" : "text-gray-700"}`}
                    >
                      <Sparkles className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                      <div className="flex-1 text-left">
                        <div className="flex items-center gap-1.5">
                          <span style={{ fontWeight: 600 }}>Suggested</span>
                          <span className="text-[10px] text-gray-400">{suggestedLayout.size} · {suggestedLayout.orientation}</span>
                        </div>
                        <p className="text-[10px] text-gray-400 mt-0.5 leading-snug">{suggestedLayout.reason}</p>
                      </div>
                      {isSuggestedActive && pageSize !== "Auto-fit" && <Check className="w-3.5 h-3.5 text-indigo-500 shrink-0" />}
                    </button>
                    {/* Auto-fit */}
                    <button
                      onClick={() => { setPageSize("Auto-fit"); setAutoFitZoom(true); toast.info("Auto-fit: A4 printable area scaled to screen"); setShowPageLayoutMenu(false); }}
                      className={`w-full flex items-center gap-2.5 px-3 py-2.5 text-[12px] hover:bg-indigo-50/60 transition-colors ${pageSize === "Auto-fit" ? "text-indigo-600 bg-indigo-50/50" : "text-gray-700"}`}
                    >
                      <Printer className="w-3.5 h-3.5 text-indigo-400 shrink-0 mt-0.5" />
                      <div className="flex-1 text-left">
                        <div className="flex items-center gap-1.5">
                          <span style={{ fontWeight: 600 }}>Auto-fit</span>
                          <span className="text-[10px] text-gray-400">Fit to print (A4)</span>
                        </div>
                        <p className="text-[10px] text-gray-400 mt-0.5 leading-snug">Arranges content for A4 printing, scales to fill screen</p>
                      </div>
                      {pageSize === "Auto-fit" && <Check className="w-3.5 h-3.5 text-indigo-500 shrink-0" />}
                    </button>
                    <div className="border-t border-gray-100 my-1.5" />
                    <div className="px-3 pb-1.5">
                      <span className="text-[10px] text-gray-400 uppercase tracking-wider" style={{ fontWeight: 600 }}>Page Size</span>
                    </div>
                    {(["A4", "Letter", "Legal", "Infinite"] as PageSize[]).map((size) => (
                      <button
                        key={size}
                        onClick={() => { setPageSize(size); setAutoFitZoom(false); if (size === "Infinite") setPageOrientation("Portrait"); toast.info(`Page size: ${size}`); setShowPageLayoutMenu(false); }}
                        className={`w-full flex items-center justify-between px-3 py-1.5 text-[12px] hover:bg-gray-50 transition-colors ${pageSize === size ? "text-indigo-600 bg-indigo-50/50" : "text-gray-700"}`}
                      >
                        <div className="flex items-center gap-1.5">
                          <span style={{ fontWeight: pageSize === size ? 600 : 400 }}>{size}</span>
                          {size === suggestedLayout.size && pageSize !== size && <span className="text-[9px] px-1 py-0.5 rounded bg-amber-50 text-amber-600" style={{ fontWeight: 500 }}>Suggested</span>}
                        </div>
                        <span className="text-[10px] text-gray-400">
                          {size === "A4" ? "210 × 297 mm" : size === "Letter" ? "8.5 × 11 in" : size === "Legal" ? "8.5 × 14 in" : "No bounds"}
                        </span>
                      </button>
                    ))}
                    {pageSize !== "Infinite" && pageSize !== "Auto-fit" && (
                      <div>
                        <div className="border-t border-gray-100 my-1.5" />
                        <div className="px-3 pb-1.5">
                          <span className="text-[10px] text-gray-400 uppercase tracking-wider" style={{ fontWeight: 600 }}>Orientation</span>
                        </div>
                        {(["Portrait", "Landscape"] as PageOrientation[]).map((orient) => (
                          <button
                            key={orient}
                            onClick={() => { setPageOrientation(orient); toast.info(`Orientation: ${orient}`); setShowPageLayoutMenu(false); }}
                            className={`w-full flex items-center gap-2.5 px-3 py-1.5 text-[12px] hover:bg-gray-50 transition-colors ${pageOrientation === orient ? "text-indigo-600 bg-indigo-50/50" : "text-gray-700"}`}
                          >
                            <div className={`border border-current rounded-sm ${orient === "Portrait" ? "w-3 h-4" : "w-4 h-3"}`} />
                            <span style={{ fontWeight: pageOrientation === orient ? 600 : 400 }}>{orient}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Mobile toolbar */}
          <div className="lg:hidden">
            <div className="h-10 flex items-center px-2 gap-1 overflow-x-auto">
              {/* Mobile mode toggle */}
              <div className="flex items-center gap-0.5 bg-gray-100 rounded-md p-0.5 shrink-0">
                <button
                  onClick={() => handleSetEditorMode("structured")}
                  className={`px-1.5 py-0.5 rounded text-[9px] transition-all ${editorMode === "structured" ? "bg-white text-gray-900 shadow-sm" : "text-gray-500"}`}
                  style={{ fontWeight: 500 }}
                >
                  <PenLine className="w-3 h-3" />
                </button>
                <button
                  onClick={() => handleSetEditorMode("canvas")}
                  className={`px-1.5 py-0.5 rounded text-[9px] transition-all ${editorMode === "canvas" ? "bg-white text-indigo-600 shadow-sm" : "text-gray-500"}`}
                  style={{ fontWeight: 500 }}
                >
                  <LayoutDashboard className="w-3 h-3" />
                </button>
              </div>
              <div className="w-px h-5 bg-gray-200 shrink-0" />
              <div className="flex items-center gap-0.5 text-[11px] text-gray-600 shrink-0">
                <button onClick={() => scrollToPage(Math.max(1, currentPage - 1))} className="p-1 hover:bg-gray-100 rounded"><ChevronLeft className="w-3.5 h-3.5" /></button>
                <span className="w-5 h-5 flex items-center justify-center bg-gray-100 rounded text-[10px]" style={{ fontWeight: 500 }}>{currentPage}</span>
                <span className="text-[10px] text-gray-400">/{totalPages}</span>
                <button onClick={() => scrollToPage(Math.min(totalPages, currentPage + 1))} className="p-1 hover:bg-gray-100 rounded"><ChevronRight className="w-3.5 h-3.5" /></button>
              </div>
              <div className="w-px h-5 bg-gray-200 shrink-0" />
              <ToolbarBtn active={false} onClick={() => { if (lineItemsMode === "spreadsheet") { spreadsheetRef.current?.undo(); } else { toast.info("Undo"); } }}><Undo2 className="w-3.5 h-3.5" /></ToolbarBtn>
              <ToolbarBtn active={false} onClick={() => { if (lineItemsMode === "spreadsheet") { spreadsheetRef.current?.redo(); } else { toast.info("Redo"); } }}><Redo2 className="w-3.5 h-3.5" /></ToolbarBtn>
              <div className="w-px h-5 bg-gray-200 shrink-0" />
              <button onClick={() => setMobileToolbarExpanded(!mobileToolbarExpanded)} className="p-1 hover:bg-gray-100 rounded shrink-0">
                {mobileToolbarExpanded ? <ChevronUp className="w-3.5 h-3.5 text-gray-500" /> : <ChevronDown className="w-3.5 h-3.5 text-gray-500" />}
              </button>
              {/* ── Zoom, Page Setup, Fullscreen, Preview — all in Row 1 ── */}
              <div className="ml-auto flex items-center gap-0.5 shrink-0">
                {/* Zoom controls */}
                <button onClick={() => { setAutoFitZoom(false); setZoomLevel(Math.max(50, zoomLevel - 10)); }} className="p-1 hover:bg-gray-100 rounded"><ZoomOut className="w-3 h-3 text-gray-500" /></button>
                <button
                  onClick={() => { setAutoFitZoom(!autoFitZoom); if (!autoFitZoom) toast.info("Auto-fit zoom"); }}
                  className={`text-[9px] w-8 text-center px-0.5 py-0.5 rounded transition-colors ${autoFitZoom ? "bg-indigo-100 text-indigo-600" : "text-gray-600 hover:bg-gray-100"}`}
                  style={{ fontWeight: 500 }}
                >
                  {autoFitZoom ? "Fit" : `${zoomLevel}%`}
                </button>
                <button onClick={() => { setAutoFitZoom(false); setZoomLevel(Math.min(200, zoomLevel + 10)); }} className="p-1 hover:bg-gray-100 rounded"><ZoomIn className="w-3 h-3 text-gray-500" /></button>
                <div className="w-px h-4 bg-gray-200 mx-0.5" />
                {/* Page setup dropdown */}
                <div className="relative shrink-0">
                  <button
                    onClick={() => setShowPageLayoutMenu(!showPageLayoutMenu)}
                    className="flex items-center gap-0.5 text-[9px] text-indigo-600 hover:bg-indigo-50 px-1 py-1 rounded-lg transition-colors"
                  >
                    <FileText className="w-3 h-3" />
                    <span style={{ fontWeight: 500 }} className="max-w-[48px] truncate">{pageLayoutLabel}</span>
                    <ChevronDown className="w-2.5 h-2.5" />
                  </button>
                  {showPageLayoutMenu && (
                    <div>
                      <div className="fixed inset-0 z-10" onClick={() => setShowPageLayoutMenu(false)} />
                      <div className="absolute right-0 top-full mt-1 w-56 bg-white rounded-xl shadow-lg border border-gray-200 py-2 z-20">
                        {/* Suggested */}
                        <button
                          onClick={() => { setPageSize(suggestedLayout.size); setPageOrientation(suggestedLayout.orientation); setAutoFitZoom(false); toast.info(`Suggested: ${suggestedLayout.size} ${suggestedLayout.orientation}`); setShowPageLayoutMenu(false); }}
                          className={`w-full flex items-center gap-2 px-3 py-2 text-[11px] hover:bg-indigo-50/60 transition-colors ${isSuggestedActive && pageSize !== "Auto-fit" ? "text-indigo-600 bg-indigo-50/50" : "text-gray-700"}`}
                        >
                          <Sparkles className="w-3 h-3 text-amber-500 shrink-0" />
                          <div className="flex-1 text-left">
                            <span style={{ fontWeight: 600 }}>Suggested</span>
                            <span className="ml-1 text-[9px] text-gray-400">{suggestedLayout.size} · {suggestedLayout.orientation}</span>
                          </div>
                          {isSuggestedActive && pageSize !== "Auto-fit" && <Check className="w-3 h-3 text-indigo-500" />}
                        </button>
                        {/* Auto-fit */}
                        <button
                          onClick={() => { setPageSize("Auto-fit"); setAutoFitZoom(true); toast.info("Auto-fit: A4 print area, scaled to screen"); setShowPageLayoutMenu(false); }}
                          className={`w-full flex items-center gap-2 px-3 py-2 text-[11px] hover:bg-indigo-50/60 transition-colors ${pageSize === "Auto-fit" ? "text-indigo-600 bg-indigo-50/50" : "text-gray-700"}`}
                        >
                          <Printer className="w-3 h-3 text-indigo-400 shrink-0" />
                          <div className="flex-1 text-left">
                            <span style={{ fontWeight: 600 }}>Auto-fit</span>
                            <span className="ml-1 text-[9px] text-gray-400">Fit to print (A4)</span>
                          </div>
                          {pageSize === "Auto-fit" && <Check className="w-3 h-3 text-indigo-500" />}
                        </button>
                        <div className="border-t border-gray-100 my-1.5" />
                        <div className="px-3 pb-1.5">
                          <span className="text-[10px] text-gray-400 uppercase tracking-wider" style={{ fontWeight: 600 }}>Page Size</span>
                        </div>
                        {(["A4", "Letter", "Legal", "Infinite"] as PageSize[]).map((size) => (
                          <button
                            key={size}
                            onClick={() => { setPageSize(size); setAutoFitZoom(false); if (size === "Infinite") setPageOrientation("Portrait"); toast.info(`Page size: ${size}`); setShowPageLayoutMenu(false); }}
                            className={`w-full flex items-center justify-between px-3 py-1.5 text-[11px] hover:bg-gray-50 transition-colors ${pageSize === size ? "text-indigo-600 bg-indigo-50/50" : "text-gray-700"}`}
                          >
                            <div className="flex items-center gap-1">
                              <span style={{ fontWeight: pageSize === size ? 600 : 400 }}>{size}</span>
                              {size === suggestedLayout.size && pageSize !== size && <span className="text-[8px] px-1 py-0.5 rounded bg-amber-50 text-amber-600" style={{ fontWeight: 500 }}>Suggested</span>}
                            </div>
                            <span className="text-[9px] text-gray-400">
                              {size === "A4" ? "210×297mm" : size === "Letter" ? "8.5×11in" : size === "Legal" ? "8.5×14in" : "No bounds"}
                            </span>
                          </button>
                        ))}
                        {pageSize !== "Infinite" && pageSize !== "Auto-fit" && (
                          <div>
                            <div className="border-t border-gray-100 my-1.5" />
                            <div className="px-3 pb-1.5">
                              <span className="text-[10px] text-gray-400 uppercase tracking-wider" style={{ fontWeight: 600 }}>Orientation</span>
                            </div>
                            {(["Portrait", "Landscape"] as PageOrientation[]).map((orient) => (
                              <button
                                key={orient}
                                onClick={() => { setPageOrientation(orient); toast.info(`Orientation: ${orient}`); setShowPageLayoutMenu(false); }}
                                className={`w-full flex items-center gap-2 px-3 py-1.5 text-[11px] hover:bg-gray-50 transition-colors ${pageOrientation === orient ? "text-indigo-600 bg-indigo-50/50" : "text-gray-700"}`}
                              >
                                <div className={`border border-current rounded-sm ${orient === "Portrait" ? "w-2.5 h-3.5" : "w-3.5 h-2.5"}`} />
                                <span style={{ fontWeight: pageOrientation === orient ? 600 : 400 }}>{orient}</span>
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
                <div className="w-px h-4 bg-gray-200 mx-0.5" />
                {/* Fullscreen */}
                <button onClick={() => { setEditorFullScreen(!editorFullScreen); if (!editorFullScreen) setSidebarCollapsed(true); toast.info(editorFullScreen ? "Exited full screen" : "Full screen mode"); }} className="p-1 hover:bg-gray-100 rounded-lg">
                  {editorFullScreen ? <Minimize2 className="w-3.5 h-3.5 text-gray-500" /> : <Maximize2 className="w-3.5 h-3.5 text-gray-500" />}
                </button>
                {/* Preview */}
                <button onClick={() => { setPreviewMode(!previewMode); toast.info(previewMode ? "Back to editor" : "PDF Preview"); }} className={`p-1 rounded-lg ${previewMode ? "bg-indigo-50" : "hover:bg-gray-100"}`}>
                  <Eye className={`w-3.5 h-3.5 ${previewMode ? "text-indigo-500" : "text-gray-500"}`} />
                </button>
              </div>
            </div>
            {/* Mobile expanded toolbar — additional formatting options */}
            {mobileToolbarExpanded && (
              <div className="h-9 flex items-center px-2 gap-1.5 border-t border-gray-100 overflow-x-auto">
                <div className="flex items-center gap-1.5 bg-gray-50 rounded-lg px-2 h-6 flex-1 min-w-0">
                  <Search className="w-3 h-3 text-gray-400 shrink-0" />
                  <input type="text" placeholder="Search in doc..." value={searchInDoc} onChange={(e) => setSearchInDoc(e.target.value)} className="bg-transparent text-[11px] outline-none flex-1 min-w-0 placeholder-gray-400" />
                </div>
                {lineItemsMode === "spreadsheet" && (
                  <div className="flex items-center gap-0.5 shrink-0">
                    <ToolbarBtn active={(spreadsheetRef.current?.getFrozenRows() || 0) > 0 || (spreadsheetRef.current?.getFrozenCols() || 0) > 0} onClick={() => {
                      const hasFreeze = (spreadsheetRef.current?.getFrozenRows() || 0) > 0 || (spreadsheetRef.current?.getFrozenCols() || 0) > 0;
                      if (hasFreeze) { spreadsheetRef.current?.setFrozenRows(0); spreadsheetRef.current?.setFrozenCols(0); toast.info("Unfroze all"); }
                      else { spreadsheetRef.current?.setFrozenRows(1); toast.success("Froze top row"); }
                    }}>
                      <Snowflake className="w-3 h-3" />
                    </ToolbarBtn>
                    <ToolbarBtn active={false} onClick={() => {
                      const data = spreadsheetRef.current?.getSelectedChartData();
                      if (data && data.series.length > 0) { setChartData(data); setShowChartModal(true); }
                      else { toast.info("Select data range first"); }
                    }}>
                      <BarChart3 className="w-3 h-3" />
                    </ToolbarBtn>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* ═══ MOBILE TAP-TO-PLACE FIELD BAR ═══ */}
        {isMobile && !previewMode && (
          <div className="lg:hidden bg-white border-b border-gray-200 shrink-0">
            <div className="flex items-center gap-1 px-2 py-1.5 overflow-x-auto">
              <span className="text-[9px] text-gray-400 uppercase tracking-wider shrink-0 mr-1" style={{ fontWeight: 600 }}>Insert:</span>
              {mobileFieldTypes.map((ft) => {
                const Icon = ft.icon;
                const isArmed = armedField === ft.label;
                return (
                  <button
                    key={ft.label}
                    onClick={() => setArmedField(isArmed ? null : ft.label)}
                    className={`shrink-0 flex items-center gap-1 px-2.5 py-1.5 rounded-full text-[10px] transition-all ${
                      isArmed
                        ? "bg-indigo-600 text-white shadow-sm"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    }`}
                    style={{ fontWeight: 500 }}
                  >
                    <Icon className="w-3 h-3" />
                    {ft.label}
                  </button>
                );
              })}
            </div>
            {armedField && (
              <div className="px-3 py-1.5 bg-indigo-50 border-t border-indigo-100 flex items-center gap-2">
                <Crosshair className="w-3.5 h-3.5 text-indigo-500 animate-pulse" />
                <span className="text-[10px] text-indigo-700" style={{ fontWeight: 500 }}>Tap a section on the canvas to place "{armedField}"</span>
                <button onClick={() => setArmedField(null)} className="ml-auto p-0.5 hover:bg-indigo-100 rounded">
                  <X className="w-3 h-3 text-indigo-500" />
                </button>
              </div>
            )}
          </div>
        )}

        {/* ═══ SIGNING STATUS BANNER ═══ */}
        {signingRequest && signingProgress && (
          <div className={`flex items-center gap-2 px-3 lg:px-4 py-1.5 border-b border-gray-200 shrink-0 ${
            signingRequest.status === "completed" ? "bg-emerald-50" :
            signingRequest.status === "in_progress" ? "bg-blue-50" :
            signingRequest.status === "awaiting" ? "bg-amber-50" :
            signingRequest.status === "expired" ? "bg-gray-50" : "bg-red-50"
          }`}>
            <PenLine className={`w-3.5 h-3.5 shrink-0 ${signingStatusColors[signingRequest.status].text}`} />
            <div className="flex-1 min-w-0 flex items-center gap-2 flex-wrap">
              <span className={`text-[11px] ${signingStatusColors[signingRequest.status].text}`} style={{ fontWeight: 600 }}>
                Signing: {signingStatusLabels[signingRequest.status]}
              </span>
              <span className="text-[10px] text-gray-500">
                {signingRequest.requestId} &middot; {signingProgress.label}
              </span>
              {/* Mini signer chips */}
              <div className="hidden sm:flex items-center gap-1">
                {signingProgress.signers.map((s) => (
                  <span
                    key={s.name}
                    className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[9px] ${
                      s.status === "signed" ? "bg-emerald-100 text-emerald-700" :
                      s.status === "viewed" || s.status === "started" ? "bg-blue-100 text-blue-700" :
                      "bg-gray-100 text-gray-600"
                    }`}
                    style={{ fontWeight: 500 }}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${
                      s.status === "signed" ? "bg-emerald-500" :
                      s.status === "viewed" || s.status === "started" ? "bg-blue-500" :
                      "bg-gray-400"
                    }`} />
                    {s.name.split(" ")[0]}
                  </span>
                ))}
              </div>
            </div>
            <button
              onClick={() => navigate(`/signing/${signingRequest.id}`)}
              className={`shrink-0 text-[10px] px-2.5 py-1 rounded-lg transition-colors ${signingStatusColors[signingRequest.status].text} hover:bg-white/60`}
              style={{ fontWeight: 600 }}
            >
              View Request
            </button>
          </div>
        )}

        {/* ═══ MAIN BODY ═══ */}
        {editorMode === "canvas" ? (
          <div className="flex-1 min-h-0 flex flex-col">
            {/* Canvas mode hint banner */}
            {showCanvasHint && (
              <div className="mx-4 mt-2 mb-0 flex items-center gap-3 px-3.5 py-2 bg-indigo-50 border border-indigo-200 rounded-lg animate-in fade-in slide-in-from-top-2 duration-300">
                <LayoutDashboard className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                <p className="flex-1 text-[11px] text-indigo-700">
                  You're in <span style={{ fontWeight: 600 }}>Canvas Mode</span> — a free-form workspace. Switch back anytime using the <span style={{ fontWeight: 500 }}>Structured</span> toggle above.
                </p>
                <button
                  onClick={() => { handleSetEditorMode("structured"); setShowCanvasHint(false); }}
                  className="shrink-0 text-[10px] text-indigo-600 hover:text-indigo-800 px-2 py-0.5 rounded hover:bg-indigo-100 transition-colors"
                  style={{ fontWeight: 500 }}
                >
                  Switch to Structured
                </button>
                <button
                  onClick={() => { setShowCanvasHint(false); try { localStorage.setItem("doclate-canvas-hint-dismissed", "true"); } catch (_e) { /* ignore */ } }}
                  className="shrink-0 text-[10px] text-indigo-400 hover:text-indigo-600 px-1.5 py-0.5 rounded hover:bg-indigo-100 transition-colors"
                >
                  Don't show again
                </button>
                <button
                  onClick={() => setShowCanvasHint(false)}
                  className="shrink-0 p-0.5 text-indigo-400 hover:text-indigo-600 rounded hover:bg-indigo-100 transition-colors"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            )}
            <div className="flex-1 min-h-0">
            <CanvasMode
              docId={effectiveDocId}
              docType={docType}
              structure={structure.map((s) => ({ id: s.id, label: s.label, children: s.children?.map((c) => ({ id: c.id, label: c.label })) }))}
              canvasData={canvasData as CanvasModeProps_t}
              onSwitchToStructured={(_blocks) => { handleSetEditorMode("structured"); }}
              onOpenPrintBuilder={(canvasBlocks) => { setPrintBuilderBlocks(canvasBlocks); setShowPrintBuilder(true); }}
              signingRequest={signingRequest}
            />
            </div>
          </div>
        ) : (
        <div className="flex flex-1 min-h-0">

          {/* ═══ LEFT PANEL ═══ */}
          {leftPanelOpen ? (
            <div className="bg-white border-r border-gray-200 flex flex-col shrink-0 hidden lg:flex transition-all duration-300 ease-in-out overflow-hidden" style={{ width: 250 }}>
              {/* Template type indicator + page thumbnails */}
              <div className="px-3 pt-3 pb-2 border-b border-gray-100">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded bg-indigo-100 flex items-center justify-center">
                      <FileText className="w-3 h-3 text-indigo-600" />
                    </div>
                    <span className="text-[11px] text-indigo-700 whitespace-nowrap" style={{ fontWeight: 600 }}>{docType}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] text-gray-400 whitespace-nowrap" style={{ fontWeight: 500 }}>
                      {currentPage}/{totalPages}
                    </span>
                    <button
                      onClick={() => setLeftPanelOpen(false)}
                      className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
                      title="Collapse panel"
                    >
                      <PanelLeftClose className="w-3.5 h-3.5 text-gray-400" />
                    </button>
                  </div>
                </div>
                <div className="flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Doclate pages">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => {
                    const isActive = p === currentPage;
                    const isLand = pageOrientation === "Landscape" && pageSize !== "Infinite";
                    return (
                      <button
                        key={p}
                        role="tab"
                        aria-selected={isActive}
                        aria-label={`Page ${p}`}
                        onClick={() => scrollToPage(p)}
                        className={`shrink-0 rounded-lg overflow-hidden transition-all ${isLand ? "w-[64px]" : "w-[52px]"} ${isActive ? "ring-2 ring-indigo-500 shadow-sm shadow-indigo-100" : "ring-1 ring-gray-200 hover:ring-indigo-300 hover:shadow-sm"}`}
                      >
                        <div className={`w-full bg-gray-50 flex items-center justify-center relative transition-all ${isLand ? "aspect-[4/3]" : "aspect-[3/4]"}`}>
                          <div className={`bg-white border border-gray-100 rounded-sm flex flex-col items-center justify-start pt-2 gap-[3px] px-1 transition-all ${isLand ? "w-[48px] h-[36px]" : "w-[36px] h-[48px]"}`}>
                            <div className="w-full h-[3px] rounded-full bg-gray-200" />
                            <div className="w-[80%] h-[2px] rounded-full bg-gray-100" />
                            <div className="w-full h-[2px] rounded-full bg-gray-100" />
                            <div className="w-[60%] h-[2px] rounded-full bg-gray-100 self-start" />
                            {p === 1 && <div className="w-full h-[6px] rounded-sm bg-indigo-50 border border-indigo-100 mt-0.5" />}
                          </div>
                          {isActive && (
                            <div className="absolute inset-0 bg-indigo-500/[0.04] pointer-events-none" />
                          )}
                        </div>
                        <div className={`text-[9px] text-center py-0.5 transition-colors ${isActive ? "text-indigo-600" : "text-gray-400"}`} style={{ fontWeight: isActive ? 600 : 400 }}>{p}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Structure tree (DnD) */}
              <div className="flex-1 overflow-y-auto">
                <div className="px-3 pt-3 pb-1 flex items-center justify-between">
                  <span className="text-[11px] text-gray-500 uppercase tracking-wider whitespace-nowrap" style={{ fontWeight: 600 }}>Structure</span>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={toggleAllExpand}
                      className="p-0.5 rounded hover:bg-gray-100 transition-colors"
                      title={allExpanded ? "Collapse All" : "Expand All"}
                    >
                      {allExpanded
                        ? <ChevronUp className="w-3.5 h-3.5 text-gray-400" />
                        : <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
                      }
                    </button>
                    {structureFilter && (
                      <button onClick={() => setStructureFilter("")} className="text-[10px] text-gray-400 hover:text-gray-600"><X className="w-3 h-3" /></button>
                    )}
                  </div>
                </div>
                <div className="px-3 mb-2">
                  <div className="flex items-center gap-1.5 bg-gray-50 rounded-lg px-2 h-7 border border-gray-200">
                    <Search className="w-3 h-3 text-gray-400" />
                    <input type="text" placeholder="Filter fields..." value={structureFilter} onChange={(e) => setStructureFilter(e.target.value)} className="bg-transparent text-[11px] outline-none flex-1 placeholder-gray-400" />
                  </div>
                </div>
                <div className="px-2 pb-4">
                  {filteredTree.map((node, index) => (
                    <DraggableStructureNode
                      key={node.id}
                      node={node}
                      index={index}
                      selected={selectedBlockId}
                      expanded={expandedSections}
                      onSelect={scrollToSection}
                      onToggle={toggleExpand}
                      filter={structureFilter}
                      onMove={moveSection}
                      onRemoveBlock={handleRemoveBlock}
                    />
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <button
              onClick={() => setLeftPanelOpen(true)}
              className="w-10 bg-[#f8fafc] border-r border-gray-200 hidden lg:flex flex-col items-center pt-4 hover:bg-gray-100 transition-colors shrink-0"
              title="Expand panel"
            >
              <PanelLeftOpen className="w-4 h-4 text-gray-400 mb-3" />
              <span className="text-[10px] text-gray-500 [writing-mode:vertical-lr]" style={{ fontWeight: 500 }}>Structure</span>
            </button>
          )}

          {/* ═══ CANVAS ═══ */}
          <div className={`flex-1 overflow-auto flex justify-center p-2 sm:p-4 lg:p-8 transition-colors duration-300 ${previewMode ? "bg-[#3a3a4a]" : "bg-[#eef0f4]"}`} ref={canvasRef}>
            <div className="w-full transition-all duration-300" style={{ maxWidth: canvasDims.maxWidth, transform: `scale(${autoFitZoom ? 1 : (isMobile ? Math.min(zoomLevel / 100, 1) : zoomLevel / 100)})`, transformOrigin: "top center" }}>

              {/* ── PDF PREVIEW HEADER ── */}
              {previewMode && (
                <div className="flex items-center justify-between px-1 mb-4">
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-gray-400" />
                    <span className="text-[12px] text-gray-300" style={{ fontWeight: 600 }}>{effectiveDoc?.title || "Doclate"}.pdf</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] text-gray-400" style={{ fontWeight: 500 }}>{pageLayoutLabel}</span>
                    <span className="text-[10px] text-gray-500">·</span>
                    <span className="text-[11px] text-gray-400" style={{ fontWeight: 500 }}>{dynamicTotalPages} {dynamicTotalPages === 1 ? "page" : "pages"}</span>
                  </div>
                </div>
              )}

              {/* Insert block (edit mode only) */}
              {!previewMode && (
                <div className="relative mb-3">
                  <button onClick={() => setShowBlockMenu(!showBlockMenu)} className="flex items-center gap-1.5 text-[11px] text-gray-400 hover:text-gray-700 transition-colors">
                    <Plus className="w-3.5 h-3.5" /> Insert block
                  </button>
                  {showBlockMenu && (
                    <div>
                      <div className="fixed inset-0 z-10" onClick={() => setShowBlockMenu(false)} />
                      <div className="absolute left-0 top-full mt-1 w-56 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-20 max-h-[300px] overflow-y-auto">
                        {blockTypes.map((b) => {
                          const Icon = b.icon;
                          return (
                            <button key={b.label} onClick={() => handleInsertBlock(b.label)} className="w-full flex items-center gap-2.5 px-3 py-2 text-[12px] text-gray-700 hover:bg-gray-50">
                              <Icon className="w-3.5 h-3.5 text-gray-400" />
                              {b.label}
                              <span className="ml-auto text-[10px] text-gray-400 font-mono">{b.shortcut}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Document canvas — dynamic per template */}
              <div
                ref={paperRef}
                data-page-container
                onClick={() => !previewMode && setFloatingToolbar(null)}
                className={`relative bg-white transition-all duration-300 ${previewMode ? "rounded-none shadow-none" : "rounded-lg shadow-sm border border-gray-200"} ${!previewMode && isInfiniteLayout ? "border-dashed border-gray-300" : ""} ${isLandscapeLayout ? "p-4 sm:p-6 lg:px-16 lg:py-10" : "p-4 sm:p-8 lg:p-16"} ${previewMode ? "pointer-events-none" : ""}`}
                style={{
                  minHeight: isMobile ? Math.min(canvasDims.minHeight, 600) : canvasDims.minHeight,
                }}
              >
                {/* Page size/orientation indicator (edit mode) */}
                {!previewMode && (
                  <div className="absolute top-2 left-3 flex items-center gap-1.5 text-[9px] text-gray-300 select-none pointer-events-none">
                    <div className={`border border-gray-300 rounded-[2px] ${isLandscapeLayout ? "w-4 h-3" : isInfiniteLayout ? "w-3 h-5 border-dashed" : "w-3 h-4"}`} />
                    <span>{pageLayoutLabel}</span>
                    {isAutoFitLayout && <span className="ml-1 text-indigo-400 flex items-center gap-0.5"><Printer className="w-2.5 h-2.5" />Print-ready</span>}
                  </div>
                )}
                {/* Preview page label */}
                {previewMode && (
                  <div className="absolute top-2 right-3 z-30 px-2 py-1 bg-indigo-500 text-white text-[9px] rounded" style={{ fontWeight: 600 }}>PDF PREVIEW</div>
                )}
                {previewMode && isAutoFitLayout && (
                  <div className="absolute top-2 left-3 z-30 flex items-center gap-1 px-2 py-1 bg-indigo-50 text-indigo-600 text-[9px] rounded border border-indigo-200" style={{ fontWeight: 600 }}>
                    <Printer className="w-3 h-3" /> A4 Print Layout
                  </div>
                )}
                {/* Infinite mode indicator */}
                {isInfiniteLayout && !previewMode && (
                  <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-gray-100/80 to-transparent flex items-end justify-center pb-1 pointer-events-none">
                    <span className="text-[9px] text-gray-400 flex items-center gap-1"><ArrowDown className="w-3 h-3" /> Infinite canvas — no page boundary</span>
                  </div>
                )}
                {!previewMode && <CollaborativeCursors />}

                {/* Selection overlay — DOM-measured ring around selected block */}
                {!previewMode && (
                  <SelectionOverlay
                    selectedBlockId={selectedBlockId}
                    pageContainerRef={paperRef as React.RefObject<HTMLElement>}
                    zoomLevel={zoomLevel}
                  />
                )}

                {/* Floating formatting toolbar */}
                {floatingToolbar && !previewMode && (() => {
                  const isSpreadsheetCell = spreadsheetFocused && lineItemsMode === "spreadsheet";
                  const ftBold = isSpreadsheetCell ? !!spreadsheetRef.current?.getActiveBold() : boldActive;
                  const ftItalic = isSpreadsheetCell ? !!spreadsheetRef.current?.getActiveItalic() : italicActive;
                  const ftAlign = isSpreadsheetCell ? (spreadsheetRef.current?.getActiveAlign() || "left") : alignActive;
                  return (
                  <div
                    ref={floatingToolbarRef}
                    className="absolute z-40 flex items-center gap-0.5 bg-gray-900 rounded-lg shadow-xl px-1.5 py-1 border border-gray-700"
                    style={{
                      left: floatingToolbar.x,
                      top: floatingToolbar.y,
                      transform: "translate(-50%, -100%)",
                    }}
                  >
                    <button onClick={() => { if (isSpreadsheetCell) { spreadsheetRef.current?.toggleBold(); } else { setBoldActive(!boldActive); } }} className={`p-1.5 rounded transition-colors ${ftBold ? "bg-gray-700 text-white" : "text-gray-400 hover:text-white hover:bg-gray-800"}`}>
                      <Bold className="w-3.5 h-3.5" />
                    </button>
                    <button onClick={() => { if (isSpreadsheetCell) { spreadsheetRef.current?.toggleItalic(); } else { setItalicActive(!italicActive); } }} className={`p-1.5 rounded transition-colors ${ftItalic ? "bg-gray-700 text-white" : "text-gray-400 hover:text-white hover:bg-gray-800"}`}>
                      <Italic className="w-3.5 h-3.5" />
                    </button>
                    {!isSpreadsheetCell && (
                      <button onClick={() => setUnderlineActive(!underlineActive)} className={`p-1.5 rounded transition-colors ${underlineActive ? "bg-gray-700 text-white" : "text-gray-400 hover:text-white hover:bg-gray-800"}`}>
                        <Underline className="w-3.5 h-3.5" />
                      </button>
                    )}
                    <div className="w-px h-4 bg-gray-700 mx-0.5" />
                    <button onClick={() => { if (isSpreadsheetCell) { spreadsheetRef.current?.setAlign("left"); } else { setAlignActive("left"); } }} className={`p-1.5 rounded transition-colors ${ftAlign === "left" ? "bg-gray-700 text-white" : "text-gray-400 hover:text-white hover:bg-gray-800"}`}>
                      <AlignLeft className="w-3.5 h-3.5" />
                    </button>
                    <button onClick={() => { if (isSpreadsheetCell) { spreadsheetRef.current?.setAlign("center"); } else { setAlignActive("center"); } }} className={`p-1.5 rounded transition-colors ${ftAlign === "center" ? "bg-gray-700 text-white" : "text-gray-400 hover:text-white hover:bg-gray-800"}`}>
                      <AlignCenter className="w-3.5 h-3.5" />
                    </button>
                    <button onClick={() => { if (isSpreadsheetCell) { spreadsheetRef.current?.setAlign("right"); } else { setAlignActive("right"); } }} className={`p-1.5 rounded transition-colors ${ftAlign === "right" ? "bg-gray-700 text-white" : "text-gray-400 hover:text-white hover:bg-gray-800"}`}>
                      <AlignRight className="w-3.5 h-3.5" />
                    </button>
                    {!isSpreadsheetCell && (
                      <div className="flex items-center">
                        <div className="w-px h-4 bg-gray-700 mx-0.5" />
                        <button onClick={() => toast.info("Link added")} className="p-1.5 rounded text-gray-400 hover:text-white hover:bg-gray-800 transition-colors">
                          <Link className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                    {isSpreadsheetCell && (
                      <div className="flex items-center">
                        <div className="w-px h-4 bg-gray-700 mx-0.5" />
                        <span className="text-[8px] text-indigo-400 px-1.5 select-none" style={{ fontWeight: 500 }}>CELL</span>
                      </div>
                    )}
                    {/* Arrow nub */}
                    <div className="absolute left-1/2 -translate-x-1/2 -bottom-1 w-2 h-2 bg-gray-900 rotate-45 border-r border-b border-gray-700" />
                  </div>
                  );
                })()}

                {/* ── Measured content wrapper ── */}
                <div ref={contentRef}>

                {/* Blank doc empty state in structured mode */}
                {docType === "Blank" && structure.length === 0 && (
                  <div className="flex flex-col items-center justify-center py-16 text-center">
                    <div className="w-16 h-16 bg-indigo-50 rounded-2xl flex items-center justify-center mb-4">
                      <LayoutDashboard className="w-7 h-7 text-indigo-400" />
                    </div>
                    <p className="text-[15px] text-gray-900 mb-1" style={{ fontWeight: 600 }}>Blank Doclate</p>
                    <p className="text-[12px] text-gray-500 max-w-[320px] mb-5">
                      This is a blank Doclate with no template structure. Use Canvas Mode for a free-form workspace, or add blocks from the palette.
                    </p>
                    <div className="flex items-center gap-2">
                      <Button size="sm" className="text-[12px] bg-indigo-600 hover:bg-indigo-700" onClick={() => handleSetEditorMode("canvas")}>
                        <LayoutDashboard className="w-3.5 h-3.5" /> Switch to Canvas
                      </Button>
                      <Button variant="outline" size="sm" className="text-[12px]" onClick={() => setShowBlockMenu(true)}>
                        <Plus className="w-3.5 h-3.5" /> Add Block
                      </Button>
                    </div>
                  </div>
                )}

                {/* ── Tax Invoice: canonical block IDs via TaxInvoice component ── */}
                {docType === "Tax Invoice" && (
                  <TaxInvoice
                    canvasData={canvasData}
                    selectedBlockId={selectedBlockId}
                    onSelectBlock={(id) => { setSelectedBlockId(id); if (armedField) handleTapToPlace(id); }}
                    enabledBlocks={enabledBlocks}
                    getAddedBlocksForSection={getAddedBlocksForSection}
                    onRemoveBlock={handleRemoveBlock}
                    previewMode={previewMode}
                    isLandscapeLayout={isLandscapeLayout}
                    lineItemsMode={lineItemsMode}
                    onSetLineItemsMode={setLineItemsMode}
                    spreadsheetRef={spreadsheetRef}
                    spreadsheetExpanded={spreadsheetExpanded}
                    onToggleSpreadsheetExpand={() => setSpreadsheetExpanded(!spreadsheetExpanded)}
                    spreadsheetBlockHeight={spreadsheetBlockHeight}
                    onSpreadsheetHeightChange={setSpreadsheetBlockHeight}
                    showSpreadsheetExport={showSpreadsheetExport}
                    onSetShowSpreadsheetExport={setShowSpreadsheetExport}
                    onFieldClick={handleFieldClick}
                    onSpreadsheetFocus={(rect) => {
                      setSpreadsheetFocused(true);
                      const paperEl = paperRef.current;
                      if (!paperEl) return;
                      const paperRect = paperEl.getBoundingClientRect();
                      setFloatingToolbar({
                        x: rect.left - paperRect.left + rect.width / 2,
                        y: rect.top - paperRect.top - 8,
                        fieldId: "spreadsheet-cell",
                      });
                    }}
                    armedField={armedField}
                    onTapToPlace={handleTapToPlace}
                    signingRequest={signingRequest}
                    signingProgress={signingProgress}
                    signingStatusLabels={signingStatusLabels}
                    signingStatusColors={signingStatusColors}
                    signerStatusLabels={signerStatusLabels}
                    onNavigate={navigate}
                    docId={effectiveDoc?.docId || effectiveDocId}
                  />
                )}

                {/* ── Other templates: inline rendering ── */}
                {docType !== "Tax Invoice" && (<>

                {/* Special notices */}
                {canvasData.specialNotices && canvasData.specialNotices.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {canvasData.specialNotices.map((notice, i) => (
                      <span key={i} className="text-[10px] px-2.5 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200" style={{ fontWeight: 500 }}>{notice}</span>
                    ))}
                  </div>
                )}

                {/* Company Header */}
                {structure.some((s) => s.id === "company-header") && (
                <CanvasSection id="company-header" selected={selectedBlockId} onSelect={(id) => { setSelectedBlockId(id); if (armedField) handleTapToPlace(id); }}>
                  {!previewMode && <CollaborativeHighlight section="Company Header" editorName="Ravi K." color="#10b981" />}
                  <div className="flex items-start justify-between cursor-text" onClick={(e) => handleFieldClick(e, "company-header")}>
                    <div>
                      <h1 className="text-[20px] text-gray-900" style={{ fontWeight: 700 }}>{canvasData.companyName}</h1>
                      <p className="text-[11px] text-gray-500 mt-0.5">{canvasData.companyGSTIN}</p>
                      <p className="text-[11px] text-gray-500">{canvasData.companyAddress}</p>
                      <p className="text-[11px] text-gray-500">{canvasData.companyContact}</p>
                    </div>
                    <div className="flex flex-col items-end gap-1.5">
                      <div className="w-12 h-12 bg-indigo-50 rounded-full flex items-center justify-center shrink-0">
                        <FileText className="w-5 h-5 text-indigo-500" />
                      </div>
                      <span className="text-[9px] text-indigo-600 tracking-wider" style={{ fontWeight: 700 }}>{canvasData.headerAccentLabel}</span>
                    </div>
                  </div>
                  <div className="border-b-2 border-indigo-500 mt-4" />
                  <AddedBlocksPreview blocks={getAddedBlocksForSection("company-header")} onRemove={handleRemoveBlock} sectionId="company-header" />
                </CanvasSection>
                )}

                {/* Document details grid */}
                {structure.some((s) => s.id === "invoice-details") && (
                <CanvasSection id="invoice-details" selected={selectedBlockId} onSelect={(id) => { setSelectedBlockId(id); if (armedField) handleTapToPlace(id); }} className="mt-6">
                  <div className={`grid ${gridColsClass} gap-3 lg:gap-4 text-[12px]`}>
                    <FieldCell label={canvasData.documentNumberLabel} value={canvasData.documentNumberValue} onClick={(e) => handleFieldClick(e, "doc-number")} />
                    <FieldCell label={canvasData.documentDateLabel} value={canvasData.documentDateValue} trailing={<Calendar className="w-3 h-3 text-gray-400" />} onClick={(e) => handleFieldClick(e, "doc-date")} />
                    {canvasData.extraHeaderFields.map((f) => (
                      <FieldCell key={f.label} label={f.label} value={f.value} onClick={(e) => handleFieldClick(e, `field-${f.label}`)} />
                    ))}
                  </div>
                  <AddedBlocksPreview blocks={getAddedBlocksForSection("invoice-details")} onRemove={handleRemoveBlock} sectionId="invoice-details" />
                </CanvasSection>
                )}

                {/* Original Invoice Reference (Credit/Debit Note) */}
                {structure.some((s) => s.id === "original-invoice") && (
                  <CanvasSection id="original-invoice" selected={selectedBlockId} onSelect={(id) => { setSelectedBlockId(id); if (armedField) handleTapToPlace(id); }} className="mt-6">
                    <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-3" style={{ fontWeight: 600 }}>Original Invoice Reference</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 lg:gap-4 text-[12px]">
                      {(sectionProperties["original-invoice"] || []).map((f) => (
                        <FieldCell key={f.label} label={f.label} value={f.value} />
                      ))}
                    </div>
                    <AddedBlocksPreview blocks={getAddedBlocksForSection("original-invoice")} onRemove={handleRemoveBlock} sectionId="original-invoice" />
                  </CanvasSection>
                )}

                {/* RCM Details (Self Invoice) */}
                {structure.some((s) => s.id === "rcm-details") && (
                  <CanvasSection id="rcm-details" selected={selectedBlockId} onSelect={(id) => { setSelectedBlockId(id); if (armedField) handleTapToPlace(id); }} className="mt-6">
                    <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-3" style={{ fontWeight: 600 }}>Reverse Charge Details</p>
                    <div className={`grid ${gridColsClass} gap-3 lg:gap-4 text-[12px]`}>
                      {(sectionProperties["rcm-details"] || []).map((f) => (
                        <FieldCell key={f.label} label={f.label} value={f.value} />
                      ))}
                    </div>
                    <AddedBlocksPreview blocks={getAddedBlocksForSection("rcm-details")} onRemove={handleRemoveBlock} sectionId="rcm-details" />
                  </CanvasSection>
                )}

                {/* Party Details */}
                {structure.some((s) => s.id === "party-details") && (
                <CanvasSection id="party-details" selected={selectedBlockId} onSelect={(id) => { setSelectedBlockId(id); if (armedField) handleTapToPlace(id); }} className="mt-6">
                  <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-3" style={{ fontWeight: 600 }}>{canvasData.partyLabel}</p>
                  <div className={`grid ${gridColsClass} gap-3 lg:gap-4 text-[12px]`}>
                    {canvasData.partyFields.map((f) => (
                      <FieldCell key={f.label} label={f.label} value={f.value} onClick={(e) => handleFieldClick(e, `party-${f.label}`)} />
                    ))}
                  </div>
                  <div className={`grid ${canvasData.showShippingAddress ? gridCols2Class : "grid-cols-1"} gap-3 lg:gap-4 mt-4 text-[12px]`}>
                    <div>
                      <p className="text-[10px] text-gray-500 mb-1" style={{ fontWeight: 500 }}>Billing Address:</p>
                      <div className="flex items-start gap-2">
                        <p className="text-gray-700 flex-1">{canvasData.partyBillingAddress}</p>
                        <button className="p-1 hover:bg-gray-100 rounded shrink-0"><Pencil className="w-3 h-3 text-gray-400" /></button>
                      </div>
                    </div>
                    {canvasData.showShippingAddress && (
                      <div>
                        <p className="text-[10px] text-gray-500 mb-1" style={{ fontWeight: 500 }}>Shipping Address *:</p>
                        <div className="flex items-start gap-2">
                          <p className="text-gray-700 flex-1">{canvasData.partyShippingAddress}</p>
                          <button className="p-1 hover:bg-gray-100 rounded shrink-0"><Pencil className="w-3 h-3 text-gray-400" /></button>
                        </div>
                        <label className="flex items-center gap-1.5 mt-1.5">
                          <input type="checkbox" defaultChecked className="rounded border-gray-300 text-indigo-500 w-3.5 h-3.5" />
                          <span className="text-[10px] text-gray-500">Same as Billing Address</span>
                        </label>
                      </div>
                    )}
                  </div>
                  <AddedBlocksPreview blocks={getAddedBlocksForSection("party-details")} onRemove={handleRemoveBlock} sectionId="party-details" />
                </CanvasSection>
                )}

                {/* Delivery Details (PO) */}
                {structure.some((s) => s.id === "delivery-details") && (
                  <CanvasSection id="delivery-details" selected={selectedBlockId} onSelect={(id) => { setSelectedBlockId(id); if (armedField) handleTapToPlace(id); }} className="mt-6">
                    <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-3" style={{ fontWeight: 600 }}>Delivery Details</p>
                    <div className={`grid ${gridColsClass} gap-3 lg:gap-4 text-[12px]`}>
                      {(sectionProperties["delivery-details"] || []).map((f) => (
                        <FieldCell key={f.label} label={f.label} value={f.value} />
                      ))}
                    </div>
                    <AddedBlocksPreview blocks={getAddedBlocksForSection("delivery-details")} onRemove={handleRemoveBlock} sectionId="delivery-details" />
                  </CanvasSection>
                )}

                {/* Line Items Table */}
                {structure.some((s) => s.id === "line-items") && (
                <CanvasSection id="line-items" selected={selectedBlockId} onSelect={(id) => { setSelectedBlockId(id); if (armedField) handleTapToPlace(id); }} className="mt-6">
                  {!previewMode && <CollaborativeHighlight section="Line Items" editorName="Arjun M." color="#3b82f6" />}
                  {/* View toggle: Table vs Spreadsheet + Import/Export */}
                  <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
                    <p className="text-[10px] text-gray-500 uppercase tracking-wider" style={{ fontWeight: 600 }}>Line Items</p>
                    <div className="flex items-center gap-2">
                      {/* Import / Export (visible when spreadsheet mode) */}
                      {lineItemsMode === "spreadsheet" && (
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => spreadsheetRef.current?.importData()}
                            className="flex items-center gap-1 px-2 py-1 rounded-md text-[10px] text-gray-500 hover:bg-gray-100 hover:text-gray-700 transition-colors border border-gray-200"
                            title="Import CSV/TSV/JSON"
                          >
                            <ArrowUp className="w-3 h-3" /> Import
                          </button>
                          <div className="relative">
                            <button
                              onClick={() => setShowSpreadsheetExport(!showSpreadsheetExport)}
                              className="flex items-center gap-1 px-2 py-1 rounded-md text-[10px] text-gray-500 hover:bg-gray-100 hover:text-gray-700 transition-colors border border-gray-200"
                              title="Export"
                            >
                              <Download className="w-3 h-3" /> Export <ChevronDown className="w-2.5 h-2.5" />
                            </button>
                            {showSpreadsheetExport && (
                              <div className="absolute right-0 top-full mt-1 w-44 bg-white rounded-lg shadow-xl border border-gray-200 py-1 z-30">
                                <div className="fixed inset-0 z-[-1]" onClick={() => setShowSpreadsheetExport(false)} />
                                <button onClick={() => { spreadsheetRef.current?.exportAs("csv"); setShowSpreadsheetExport(false); }} className="w-full flex items-center gap-2 px-3 py-1.5 text-[11px] text-gray-700 hover:bg-gray-50">
                                  <Download className="w-3 h-3 text-gray-400" /> Export as CSV
                                </button>
                                <button onClick={() => { spreadsheetRef.current?.exportAs("tsv"); setShowSpreadsheetExport(false); }} className="w-full flex items-center gap-2 px-3 py-1.5 text-[11px] text-gray-700 hover:bg-gray-50">
                                  <Download className="w-3 h-3 text-gray-400" /> Export as TSV
                                </button>
                                <button onClick={() => { spreadsheetRef.current?.exportAs("json"); setShowSpreadsheetExport(false); }} className="w-full flex items-center gap-2 px-3 py-1.5 text-[11px] text-gray-700 hover:bg-gray-50">
                                  <Download className="w-3 h-3 text-gray-400" /> Export as JSON
                                </button>
                                <button onClick={() => { spreadsheetRef.current?.exportAs("xlsx-csv"); setShowSpreadsheetExport(false); }} className="w-full flex items-center gap-2 px-3 py-1.5 text-[11px] text-gray-700 hover:bg-gray-50">
                                  <Download className="w-3 h-3 text-gray-400" /> Excel-compatible CSV
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                      {/* Toggle */}
                      <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-0.5">
                        <button
                          onClick={() => setLineItemsMode("table")}
                          className={`px-2.5 py-1 rounded-md text-[10px] transition-all ${lineItemsMode === "table" ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-700"}`}
                          style={{ fontWeight: 500 }}
                        >
                          <span className="flex items-center gap-1"><Table className="w-3 h-3" /> Table</span>
                        </button>
                        <button
                          onClick={() => setLineItemsMode("spreadsheet")}
                          className={`px-2.5 py-1 rounded-md text-[10px] transition-all ${lineItemsMode === "spreadsheet" ? "bg-white text-indigo-600 shadow-sm" : "text-gray-500 hover:text-gray-700"}`}
                          style={{ fontWeight: 500 }}
                        >
                          <span className="flex items-center gap-1"><Layers className="w-3 h-3" /> Spreadsheet</span>
                        </button>
                      </div>
                    </div>
                  </div>
                  {lineItemsMode === "spreadsheet" ? (
                    <SpreadsheetBlock
                      ref={spreadsheetRef}
                      id={`sheet-${effectiveDoc?.id || "new"}`}
                      title={`${docType} — Line Items`}
                      expanded={spreadsheetExpanded}
                      onToggleExpand={() => setSpreadsheetExpanded(!spreadsheetExpanded)}
                      blockHeight={spreadsheetBlockHeight}
                      onBlockHeightChange={setSpreadsheetBlockHeight}
                      onCellSelect={(info) => {
                        setSpreadsheetFocused(true);
                        const paperEl = paperRef.current;
                        if (!paperEl) return;
                        const paperRect = paperEl.getBoundingClientRect();
                        setFloatingToolbar({
                          x: info.rect.left - paperRect.left + info.rect.width / 2,
                          y: info.rect.top - paperRect.top - 8,
                          fieldId: `spreadsheet-cell-${info.cellKey}`,
                        });
                      }}
                    />
                  ) : (
                    (() => {
                      const lineAddedBlocks = getAddedBlocksForSection("line-items");
                      const tableColumnBlocks = lineAddedBlocks.filter((b) => b.placement === "table-column");
                      const fieldBlocks = lineAddedBlocks.filter((b) => b.placement !== "table-column");
                      const totalColCount = canvasData.lineItemColumns.length + tableColumnBlocks.length;
                      return (
                        <div>
                          <div className="overflow-x-auto -mx-1 px-1">
                            <table className={`w-full text-[11px] ${tableMinWidth}`}>
                              <thead>
                                <tr className="border-b border-gray-300">
                                  {canvasData.lineItemColumns.flatMap((col, ci) => {
                                    const isLast = ci === canvasData.lineItemColumns.length - 1;
                                    const cells: React.ReactNode[] = [];
                                    if (isLast) {
                                      tableColumnBlocks.forEach((tb) => {
                                        cells.push(
                                          <th key={tb.id} className="py-2 text-[10px] text-right group/colhdr relative" style={{ fontWeight: 600 }}>
                                            <span className="text-indigo-600">{tb.label}</span>
                                            <span className="absolute -top-1 -right-0.5 text-[7px] bg-indigo-500 text-white px-1 rounded-sm" style={{ fontWeight: 700 }}>NEW</span>
                                            <button
                                              onClick={(e) => { e.stopPropagation(); handleRemoveBlock(tb.id, "line-items"); }}
                                              className="absolute -top-1.5 -left-0.5 w-3.5 h-3.5 bg-red-500 text-white rounded-full items-center justify-center opacity-0 group-hover/colhdr:opacity-100 transition-opacity hidden sm:flex"
                                            >
                                              <X className="w-2 h-2" />
                                            </button>
                                          </th>
                                        );
                                      });
                                    }
                                    cells.push(
                                      <th key={col} className={`py-2 text-[10px] text-gray-500 ${col === "#" ? "text-left w-6" : col === "Description" || col === "Desc" ? "text-left" : ["Qty.", "Rate", "Taxable Amt", "GST %", "Total", "Amount", "Original Amt", "Adjustment", "Revised Amt", "Additional Amt"].includes(col) ? "text-right" : "text-left"}`} style={{ fontWeight: 600 }}>{col}</th>
                                    );
                                    return cells;
                                  })}
                                </tr>
                              </thead>
                              <tbody>
                                {canvasData.lineItems.map((item, i) => (
                                  <tr key={i} className="border-b border-gray-100 group" onClick={(e) => handleFieldClick(e, `line-item-${i}`)}>
                                    <td className="py-2 text-gray-400">{i + 1}</td>
                                    <td className="py-2 text-gray-900">
                                      <div className="flex items-center gap-1">
                                        <GripVertical className="w-3 h-3 text-gray-300 opacity-0 group-hover:opacity-100" />
                                        {item.desc}
                                      </div>
                                    </td>
                                    <td className="py-2 text-gray-600">{item.hsn}</td>
                                    <td className="py-2 text-gray-600 text-right">{item.qty}</td>
                                    {canvasData.showTaxColumns && [
                                      <td key="rate" className="py-2 text-gray-600 text-right">{item.rate.startsWith("₹") ? item.rate : `₹${item.rate}`}</td>,
                                      <td key="taxable" className="py-2 text-gray-600 text-right">₹{item.taxable}</td>,
                                      <td key="gst" className="py-2 text-gray-600 text-right">{item.gst === "-" ? "-" : `₹${item.gst}`}</td>,
                                    ]}
                                    {tableColumnBlocks.map((tb) => (
                                      <td key={tb.id} className="py-2 text-right text-indigo-600 bg-indigo-50/40" style={{ fontWeight: 500 }}>
                                        {tb.sampleValues?.[i] || "—"}
                                      </td>
                                    ))}
                                    <td className="py-2 text-gray-900 text-right" style={{ fontWeight: 500 }}>₹{item.total}</td>
                                  </tr>
                                ))}
                                <tr className="border-b border-gray-100 text-gray-400">
                                  <td className="py-2"><GripVertical className="w-3 h-3 text-gray-200" /></td>
                                  <td className="py-2" colSpan={totalColCount - 1}><span className="text-[11px] text-gray-400 italic">Type or search item</span></td>
                                </tr>
                              </tbody>
                            </table>
                          </div>
                          <div className="flex items-center gap-3 mt-2">
                            <button onClick={() => toast.success("Line item added")} className="flex items-center gap-1 text-[11px] text-gray-500 hover:text-gray-700">
                              <Plus className="w-3 h-3" /> Add Item
                            </button>
                            <button
                              onClick={() => setLineItemsMode("spreadsheet")}
                              className="flex items-center gap-1 text-[11px] text-indigo-500 hover:text-indigo-700 ml-auto"
                            >
                              <Layers className="w-3 h-3" /> Open in Spreadsheet
                            </button>
                          </div>
                          {fieldBlocks.length > 0 && (
                            <AddedBlocksPreview blocks={fieldBlocks} onRemove={handleRemoveBlock} sectionId="line-items" />
                          )}
                        </div>
                      );
                    })()
                  )}
                </CanvasSection>
                )}

                {/* Tax Summary / Totals */}
                {structure.some((s) => s.id === "tax-summary") && (
                <CanvasSection id="tax-summary" selected={selectedBlockId} onSelect={(id) => { setSelectedBlockId(id); if (armedField) handleTapToPlace(id); }} className="mt-6">
                  {(() => {
                    const taxAddedBlocks = getAddedBlocksForSection("tax-summary");
                    const summaryRowBlocks = taxAddedBlocks.filter((b) => b.placement === "summary-row");
                    const otherBlocks = taxAddedBlocks.filter((b) => b.placement !== "summary-row");
                    return (
                      <div>
                        <div className="flex justify-end">
                          <div className={summaryWidthClass}>
                            {canvasData.summaryRows.map((row) => (
                              <div key={row.label} className="flex justify-between py-1 text-[11px]">
                                <span className="text-gray-500">{row.label}</span>
                                <span className="text-gray-700">₹{row.value}</span>
                              </div>
                            ))}
                            {/* Injected summary rows */}
                            {summaryRowBlocks.map((sr) => (
                              <div key={sr.id} className="flex justify-between py-1 text-[11px] bg-indigo-50/60 -mx-2 px-2 rounded group/srow relative">
                                <span className="text-indigo-600" style={{ fontWeight: 500 }}>{sr.sampleLabel}</span>
                                <div className="flex items-center gap-1.5">
                                  <span className="text-indigo-700" style={{ fontWeight: 500 }}>{sr.sampleValue}</span>
                                  <span className="text-[7px] bg-indigo-500 text-white px-1 rounded-sm" style={{ fontWeight: 700 }}>NEW</span>
                                  <button
                                    onClick={(e) => { e.stopPropagation(); handleRemoveBlock(sr.id, "tax-summary"); }}
                                    className="w-3.5 h-3.5 flex items-center justify-center opacity-0 group-hover/srow:opacity-100 transition-opacity hover:bg-red-100 rounded"
                                  >
                                    <X className="w-2.5 h-2.5 text-red-500" />
                                  </button>
                                </div>
                              </div>
                            ))}
                            <div className="flex justify-between py-2 text-[12px] border-t-2 border-gray-800 mt-1" style={{ fontWeight: 600 }}>
                              <span className="text-gray-900">{canvasData.grandTotalLabel}</span>
                              <span className="text-gray-900">₹{canvasData.grandTotalValue}</span>
                            </div>
                            <p className="text-[10px] text-gray-500 italic mt-0.5">Amount in words : {canvasData.amountInWords}</p>
                          </div>
                        </div>
                        {otherBlocks.length > 0 && (
                          <AddedBlocksPreview blocks={otherBlocks} onRemove={handleRemoveBlock} sectionId="tax-summary" />
                        )}
                      </div>
                    );
                  })()}
                </CanvasSection>
                )}

                {/* Terms & Conditions (PO) */}
                {structure.some((s) => s.id === "terms") && (
                  <CanvasSection id="terms" selected={selectedBlockId} onSelect={(id) => { setSelectedBlockId(id); if (armedField) handleTapToPlace(id); }} className="mt-6">
                    <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-3" style={{ fontWeight: 600 }}>Terms & Conditions</p>
                    {(() => {
                      const termsAdded = getAddedBlocksForSection("terms");
                      const termItems = termsAdded.filter((b) => b.placement === "term-item");
                      const otherBlocks = termsAdded.filter((b) => b.placement !== "term-item");
                      const existingTerms = sectionProperties["terms"] || [];
                      return (
                        <div>
                          <div className={isLandscapeLayout ? "grid grid-cols-2 gap-x-6 gap-y-2" : "space-y-2"}>
                            {existingTerms.map((f, i) => (
                              <div key={f.label} className="flex gap-2 text-[11px]">
                                <span className="text-gray-400 shrink-0">{i + 1}.</span>
                                <div>
                                  <span className="text-gray-700" style={{ fontWeight: 500 }}>{f.label}:</span>
                                  <span className="text-gray-600 ml-1">{f.value}</span>
                                </div>
                              </div>
                            ))}
                            {/* Injected term items */}
                            {termItems.map((ti, i) => (
                              <div key={ti.id} className="flex gap-2 text-[11px] bg-indigo-50/60 -mx-2 px-2 py-1 rounded group/term relative">
                                <span className="text-indigo-400 shrink-0">{existingTerms.length + i + 1}.</span>
                                <div className="flex-1">
                                  <span className="text-indigo-700" style={{ fontWeight: 500 }}>{ti.sampleLabel}:</span>
                                  <span className="text-indigo-600 ml-1">{ti.sampleValue}</span>
                                  <span className="ml-1.5 text-[7px] bg-indigo-500 text-white px-1 rounded-sm align-top" style={{ fontWeight: 700 }}>NEW</span>
                                </div>
                                <button
                                  onClick={(e) => { e.stopPropagation(); handleRemoveBlock(ti.id, "terms"); }}
                                  className="p-0.5 opacity-0 group-hover/term:opacity-100 transition-opacity hover:bg-red-100 rounded shrink-0"
                                >
                                  <X className="w-2.5 h-2.5 text-red-500" />
                                </button>
                              </div>
                            ))}
                          </div>
                          {otherBlocks.length > 0 && (
                            <AddedBlocksPreview blocks={otherBlocks} onRemove={handleRemoveBlock} sectionId="terms" />
                          )}
                        </div>
                      );
                    })()}
                  </CanvasSection>
                )}

                {/* Bank Details */}
                {canvasData.showBankDetails && structure.some((s) => s.id === "bank-details") && (
                  <CanvasSection id="bank-details" selected={selectedBlockId} onSelect={(id) => { setSelectedBlockId(id); if (armedField) handleTapToPlace(id); }} className="mt-6">
                    {(() => {
                      const bankAdded = getAddedBlocksForSection("bank-details");
                      const detailRows = bankAdded.filter((b) => b.placement === "detail-row");
                      const qrBlocks = bankAdded.filter((b) => b.placement === "qr-placeholder");
                      const otherBlocks = bankAdded.filter((b) => b.placement !== "detail-row" && b.placement !== "qr-placeholder");
                      return (
                        <div>
                          <div className="flex gap-4 flex-wrap">
                            <div className="bg-gray-50 rounded-lg p-4 flex-1 min-w-[200px]">
                              <p className="text-[10px] text-gray-500 mb-2 uppercase tracking-wider" style={{ fontWeight: 600 }}>Bank Details</p>
                              {canvasData.bankDetails.map((d) => (
                                <p key={d.label} className="text-[11px] text-gray-700">{d.label}: {d.value}</p>
                              ))}
                              {/* Injected detail rows */}
                              {detailRows.map((dr) => (
                                <div key={dr.id} className="flex items-center gap-1.5 mt-1 group/drow">
                                  <p className="text-[11px] text-indigo-700" style={{ fontWeight: 500 }}>{dr.sampleLabel}: <span className="text-indigo-600" style={{ fontWeight: 400 }}>{dr.sampleValue}</span></p>
                                  <span className="text-[7px] bg-indigo-500 text-white px-1 rounded-sm" style={{ fontWeight: 700 }}>NEW</span>
                                  <button onClick={(e) => { e.stopPropagation(); handleRemoveBlock(dr.id, "bank-details"); }} className="p-0.5 opacity-0 group-hover/drow:opacity-100 transition-opacity hover:bg-red-100 rounded">
                                    <X className="w-2.5 h-2.5 text-red-500" />
                                  </button>
                                </div>
                              ))}
                            </div>
                            {/* QR code placeholders */}
                            {qrBlocks.map((qr) => (
                              <div key={qr.id} className="relative bg-indigo-50/60 border border-indigo-200 rounded-lg p-3 flex flex-col items-center justify-center gap-2 w-[120px] group/qr">
                                <div className="w-16 h-16 border-2 border-dashed border-indigo-300 rounded-lg flex items-center justify-center">
                                  <div className="grid grid-cols-3 gap-0.5">
                                    {Array.from({ length: 9 }).map((_, qi) => (
                                      <div key={qi} className={`w-2 h-2 rounded-sm ${[0, 2, 3, 5, 6, 8].includes(qi) ? "bg-indigo-400" : "bg-indigo-200"}`} />
                                    ))}
                                  </div>
                                </div>
                                <p className="text-[9px] text-indigo-600 text-center" style={{ fontWeight: 500 }}>{qr.sampleLabel}</p>
                                <p className="text-[8px] text-indigo-400">{qr.sampleValue}</p>
                                <span className="absolute top-1 right-1 text-[7px] bg-indigo-500 text-white px-1 rounded-sm" style={{ fontWeight: 700 }}>NEW</span>
                                <button
                                  onClick={(e) => { e.stopPropagation(); handleRemoveBlock(qr.id, "bank-details"); }}
                                  className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover/qr:opacity-100 transition-opacity"
                                >
                                  <X className="w-2.5 h-2.5" />
                                </button>
                              </div>
                            ))}
                          </div>
                          {otherBlocks.length > 0 && (
                            <AddedBlocksPreview blocks={otherBlocks} onRemove={handleRemoveBlock} sectionId="bank-details" />
                          )}
                        </div>
                      );
                    })()}
                  </CanvasSection>
                )}

                {/* Declaration */}
                {structure.some((s) => s.id === "signature-block") && (
                <div className="mt-6 text-[11px] text-gray-600 leading-relaxed">
                  <p style={{ fontWeight: 600 }} className="text-gray-900 mb-1">Declaration</p>
                  <p className="text-gray-500">{canvasData.declarationText}</p>
                </div>
                )}

                {/* Signature Block */}
                {structure.some((s) => s.id === "signature-block") && (
                <CanvasSection id="signature-block" selected={selectedBlockId} onSelect={(id) => { setSelectedBlockId(id); if (armedField) handleTapToPlace(id); }} className="mt-12">
                  {(() => {
                    const sigAdded = getAddedBlocksForSection("signature-block");
                    const sigAreas = sigAdded.filter((b) => b.placement === "signature-area");
                    const otherBlocks = sigAdded.filter((b) => b.placement !== "signature-area");
                    return (
                      <div>
                        {/* Signing module status overlay */}
                        {signingRequest && signingProgress && (
                          <div className={`mb-4 p-3 rounded-lg border ${
                            signingRequest.status === "completed" ? "bg-emerald-50/60 border-emerald-200" :
                            signingRequest.status === "in_progress" ? "bg-blue-50/60 border-blue-200" :
                            signingRequest.status === "awaiting" ? "bg-amber-50/60 border-amber-200" :
                            "bg-gray-50 border-gray-200"
                          }`}>
                            <div className="flex items-center justify-between mb-2">
                              <div className="flex items-center gap-2">
                                <PenLine className={`w-3.5 h-3.5 ${signingStatusColors[signingRequest.status].text}`} />
                                <span className={`text-[11px] ${signingStatusColors[signingRequest.status].text}`} style={{ fontWeight: 600 }}>
                                  {signingStatusLabels[signingRequest.status]}
                                </span>
                                <span className="text-[9px] text-gray-500">{signingRequest.requestId}</span>
                              </div>
                              <button
                                onClick={() => navigate(`/signing/${signingRequest.id}`)}
                                className="text-[10px] text-indigo-600 hover:text-indigo-800 hover:underline"
                                style={{ fontWeight: 500 }}
                              >
                                Details &rarr;
                              </button>
                            </div>
                            {/* Progress bar */}
                            <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden mb-2">
                              <div
                                className={`h-full rounded-full transition-all ${
                                  signingRequest.status === "completed" ? "bg-emerald-500" : "bg-indigo-500"
                                }`}
                                style={{ width: `${signingProgress.percent}%` }}
                              />
                            </div>
                            {/* Per-signer status */}
                            <div className="flex flex-wrap gap-2">
                              {signingProgress.signers.map((s) => (
                                <div key={s.name} className="flex items-center gap-1.5">
                                  <span className={`w-2 h-2 rounded-full ${
                                    s.status === "signed" ? "bg-emerald-500" :
                                    s.status === "viewed" || s.status === "started" ? "bg-blue-500" :
                                    s.status === "declined" || s.status === "failed" ? "bg-red-500" :
                                    "bg-gray-300"
                                  }`} />
                                  <span className="text-[10px] text-gray-700" style={{ fontWeight: 500 }}>{s.name}</span>
                                  <span className="text-[9px] text-gray-400">{signerStatusLabels[s.status]}</span>
                                </div>
                              ))}
                            </div>
                            {signingRequest.uvc && (
                              <div className="mt-2 pt-2 border-t border-emerald-200/50 flex items-center gap-2">
                                <BadgeCheck className="w-3 h-3 text-emerald-600" />
                                <span className="text-[9px] text-emerald-700" style={{ fontWeight: 500 }}>UVC: {signingRequest.uvc}</span>
                                <button
                                  onClick={() => navigate("/verify?uvc=" + signingRequest.uvc)}
                                  className="text-[9px] text-indigo-600 hover:underline ml-auto"
                                >
                                  Verify
                                </button>
                              </div>
                            )}
                          </div>
                        )}
                        <div className="flex justify-between">
                          <div>
                            <p className="text-[10px] text-gray-500" style={{ fontWeight: 600 }}>{canvasData.buyerLabel}</p>
                            <p className="text-[11px] text-gray-900" style={{ fontWeight: 500 }}>{canvasData.buyerName}</p>
                            {signingRequest && signingProgress?.signers.find((s) => s.status === "signed") ? (
                              <div className="w-32 h-12 mt-2 border border-emerald-300 bg-emerald-50/40 rounded flex items-center justify-center">
                                <div className="text-center">
                                  <Check className="w-3.5 h-3.5 text-emerald-500 mx-auto" />
                                  <p className="text-[8px] text-emerald-600 mt-0.5" style={{ fontWeight: 500 }}>Signed</p>
                                </div>
                              </div>
                            ) : (
                              <div className="w-32 h-12 mt-2 border-b border-gray-300" />
                            )}
                          </div>
                          <div className="text-right">
                            <p className="text-[10px] text-gray-500" style={{ fontWeight: 600 }}>{canvasData.recipientLabel}</p>
                            <p className="text-[11px] text-gray-900" style={{ fontWeight: 500 }}>{canvasData.recipientName}</p>
                            {signingRequest?.status === "completed" ? (
                              <div className="w-32 h-12 mt-2 border border-emerald-300 bg-emerald-50/40 rounded flex items-center justify-center ml-auto">
                                <div className="text-center">
                                  <Check className="w-3.5 h-3.5 text-emerald-500 mx-auto" />
                                  <p className="text-[8px] text-emerald-600 mt-0.5" style={{ fontWeight: 500 }}>Signed</p>
                                </div>
                              </div>
                            ) : signingRequest ? (
                              <p className="text-[11px] text-amber-500 mt-2" style={{ fontWeight: 500 }}>Awaiting Signature</p>
                            ) : (
                              <p className="text-[11px] text-red-500 mt-2" style={{ fontWeight: 500 }}>Signature Pending</p>
                            )}
                          </div>
                        </div>
                        {/* Request Signing CTA when no active request */}
                        {!signingRequest && (
                          <div className="mt-4 pt-3 border-t border-dashed border-gray-200">
                            <button
                              onClick={() => navigate(`/signing/new${effectiveDoc?.docId ? `?docId=${effectiveDoc.docId}` : ""}`)}
                              className="w-full flex items-center justify-center gap-2 py-2 px-4 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 rounded-lg text-[11px] text-indigo-700 transition-colors"
                              style={{ fontWeight: 600 }}
                            >
                              <PenLine className="w-3.5 h-3.5" />
                              Request Signing for This Document
                              <Send className="w-3 h-3 text-indigo-400" />
                            </button>
                          </div>
                        )}
                        {/* Injected signature areas */}
                        {sigAreas.length > 0 && (
                          <div className={`mt-4 pt-3 border-t border-dashed border-gray-200 grid gap-3 ${isLandscapeLayout ? "grid-cols-2 sm:grid-cols-5" : "grid-cols-2 sm:grid-cols-4"}`}>
                            {sigAreas.map((sa) => {
                              const Icon = sa.icon;
                              const isStamp = sa.id === "blk-stamp";
                              const isDsc = sa.id === "blk-dsc";
                              return (
                                <div key={sa.id} className="relative flex flex-col items-center bg-indigo-50/60 border border-indigo-200 rounded-lg p-3 group/sig">
                                  {isStamp ? (
                                    <div className="w-14 h-14 rounded-full border-2 border-dashed border-indigo-300 flex items-center justify-center mb-1.5">
                                      <Stamp className="w-5 h-5 text-indigo-400" />
                                    </div>
                                  ) : isDsc ? (
                                    <div className="w-14 h-10 border-2 border-dashed border-indigo-300 rounded flex items-center justify-center mb-1.5">
                                      <Shield className="w-4 h-4 text-indigo-400" />
                                    </div>
                                  ) : (
                                    <div className="w-20 h-8 border-b-2 border-dashed border-indigo-300 mb-1.5 flex items-end justify-center">
                                      <Icon className="w-3.5 h-3.5 text-indigo-400 mb-0.5" />
                                    </div>
                                  )}
                                  <p className="text-[9px] text-indigo-600 text-center" style={{ fontWeight: 500 }}>{sa.sampleLabel}</p>
                                  <p className="text-[8px] text-indigo-400 text-center mt-0.5">{sa.sampleValue}</p>
                                  <span className="absolute top-1 right-1 text-[7px] bg-indigo-500 text-white px-1 rounded-sm" style={{ fontWeight: 700 }}>NEW</span>
                                  <button
                                    onClick={(e) => { e.stopPropagation(); handleRemoveBlock(sa.id, "signature-block"); }}
                                    className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover/sig:opacity-100 transition-opacity"
                                  >
                                    <X className="w-2.5 h-2.5" />
                                  </button>
                                </div>
                              );
                            })}
                          </div>
                        )}
                        {otherBlocks.length > 0 && (
                          <AddedBlocksPreview blocks={otherBlocks} onRemove={handleRemoveBlock} sectionId="signature-block" />
                        )}
                      </div>
                    );
                  })()}
                </CanvasSection>
                )}

                </>)}

                </div>{/* end contentRef */}

                {/* ── Page break overlays (edit mode only) ── */}
                {!isInfiniteLayout && dynamicTotalPages > 1 && (
                  Array.from({ length: dynamicTotalPages - 1 }, (_, i) => {
                    const breakY = (i + 1) * usablePageHeight;
                    return (
                      <div
                        key={`page-break-${i}`}
                        className="absolute left-0 right-0 pointer-events-none z-20"
                        style={{ top: breakY + paperPadding.py }}
                      >
                        <div className="flex items-center">
                          <div className="flex-1 border-t-2 border-dashed border-red-300/60" />
                          <span className="mx-3 text-[9px] text-red-400 bg-red-50 px-2 py-0.5 rounded-full whitespace-nowrap select-none" style={{ fontWeight: 600 }}>
                            Page {i + 1} → {i + 2}
                          </span>
                          <div className="flex-1 border-t-2 border-dashed border-red-300/60" />
                        </div>
                      </div>
                    );
                  })
                )}

              </div>{/* end edit-mode paper */}
            </div>
          </div>

          {/* ═══ RIGHT PANEL ═══ */}
          {rightPanelOpen ? (
            <div className="w-[300px] bg-white border-l border-gray-200 flex flex-col shrink-0 hidden xl:flex">
              {/* Tabs */}
              <div className="flex items-center border-b border-gray-100">
                {(["blocks", "validation"] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setRightTab(tab)}
                    className={`flex-1 py-2.5 text-[11px] capitalize transition-colors ${rightTab === tab ? "text-indigo-600 border-b-2 border-indigo-500" : "text-gray-400 hover:text-gray-600"}`}
                    style={{ fontWeight: rightTab === tab ? 600 : 400 }}
                  >
                    {tab === "blocks" ? (docType === "Tax Invoice" ? "Features" : "Properties") : "Validation"}
                  </button>
                ))}
                <button onClick={() => setRightPanelOpen(false)} className="p-2 hover:bg-gray-100 rounded-lg mx-1">
                  <PanelRightClose className="w-3.5 h-3.5 text-gray-400" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-3">
                {/* ── Tax Invoice: Category-based feature inspector ── */}
                {rightTab === "blocks" && docType === "Tax Invoice" && (
                  <div className="space-y-1">
                    {TAX_INVOICE_FEATURE_GROUPS.map((group) => {
                      const GroupIcon = group.icon;
                      return (
                        <div key={group.label} className="mb-3">
                          <p className="text-[10px] text-gray-400 uppercase tracking-wider mb-1.5 px-1" style={{ fontWeight: 600 }}>
                            {group.label}
                          </p>
                          <div className="space-y-1">
                            {group.features.map((feat) => {
                              const FeatIcon = feat.icon;
                              // Addon features are controlled by enabledBlocks
                              const isAddon = feat.isAddon && feat.addonKey;
                              const isEnabled = isAddon
                                ? enabledBlocks[feat.addonKey!] !== false
                                : addedBlockIds.has(feat.id);
                              return (
                                <div
                                  key={feat.id}
                                  className="flex items-center gap-2.5 px-2.5 py-2 rounded-lg border border-gray-100 bg-white hover:border-gray-200 transition-colors group"
                                >
                                  <div className="w-6 h-6 rounded-md bg-gray-50 flex items-center justify-center shrink-0">
                                    <FeatIcon className="w-3 h-3 text-gray-400" />
                                  </div>
                                  <span className="text-[11px] text-gray-700 flex-1 truncate" style={{ fontWeight: 500 }}>
                                    {feat.label}
                                  </span>
                                  {isEnabled ? (
                                    <button
                                      onClick={() => {
                                        if (isAddon && feat.addonKey) {
                                          setEnabledBlocks((prev) => ({ ...prev, [feat.addonKey!]: false }));
                                        } else {
                                          handleRemoveBlock(feat.id, "billing");
                                        }
                                      }}
                                      className="w-4 h-4 rounded-full bg-gray-100 hover:bg-red-100 flex items-center justify-center shrink-0 opacity-0 group-hover:opacity-100 transition-opacity"
                                      title="Remove"
                                    >
                                      <X className="w-2.5 h-2.5 text-gray-400 hover:text-red-500" />
                                    </button>
                                  ) : (
                                    <button
                                      onClick={() => {
                                        if (isAddon && feat.addonKey) {
                                          setEnabledBlocks((prev) => ({ ...prev, [feat.addonKey!]: true }));
                                        } else {
                                          const blk: BlockRecommendation = { id: feat.id, label: feat.label, icon: feat.icon, description: feat.description, category: "detail" };
                                          handleAddBlock(blk, "billing");
                                        }
                                      }}
                                      className="w-4 h-4 rounded-full bg-gray-50 hover:bg-indigo-100 flex items-center justify-center shrink-0 opacity-0 group-hover:opacity-100 transition-opacity"
                                      title="Add"
                                    >
                                      <Plus className="w-2.5 h-2.5 text-gray-400 hover:text-indigo-600" />
                                    </button>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* ── Properties + Recommendations (non-Tax-Invoice templates) ── */}
                {rightTab === "blocks" && docType !== "Tax Invoice" && (
                  <div className="space-y-5">
                    {/* Selected section header */}
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <p className="text-[10px] text-gray-400">Selected: <span className="text-gray-700" style={{ fontWeight: 500 }}>{currentLabel}</span></p>
                        <button onClick={() => handleRemoveSection(selectedBlockId)} className="p-1 hover:bg-red-50 rounded text-gray-400 hover:text-red-500" title="Remove section">
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>

                      {/* Editable properties */}
                      {currentProps.length > 0 && (
                        <div className="bg-gray-50 rounded-lg p-3 space-y-2">
                          {currentProps.map((p) => (
                            <div key={p.label}>
                              <label className="text-[10px] text-gray-500">{p.label}</label>
                              <input defaultValue={p.value} onChange={markDirty} className="w-full h-7 px-2 bg-white rounded border border-gray-200 text-[11px] outline-none focus:ring-1 focus:ring-indigo-300 mt-0.5" />
                            </div>
                          ))}
                        </div>
                      )}
                      <div className="flex gap-2 mt-2">
                        <Button variant="outline" size="sm" className="flex-1 text-[11px]" onClick={() => toast.info("Section duplicated")}>Duplicate</Button>
                        <Button variant="outline" size="sm" className="text-[11px]" onClick={() => { const idx = structure.findIndex((s) => s.id === selectedBlockId); if (idx > 0) moveSection(idx, idx - 1); }}><ArrowUp className="w-3 h-3" /></Button>
                        <Button variant="outline" size="sm" className="text-[11px]" onClick={() => { const idx = structure.findIndex((s) => s.id === selectedBlockId); if (idx >= 0 && idx < structure.length - 1) moveSection(idx, idx + 1); }}><ArrowDown className="w-3 h-3" /></Button>
                      </div>
                    </div>

                    {/* ── Recommended blocks for this section ── */}
                    {(availableRecommended.length > 0 || addedRecommended.length > 0) && (
                      <div className="pt-3 border-t border-gray-100">
                        <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-2" style={{ fontWeight: 600 }}>
                          Recommended blocks
                        </p>
                        <p className="text-[10px] text-gray-400 mb-3">
                          Blocks suggested for <span style={{ fontWeight: 500 }} className="text-gray-600">{currentLabel}</span> based on GST/compliance requirements.
                        </p>

                        {/* Already added */}
                        {addedRecommended.length > 0 && (
                          <div className="mb-3">
                            <p className="text-[9px] text-gray-400 uppercase tracking-wider mb-1.5" style={{ fontWeight: 600 }}>Added</p>
                            {addedRecommended.map((block) => {
                              const Icon = block.icon;
                              return (
                                <div key={block.id} className="flex items-center gap-2 px-2.5 py-2 bg-indigo-50 rounded-lg border border-indigo-100 mb-1.5 group">
                                  <Icon className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                                  <div className="flex-1 min-w-0">
                                    <p className="text-[11px] text-indigo-800 truncate" style={{ fontWeight: 500 }}>{block.label}</p>
                                  </div>
                                  <button onClick={() => handleRemoveBlock(block.id, selectedBlockId)} className="p-0.5 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-indigo-100 rounded">
                                    <X className="w-3 h-3 text-indigo-500" />
                                  </button>
                                  <Check className="w-3 h-3 text-indigo-500 shrink-0" />
                                </div>
                              );
                            })}
                          </div>
                        )}

                        {/* Available to add */}
                        {availableRecommended.length > 0 && (
                          <div className="space-y-1.5">
                            {availableRecommended.map((block) => {
                              const Icon = block.icon;
                              return (
                                <button
                                  key={block.id}
                                  onClick={() => handleAddBlock(block, selectedBlockId)}
                                  className="w-full flex items-start gap-2.5 px-2.5 py-2.5 bg-white rounded-lg border border-gray-200 hover:border-indigo-300 hover:bg-indigo-50/40 transition-all text-left group"
                                >
                                  <div className="w-7 h-7 rounded-md bg-gray-100 group-hover:bg-indigo-100 flex items-center justify-center shrink-0 transition-colors">
                                    <Icon className="w-3.5 h-3.5 text-gray-500 group-hover:text-indigo-600" />
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-1.5">
                                      <p className="text-[11px] text-gray-800 truncate" style={{ fontWeight: 500 }}>{block.label}</p>
                                      <CategoryBadge category={block.category} />
                                    </div>
                                    <p className="text-[10px] text-gray-500 mt-0.5 leading-relaxed">{block.description}</p>
                                  </div>
                                  <Plus className="w-3.5 h-3.5 text-gray-300 group-hover:text-indigo-500 mt-0.5 shrink-0" />
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    )}

                    {/* ── Block Library search ── */}
                    <div className="pt-3 border-t border-gray-100">
                      <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-2" style={{ fontWeight: 600 }}>Block library</p>
                      <div className="flex items-center gap-1.5 bg-gray-50 rounded-lg px-2.5 h-7 border border-gray-200 mb-2">
                        <Search className="w-3 h-3 text-gray-400" />
                        <input type="text" placeholder="Search all blocks..." value={blockLibSearch} onChange={(e) => setBlockLibSearch(e.target.value)} className="bg-transparent text-[11px] outline-none flex-1 placeholder-gray-400" />
                        {blockLibSearch && <button onClick={() => setBlockLibSearch("")}><X className="w-3 h-3 text-gray-400" /></button>}
                      </div>
                      {blockLibSearch ? (
                        filteredLibrary.length > 0 ? (
                          <div className="space-y-1.5 max-h-[200px] overflow-y-auto">
                            {filteredLibrary.map((block) => {
                              const Icon = block.icon;
                              const isAdded = addedBlockIds.has(block.id);
                              const sectionLabel = structure.find((s) => s.id === block.forSection)?.label || block.forSection;
                              return (
                                <button
                                  key={block.id}
                                  onClick={() => !isAdded ? handleAddBlock(block, block.forSection) : handleRemoveBlock(block.id, block.forSection)}
                                  className={`w-full flex items-center gap-2 px-2.5 py-2 rounded-lg border text-left transition-all ${isAdded ? "bg-indigo-50 border-indigo-200" : "bg-white border-gray-200 hover:border-indigo-300 hover:bg-indigo-50/40"}`}
                                >
                                  <Icon className={`w-3.5 h-3.5 shrink-0 ${isAdded ? "text-indigo-500" : "text-gray-400"}`} />
                                  <div className="flex-1 min-w-0">
                                    <p className={`text-[11px] truncate ${isAdded ? "text-indigo-700" : "text-gray-700"}`} style={{ fontWeight: 500 }}>{block.label}</p>
                                    <p className="text-[9px] text-gray-400">{sectionLabel}</p>
                                  </div>
                                  {isAdded ? <Check className="w-3 h-3 text-indigo-500 shrink-0" /> : <Plus className="w-3 h-3 text-gray-300 shrink-0" />}
                                </button>
                              );
                            })}
                          </div>
                        ) : (
                          <p className="text-[11px] text-gray-400 text-center py-4">No blocks matching "{blockLibSearch}"</p>
                        )
                      ) : (
                        <p className="text-[10px] text-gray-400 text-center py-2">Start typing to search the full block catalog</p>
                      )}
                    </div>

                    {/* ── Comments mini-section ── */}
                    <div className="pt-3 border-t border-gray-100">
                      <p className="text-[10px] text-gray-400 mb-2 uppercase tracking-wider" style={{ fontWeight: 600 }}>Comments ({comments.length})</p>
                      {comments.slice(0, 3).map((c) => (
                        <div key={c.id} className="bg-gray-50 rounded-lg p-2 mb-2">
                          <div className="flex items-center gap-1.5 mb-1">
                            <div className="w-4 h-4 rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-white text-[7px]" style={{ fontWeight: 600 }}>{c.avatar}</div>
                            <span className="text-[10px] text-gray-700" style={{ fontWeight: 500 }}>{c.author}</span>
                            <span className="text-[9px] text-gray-400 ml-auto">{c.time}</span>
                          </div>
                          <p className="text-[10px] text-gray-600 leading-relaxed">{c.text}</p>
                        </div>
                      ))}
                      <div className="flex gap-1.5 mt-2">
                        <input value={newComment} onChange={(e) => setNewComment(e.target.value)} onKeyDown={(e) => e.key === "Enter" && handleAddComment()} placeholder="Add comment..." className="flex-1 h-7 px-2 bg-gray-50 rounded border border-gray-200 text-[10px] outline-none focus:ring-1 focus:ring-indigo-300" />
                        <Button size="sm" className="h-7 text-[10px] px-2 bg-indigo-600" onClick={handleAddComment} disabled={!newComment.trim()}>
                          <Send className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                )}

                {/* ── Validation ── */}
                {rightTab === "validation" && (
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <AlertTriangle className="w-4 h-4 text-amber-500" />
                      <p className="text-[12px] text-gray-900" style={{ fontWeight: 500 }}>Validation</p>
                    </div>
                    <div className="space-y-2">
                      {validations.map((v, i) => (
                        <ValidationItem key={i} type={v.type} title={v.title} desc={v.desc} onClick={() => scrollToSection(v.section)} />
                      ))}
                    </div>
                    <Button size="sm" className="w-full mt-4 text-[11px] bg-indigo-600" onClick={() => setShowIssueModal(true)}>
                      <BadgeCheck className="w-3.5 h-3.5" /> Run full validation & Issue
                    </Button>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <button onClick={() => setRightPanelOpen(true)} className="w-10 bg-[#f8fafc] border-l border-gray-200 hidden xl:flex flex-col items-center pt-4 hover:bg-gray-100 transition-colors shrink-0">
              <PanelRightOpen className="w-4 h-4 text-gray-400 mb-3" />
              <span className="text-[10px] text-gray-500 [writing-mode:vertical-lr] rotate-180" style={{ fontWeight: 500 }}>{docType === "Tax Invoice" ? "Features" : "Properties"}</span>
            </button>
          )}
        </div>
        )}

        {/* ═══ MOBILE PAGE DOTS ═══ */}
        {isMobile && (
          <div className="lg:hidden bg-white border-t border-gray-200 shrink-0">
            <div className="flex items-center justify-center gap-2 py-2 px-4">
              <button
                onClick={() => scrollToPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className="p-1 hover:bg-gray-100 rounded disabled:opacity-30"
              >
                <ChevronLeft className="w-4 h-4 text-gray-500" />
              </button>
              <div className="flex items-center gap-1.5">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                  <button
                    key={p}
                    onClick={() => scrollToPage(p)}
                    className={`transition-all rounded-full ${
                      p === currentPage
                        ? "w-6 h-2.5 bg-indigo-500"
                        : "w-2.5 h-2.5 bg-gray-300 hover:bg-gray-400"
                    }`}
                  />
                ))}
              </div>
              <button
                onClick={() => scrollToPage(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
                className="p-1 hover:bg-gray-100 rounded disabled:opacity-30"
              >
                <ChevronRight className="w-4 h-4 text-gray-500" />
              </button>
            </div>
          </div>
        )}

        {/* ═══ MOBILE BOTTOM BAR ═══ */}
        {isMobile && (
          <div className="lg:hidden bg-white border-t border-gray-200 shrink-0">
            {/* Peek summary bar */}
            <div className="flex items-center justify-between px-3 py-2">
              <div className="flex items-center gap-3 text-[10px]">
                <button
                  onClick={() => setMobileLeftPanelOpen(true)}
                  className="flex items-center gap-1 text-gray-500 hover:text-indigo-600 transition-colors"
                >
                  <Layers className="w-3 h-3" />
                  {structure.length} sections
                </button>
                <span className="flex items-center gap-1 text-gray-500">
                  <FileText className="w-3 h-3" />
                  {structure.reduce((acc, s) => acc + (s.children?.length || 0), 0)} fields
                </span>
                {validations.filter((v) => v.type === "warn" || v.type === "error").length > 0 && (
                  <span className="flex items-center gap-1 text-amber-600">
                    <AlertTriangle className="w-3 h-3" />
                    {validations.filter((v) => v.type === "warn" || v.type === "error").length}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setMobileLeftPanelOpen(true)}
                  className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors"
                  title="Structure panel"
                >
                  <PanelLeftOpen className="w-3.5 h-3.5 text-gray-500" />
                </button>
                <Button
                  size="sm"
                  className="text-[10px] h-7 px-3 bg-indigo-600 hover:bg-indigo-700"
                  onClick={() => setMobileSheetOpen(true)}
                >
                  {docType === "Tax Invoice" ? "Features" : "Properties"}
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* ═══ MOBILE LEFT SLIDE-OVER PANEL ═══ */}
        {mobileLeftPanelOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            {/* Backdrop */}
            <div className="absolute inset-0 bg-black/40" onClick={() => setMobileLeftPanelOpen(false)} />
            {/* Panel */}
            <div
              className="absolute top-0 left-0 bottom-0 w-[280px] max-w-[85vw] bg-white shadow-xl flex flex-col"
              style={{ animation: "slideInFromLeft 200ms ease-out" }}
            >
              {/* Header */}
              <div className="px-3 pt-3 pb-2 border-b border-gray-100">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded bg-indigo-100 flex items-center justify-center">
                      <FileText className="w-3 h-3 text-indigo-600" />
                    </div>
                    <span className="text-[11px] text-indigo-700" style={{ fontWeight: 600 }}>{docType}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] text-gray-400" style={{ fontWeight: 500 }}>{currentPage}/{totalPages}</span>
                    <button onClick={() => setMobileLeftPanelOpen(false)} className="p-1 hover:bg-gray-100 rounded-lg transition-colors">
                      <X className="w-4 h-4 text-gray-400" />
                    </button>
                  </div>
                </div>
                <div className="flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Doclate pages">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => {
                    const isActive = p === currentPage;
                    const isLand = pageOrientation === "Landscape" && pageSize !== "Infinite";
                    return (
                      <button
                        key={p}
                        role="tab"
                        aria-selected={isActive}
                        aria-label={`Page ${p}`}
                        onClick={() => scrollToPage(p)}
                        className={`shrink-0 rounded-lg overflow-hidden transition-all ${isLand ? "w-[64px]" : "w-[52px]"} ${isActive ? "ring-2 ring-indigo-500 shadow-sm shadow-indigo-100" : "ring-1 ring-gray-200 hover:ring-indigo-300 hover:shadow-sm"}`}
                      >
                        <div className={`w-full bg-gray-50 flex items-center justify-center relative transition-all ${isLand ? "aspect-[4/3]" : "aspect-[3/4]"}`}>
                          <div className={`bg-white border border-gray-100 rounded-sm flex flex-col items-center justify-start pt-2 gap-[3px] px-1 transition-all ${isLand ? "w-[48px] h-[36px]" : "w-[36px] h-[48px]"}`}>
                            <div className="w-full h-[3px] rounded-full bg-gray-200" />
                            <div className="w-[80%] h-[2px] rounded-full bg-gray-100" />
                            <div className="w-full h-[2px] rounded-full bg-gray-100" />
                            <div className="w-[60%] h-[2px] rounded-full bg-gray-100 self-start" />
                            {p === 1 && <div className="w-full h-[6px] rounded-sm bg-indigo-50 border border-indigo-100 mt-0.5" />}
                          </div>
                          {isActive && <div className="absolute inset-0 bg-indigo-500/[0.04] pointer-events-none" />}
                        </div>
                        <div className={`text-[9px] text-center py-0.5 transition-colors ${isActive ? "text-indigo-600" : "text-gray-400"}`} style={{ fontWeight: isActive ? 600 : 400 }}>{p}</div>
                      </button>
                    );
                  })}
                </div>
              </div>
              {/* Structure tree */}
              <div className="flex-1 overflow-y-auto">
                <div className="px-3 pt-3 pb-1 flex items-center justify-between">
                  <span className="text-[11px] text-gray-500 uppercase tracking-wider" style={{ fontWeight: 600 }}>Structure</span>
                  <div className="flex items-center gap-1">
                    <button onClick={toggleAllExpand} className="p-0.5 rounded hover:bg-gray-100 transition-colors" title={allExpanded ? "Collapse All" : "Expand All"}>
                      {allExpanded ? <ChevronUp className="w-3.5 h-3.5 text-gray-400" /> : <ChevronDown className="w-3.5 h-3.5 text-gray-400" />}
                    </button>
                  </div>
                </div>
                <div className="px-3 mb-2">
                  <div className="flex items-center gap-1.5 bg-gray-50 rounded-lg px-2 h-7 border border-gray-200">
                    <Search className="w-3 h-3 text-gray-400" />
                    <input type="text" placeholder="Filter fields..." value={structureFilter} onChange={(e) => setStructureFilter(e.target.value)} className="bg-transparent text-[11px] outline-none flex-1 placeholder-gray-400" />
                  </div>
                </div>
                <div className="px-2 pb-4">
                  {filteredTree.map((node, index) => (
                    <DraggableStructureNode
                      key={node.id}
                      node={node}
                      index={index}
                      selected={selectedBlockId}
                      expanded={expandedSections}
                      onSelect={(id) => { scrollToSection(id); setMobileLeftPanelOpen(false); }}
                      onToggle={toggleExpand}
                      filter={structureFilter}
                      onMove={moveSection}
                      onRemoveBlock={handleRemoveBlock}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ═══ MOBILE BOTTOM SHEET (Drawer) ═══ */}
        <Drawer.Root open={mobileSheetOpen} onOpenChange={setMobileSheetOpen}>
          <Drawer.Portal>
            <Drawer.Overlay className="fixed inset-0 bg-black/40 z-50" />
            <Drawer.Content className="fixed bottom-0 left-0 right-0 z-50 bg-white rounded-t-2xl max-h-[70vh] flex flex-col outline-none" aria-describedby={undefined}>
              <Drawer.Title className="sr-only">Document Properties</Drawer.Title>
              {/* Drag handle */}
              <div className="flex justify-center pt-3 pb-1">
                <div className="w-10 h-1 rounded-full bg-gray-300" />
              </div>
              {/* Tabs */}
              <div className="flex items-center border-b border-gray-100 px-4">
                {(["properties", "validation"] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setMobileSheetTab(tab)}
                    className={`flex-1 py-2.5 text-[11px] capitalize transition-colors ${
                      mobileSheetTab === tab
                        ? "text-indigo-600 border-b-2 border-indigo-500"
                        : "text-gray-400 hover:text-gray-600"
                    }`}
                    style={{ fontWeight: mobileSheetTab === tab ? 600 : 400 }}
                  >
                    {tab === "properties" ? (docType === "Tax Invoice" ? "Features" : "Properties") : "Validation"}
                  </button>
                ))}
              </div>

              {/* Content */}
              <div className="flex-1 overflow-y-auto p-4">
                {mobileSheetTab === "properties" && docType === "Tax Invoice" && (
                  <div className="space-y-1">
                    {TAX_INVOICE_FEATURE_GROUPS.map((group) => {
                      const GroupIcon = group.icon;
                      return (
                        <div key={group.label} className="mb-3">
                          <div className="flex items-center gap-1.5 px-1 mb-1.5">
                            <GroupIcon className="w-3 h-3 text-gray-400" />
                            <p className="text-[10px] text-gray-400 uppercase tracking-wider" style={{ fontWeight: 600 }}>
                              {group.label}
                            </p>
                          </div>
                          <div className="space-y-1">
                            {group.features.map((feat) => {
                              const FeatIcon = feat.icon;
                              const isAddon = feat.isAddon && feat.addonKey;
                              const isEnabled = isAddon
                                ? enabledBlocks[feat.addonKey!] !== false
                                : addedBlockIds.has(feat.id);
                              return (
                                <div
                                  key={feat.id}
                                  className="flex items-center gap-2.5 px-2.5 py-2 rounded-lg border border-gray-100 bg-white"
                                >
                                  <div className="w-6 h-6 rounded bg-gray-50 flex items-center justify-center shrink-0">
                                    <FeatIcon className="w-3 h-3 text-gray-400" />
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <p className="text-[11px] text-gray-700 truncate" style={{ fontWeight: 500 }}>{feat.label}</p>
                                  </div>
                                  {isEnabled ? (
                                    <button
                                      onClick={() => {
                                        if (isAddon) {
                                          setEnabledBlocks((prev) => ({ ...prev, [feat.addonKey!]: false }));
                                        } else {
                                          setAddedBlockIds((prev) => { const next = new Set(prev); next.delete(feat.id); return next; });
                                        }
                                      }}
                                      className="w-5 h-5 rounded flex items-center justify-center bg-indigo-100 hover:bg-red-50 text-indigo-600 hover:text-red-500 transition-colors shrink-0"
                                    >
                                      <X className="w-3 h-3" />
                                    </button>
                                  ) : (
                                    <button
                                      onClick={() => {
                                        if (isAddon) {
                                          setEnabledBlocks((prev) => ({ ...prev, [feat.addonKey!]: true }));
                                        } else {
                                          const blk: BlockRecommendation = { id: feat.id, label: feat.label, icon: feat.icon, description: feat.description, category: "detail" };
                                          handleAddBlock(blk, selectedBlockId);
                                        }
                                      }}
                                      className="w-5 h-5 rounded flex items-center justify-center bg-gray-100 hover:bg-indigo-50 text-gray-500 hover:text-indigo-600 transition-colors shrink-0"
                                    >
                                      <Plus className="w-3 h-3" />
                                    </button>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {mobileSheetTab === "properties" && docType !== "Tax Invoice" && (
                  <div className="space-y-4">
                    {/* Selected section */}
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <p className="text-[10px] text-gray-400">
                          Selected: <span className="text-gray-700" style={{ fontWeight: 500 }}>{currentLabel}</span>
                        </p>
                        <button
                          onClick={() => handleRemoveSection(selectedBlockId)}
                          className="p-1 hover:bg-red-50 rounded text-gray-400 hover:text-red-500"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                      {currentProps.length > 0 && (
                        <div className="bg-gray-50 rounded-lg p-3 space-y-2">
                          {currentProps.map((p) => (
                            <div key={p.label}>
                              <label className="text-[10px] text-gray-500">{p.label}</label>
                              <input
                                defaultValue={p.value}
                                onChange={markDirty}
                                className="w-full h-8 px-2.5 bg-white rounded border border-gray-200 text-[12px] outline-none focus:ring-1 focus:ring-indigo-300 mt-0.5"
                              />
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Mobile field palette (3-column grid) */}
                    {availableRecommended.length > 0 && (
                      <div className="pt-3 border-t border-gray-100">
                        <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-2" style={{ fontWeight: 600 }}>
                          Recommended blocks
                        </p>
                        <div className="grid grid-cols-3 gap-2">
                          {availableRecommended.map((block) => {
                            const Icon = block.icon;
                            return (
                              <button
                                key={block.id}
                                onClick={() => handleAddBlock(block, selectedBlockId)}
                                className="flex flex-col items-center gap-1.5 p-2.5 bg-white rounded-lg border border-gray-200 hover:border-indigo-300 hover:bg-indigo-50/40 transition-all"
                              >
                                <div className="w-7 h-7 rounded-md bg-gray-100 flex items-center justify-center">
                                  <Icon className="w-3.5 h-3.5 text-gray-500" />
                                </div>
                                <span className="text-[9px] text-gray-600 text-center leading-tight" style={{ fontWeight: 500 }}>
                                  {block.label}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* Section nav */}
                    <div className="pt-3 border-t border-gray-100">
                      <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-2" style={{ fontWeight: 600 }}>
                        Sections
                      </p>
                      <div className="space-y-1">
                        {structure.map((node) => (
                          <button
                            key={node.id}
                            onClick={() => { scrollToSection(node.id); setMobileSheetOpen(false); }}
                            className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-left transition-colors ${
                              selectedBlockId === node.id ? "bg-indigo-50 text-indigo-700" : "hover:bg-gray-50 text-gray-700"
                            }`}
                          >
                            <Hash className={`w-3 h-3 shrink-0 ${selectedBlockId === node.id ? "text-indigo-500" : "text-gray-400"}`} />
                            <span className="text-[11px] truncate" style={{ fontWeight: selectedBlockId === node.id ? 600 : 500 }}>
                              {node.label}
                            </span>
                            {node.children && (
                              <span className="text-[9px] text-gray-400 bg-gray-100 rounded px-1 py-px ml-auto" style={{ fontWeight: 500 }}>{node.children.length}</span>
                            )}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {mobileSheetTab === "validation" && (
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <AlertTriangle className="w-4 h-4 text-amber-500" />
                      <p className="text-[12px] text-gray-900" style={{ fontWeight: 500 }}>Validation</p>
                    </div>
                    <div className="space-y-2">
                      {validations.map((v, i) => (
                        <ValidationItem key={i} type={v.type} title={v.title} desc={v.desc} onClick={() => { scrollToSection(v.section); setMobileSheetOpen(false); }} />
                      ))}
                    </div>
                    <Button size="sm" className="w-full mt-4 text-[11px] bg-indigo-600" onClick={() => { setMobileSheetOpen(false); setShowIssueModal(true); }}>
                      <BadgeCheck className="w-3.5 h-3.5" /> Run full validation
                    </Button>
                  </div>
                )}
              </div>
            </Drawer.Content>
          </Drawer.Portal>
        </Drawer.Root>
      </div>
      {/* ── Chart Modal ── */}
      {showChartModal && chartData && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/40" onClick={() => setShowChartModal(false)} />
          <div className="relative z-10 w-[90vw] max-w-3xl max-h-[80vh] overflow-auto">
            <SpreadsheetChart
              data={chartData}
              title={`${docType} — Chart`}
              onClose={() => setShowChartModal(false)}
            />
          </div>
        </div>
      )}
      {/* ── Print Layout Builder Modal ── */}
      {showPrintBuilder && (
        <PrintLayoutBuilder
          blocks={printBuilderBlocks}
          docType={docType}
          onClose={() => setShowPrintBuilder(false)}
        />
      )}
    </DndProvider>
  );
}

// ══════════════════════════════════════════════
// SUB COMPONENTS
// ══════════════════════════════════════════════

function ToolbarBtn({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button onClick={onClick} className={`p-1.5 rounded-md transition-colors ${active ? "bg-indigo-100 text-indigo-700" : "hover:bg-gray-100 text-gray-600"}`}>
      {children}
    </button>
  );
}

function CanvasSection({ id, selected, onSelect, className = "", children }: {
  id: string; selected: string; onSelect: (id: string) => void; className?: string; children: React.ReactNode;
}) {
  return (
    <div
      id={`canvas-${id}`}
      className={`relative p-3 -m-3 rounded-lg transition-all cursor-pointer ${
        selected === id ? "ring-2 ring-indigo-400/30 bg-indigo-50/20" : "hover:ring-1 hover:ring-gray-200"
      } ${className}`}
      onClick={() => onSelect(id)}
    >
      {children}
    </div>
  );
}

function FieldCell({ label, value, trailing, onClick }: { label: string; value: string; trailing?: React.ReactNode; onClick?: (e: React.MouseEvent) => void }) {
  return (
    <div onClick={onClick} className={onClick ? "cursor-text" : ""}>
      <p className="text-[10px] text-gray-500 mb-1" style={{ fontWeight: 500 }}>{label}</p>
      <div className="flex items-center gap-1.5 border-b border-gray-200 pb-1">
        <span className="text-[12px] text-indigo-600 flex-1" style={{ fontWeight: 500 }}>{value}</span>
        {trailing}
      </div>
    </div>
  );
}

function CategoryBadge({ category }: { category: string }) {
  const styles: Record<string, string> = {
    compliance: "bg-red-50 text-red-600 border-red-200",
    detail: "bg-blue-50 text-blue-600 border-blue-200",
    layout: "bg-emerald-50 text-emerald-600 border-emerald-200",
    identity: "bg-violet-50 text-violet-600 border-violet-200",
  };
  return (
    <span className={`text-[8px] px-1.5 py-px rounded border ${styles[category] || styles.detail}`} style={{ fontWeight: 500 }}>
      {category}
    </span>
  );
}

// ── DnD Structure Tree Node ──
function DraggableStructureNode({ node, index, selected, expanded, onSelect, onToggle, filter, onMove, onRemoveBlock }: {
  node: StructureNode; index: number; selected: string; expanded: Record<string, boolean>;
  onSelect: (id: string) => void; onToggle: (id: string) => void; filter: string;
  onMove: (from: number, to: number) => void; onRemoveBlock: (blockId: string, sectionId: string) => void;
}) {
  const isExpanded = expanded[node.id];
  const isSelected = selected === node.id;
  const hasChildren = node.children && node.children.length > 0;

  const filteredChildren = filter && node.children
    ? node.children.filter((c) => c.label.toLowerCase().includes(filter.toLowerCase()))
    : node.children;

  const ref = useRef<HTMLDivElement>(null);

  const [{ isDragging }, drag, dragPreview] = useDrag({
    type: SECTION_DND_TYPE,
    item: { index },
    collect: (monitor) => ({ isDragging: monitor.isDragging() }),
  });

  const [{ isOver, canDrop }, drop] = useDrop({
    accept: SECTION_DND_TYPE,
    hover(item: { index: number }, monitor) {
      if (!ref.current) return;
      const dragIndex = item.index;
      const hoverIndex = index;
      if (dragIndex === hoverIndex) return;

      const hoverBoundingRect = ref.current.getBoundingClientRect();
      const hoverMiddleY = (hoverBoundingRect.bottom - hoverBoundingRect.top) / 2;
      const clientOffset = monitor.getClientOffset();
      if (!clientOffset) return;
      const hoverClientY = clientOffset.y - hoverBoundingRect.top;

      if (dragIndex < hoverIndex && hoverClientY < hoverMiddleY) return;
      if (dragIndex > hoverIndex && hoverClientY > hoverMiddleY) return;

      onMove(dragIndex, hoverIndex);
      item.index = hoverIndex;
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
      canDrop: monitor.canDrop(),
    }),
  });

  dragPreview(drop(ref));

  return (
    <div ref={ref} className={`transition-all ${isDragging ? "opacity-30" : ""} ${isOver && canDrop ? "border-t-2 border-indigo-400" : ""}`}>
      <div
        className={`flex items-center gap-1 px-1.5 py-[6px] rounded-md cursor-pointer transition-colors group ${
          isSelected ? "bg-indigo-50 text-indigo-700" : "text-gray-700 hover:bg-gray-50"
        }`}
      >
        {/* Drag handle */}
        <div ref={drag as unknown as React.Ref<HTMLDivElement>} className="p-0.5 cursor-grab opacity-0 group-hover:opacity-100 transition-opacity">
          <GripVertical className="w-3 h-3 text-gray-400" />
        </div>

        <button onClick={(e) => { e.stopPropagation(); onToggle(node.id); }} className="p-0.5">
          {isExpanded ? <ChevronDown className="w-3 h-3 text-gray-400" /> : <ChevronRight className="w-3 h-3 text-gray-400" />}
        </button>

        <button onClick={() => onSelect(node.id)} className="flex items-center gap-1.5 flex-1 min-w-0 text-left">
          {node.icon === "table" ? <Table className={`w-3 h-3 shrink-0 ${isSelected ? "text-indigo-500" : "text-gray-400"}`} /> :
           node.icon === "pen" ? <PenLine className={`w-3 h-3 shrink-0 ${isSelected ? "text-indigo-500" : "text-gray-400"}`} /> :
           node.icon === "users" ? <Users className={`w-3 h-3 shrink-0 ${isSelected ? "text-indigo-500" : "text-gray-400"}`} /> :
           node.icon === "file" ? <FileText className={`w-3 h-3 shrink-0 ${isSelected ? "text-indigo-500" : "text-gray-400"}`} /> :
           node.icon === "calculator" ? <Scale className={`w-3 h-3 shrink-0 ${isSelected ? "text-indigo-500" : "text-gray-400"}`} /> :
           node.icon === "shield" ? <Shield className={`w-3 h-3 shrink-0 ${isSelected ? "text-indigo-500" : "text-gray-400"}`} /> :
           <Hash className={`w-3 h-3 shrink-0 ${isSelected ? "text-indigo-500" : "text-gray-400"}`} />}
          <span className="text-[11px] truncate" style={{ fontWeight: isSelected ? 600 : 500 }}>{node.label}</span>
        </button>

        {hasChildren && (
          <span className="text-[9px] text-gray-400 bg-gray-100 rounded px-1 py-px shrink-0" style={{ fontWeight: 500 }}>{node.children!.length}</span>
        )}
      </div>

      {isExpanded && filteredChildren && filteredChildren.length > 0 && (
        <div className="ml-5 pl-3 border-l border-gray-200">
          {filteredChildren.map((child) => {
            const isLocked = isCanonicalBlockId(child.id)
              ? (TAX_INVOICE_BLOCKS[child.id]?.locked ?? false)
              : child.linked;
            return (
              <div key={child.id} className={`flex items-center gap-1.5 px-2 py-[5px] rounded-md text-left text-[11px] transition-colors group ${selected === child.id ? "bg-indigo-50 text-indigo-700" : "text-gray-500 hover:bg-gray-50 hover:text-gray-700"}`}>
                <button onClick={() => onSelect(child.id)} className="flex-1 flex items-center gap-1.5 min-w-0 text-left">
                  <span className={`w-1 h-1 rounded-full shrink-0 ${selected === child.id ? "bg-indigo-400" : "bg-gray-300"}`} />
                  <span className="truncate" style={{ fontWeight: 400 }}>{child.label}</span>
                </button>
                {isLocked
                  ? <Lock className="w-2.5 h-2.5 text-gray-300 shrink-0" />
                  : (
                    <button onClick={(e) => { e.stopPropagation(); onRemoveBlock(child.id, node.id); }} className="p-0.5 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-50 rounded">
                      <X className="w-2.5 h-2.5 text-gray-400 hover:text-red-500" />
                    </button>
                  )
                }
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function AddedBlocksPreview({ blocks, onRemove, sectionId }: {
  blocks: { id: string; label: string; icon: React.ComponentType<{ className?: string }>; category: string; placement?: string; sampleLabel?: string; sampleValue?: string }[];
  onRemove: (blockId: string, sectionId: string) => void;
  sectionId: string;
}) {
  if (blocks.length === 0) return null;
  return (
    <div className="mt-4 pt-3 border-t border-dashed border-indigo-200">
      <div className="flex items-center gap-1.5 mb-2">
        <Plus className="w-3 h-3 text-indigo-500" />
        <span className="text-[10px] text-indigo-600 uppercase tracking-wider" style={{ fontWeight: 600 }}>Added Fields</span>
        <span className="text-[9px] text-indigo-400 bg-indigo-50 px-1.5 py-0.5 rounded-full" style={{ fontWeight: 500 }}>{blocks.length}</span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
        {blocks.map((block) => {
          const Icon = block.icon;
          const meta = blockPlacementMap[block.id];
          return (
            <div key={block.id} className="group transition-all">
              <div className="px-2.5 py-0.5">
                <div className="flex items-center gap-1.5 mb-1">
                  <Icon className="w-3 h-3 text-indigo-500 shrink-0" />
                  <p className="text-[10px] text-gray-500 truncate" style={{ fontWeight: 500 }}>{meta?.sampleLabel || block.label}</p>
                  <span className="text-[7px] bg-indigo-500 text-white px-1 rounded-sm shrink-0" style={{ fontWeight: 700 }}>NEW</span>
                  <button
                    onClick={(e) => { e.stopPropagation(); onRemove(block.id, sectionId); }}
                    className="ml-auto p-0.5 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-50 rounded shrink-0"
                  >
                    <X className="w-2.5 h-2.5 text-gray-400 hover:text-red-500" />
                  </button>
                </div>
                <div className="flex items-center gap-1.5 border-b border-indigo-200 pb-1">
                  <span className="text-[12px] text-indigo-600 flex-1" style={{ fontWeight: 500 }}>{meta?.sampleValue || "—"}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ValidationItem({ type, title, desc, onClick }: { type: "pass" | "warn" | "error"; title: string; desc: string; onClick: () => void }) {
  const styles = {
    pass: { bg: "bg-emerald-50 border-emerald-200 hover:bg-emerald-100", icon: <Check className="w-3.5 h-3.5 text-emerald-600 mt-0.5 shrink-0" />, text: "text-emerald-800", sub: "text-emerald-700" },
    warn: { bg: "bg-amber-50 border-amber-200 hover:bg-amber-100", icon: <AlertTriangle className="w-3.5 h-3.5 text-amber-600 mt-0.5 shrink-0" />, text: "text-amber-800", sub: "text-amber-700" },
    error: { bg: "bg-red-50 border-red-200 hover:bg-red-100", icon: <X className="w-3.5 h-3.5 text-red-500 mt-0.5 shrink-0" />, text: "text-red-800", sub: "text-red-700" },
  };
  const s = styles[type];
  return (
    <button onClick={onClick} className={`w-full flex items-start gap-2 p-2.5 rounded-lg border text-left transition-colors ${s.bg}`}>
      {s.icon}
      <div>
        <p className={`text-[11px] ${s.text}`} style={{ fontWeight: 500 }}>{title}</p>
        <p className={`text-[10px] ${s.sub}`}>{desc}</p>
      </div>
    </button>
  );
}
