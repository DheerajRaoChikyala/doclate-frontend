import React, { useState, useCallback, useRef } from "react";
import {
  X,
  Printer,
  FileText,
  Check,
  GripVertical,
  ZoomIn,
  ZoomOut,
  Download,
  ArrowUp,
  ArrowDown,
  CheckSquare,
  Square,
  Hash,
  Building2,
  MapPin,
  Table,
  Scale,
  Shield,
  Type,
  Minus,
  Layers,
  RotateCcw,
} from "lucide-react";
import { toast } from "sonner";
import type { CanvasBlock } from "./canvas-mode";

// ── Types ──
type PageSize = "A4" | "Letter" | "Legal";
type PageOrientation = "Portrait" | "Landscape";

interface PrintLayoutBuilderProps {
  blocks: CanvasBlock[];
  docType: string;
  onClose: () => void;
}

const PAGE_DIMS: Record<PageSize, { w: number; h: number }> = {
  A4: { w: 816, h: 1056 },
  Letter: { w: 816, h: 1056 },
  Legal: { w: 816, h: 1344 },
};

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Building2, Hash, MapPin, Table, Scale, Shield, FileText, Type, Minus, Layers,
};

const MARGIN = 60; // px padding inside page

// ── Auto-layout algorithm ──
function autoLayout(
  selectedBlocks: CanvasBlock[],
  pageSize: PageSize,
  orientation: PageOrientation
): { pages: CanvasBlock[][]; pageWidth: number; pageHeight: number } {
  const dims = PAGE_DIMS[pageSize];
  const pageWidth = orientation === "Landscape" ? dims.h : dims.w;
  const pageHeight = orientation === "Landscape" ? dims.w : dims.h;
  const usableW = pageWidth - MARGIN * 2;
  const usableH = pageHeight - MARGIN * 2;

  // Scale blocks to fit page width, maintain aspect ratio
  const scaledBlocks = selectedBlocks.map((b) => {
    const scale = Math.min(1, usableW / b.width);
    return {
      ...b,
      width: Math.round(b.width * scale),
      height: Math.round(b.height * scale),
    };
  });

  // Paginate: fill pages top-to-bottom
  const pages: CanvasBlock[][] = [[]];
  let currentY = 0;
  const GAP = 16;

  scaledBlocks.forEach((block) => {
    if (currentY + block.height > usableH && pages[pages.length - 1].length > 0) {
      pages.push([]);
      currentY = 0;
    }
    const placedBlock = {
      ...block,
      x: MARGIN,
      y: MARGIN + currentY,
    };
    pages[pages.length - 1].push(placedBlock);
    currentY += block.height + GAP;
  });

  return { pages, pageWidth, pageHeight };
}

// ── Print Layout Builder ──
export function PrintLayoutBuilder({ blocks, docType, onClose }: PrintLayoutBuilderProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedBlockIds, setSelectedBlockIds] = useState<Set<string>>(() => new Set(blocks.map((b) => b.id)));
  const [pageSize, setPageSize] = useState<PageSize>("A4");
  const [orientation, setOrientation] = useState<PageOrientation>("Portrait");
  const [previewZoom, setPreviewZoom] = useState(60);
  const [currentPreviewPage, setCurrentPreviewPage] = useState(0);
  const [blockOrder, setBlockOrder] = useState<string[]>(() => blocks.map((b) => b.id));
  const [dragIdx, setDragIdx] = useState<number | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);

  // ── Derived data ──
  const orderedSelected = blockOrder
    .filter((id) => selectedBlockIds.has(id))
    .map((id) => blocks.find((b) => b.id === id)!)
    .filter(Boolean);

  const layout = autoLayout(orderedSelected, pageSize, orientation);

  // ── Handlers ──
  const toggleBlock = (id: string) => {
    setSelectedBlockIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  };

  const selectAll = () => setSelectedBlockIds(new Set(blocks.map((b) => b.id)));
  const deselectAll = () => setSelectedBlockIds(new Set());

  const moveBlockInOrder = useCallback((from: number, to: number) => {
    setBlockOrder((prev) => {
      const next = [...prev];
      const [moved] = next.splice(from, 1);
      next.splice(to, 0, moved);
      return next;
    });
  }, []);

  const handlePrint = useCallback(() => {
    toast.success("Preparing print...", { description: `${layout.pages.length} page(s) at ${pageSize} ${orientation}` });
    setTimeout(() => {
      window.print();
    }, 500);
  }, [layout.pages.length, pageSize, orientation]);

  const handleExportPDF = useCallback(() => {
    toast.success("Exporting PDF...", { description: `${orderedSelected.length} blocks across ${layout.pages.length} page(s)` });
  }, [orderedSelected.length, layout.pages.length]);

  return (
    <div className="fixed inset-0 z-50 flex">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />

      {/* Modal */}
      <div className="relative z-10 flex flex-col bg-white w-full max-w-5xl mx-auto my-4 rounded-2xl shadow-2xl border border-gray-200 overflow-hidden">
        {/* ── Header ── */}
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-indigo-100 flex items-center justify-center">
              <Printer className="w-4.5 h-4.5 text-indigo-600" />
            </div>
            <div>
              <p className="text-[15px] text-gray-900" style={{ fontWeight: 600 }}>Print Layout Builder</p>
              <p className="text-[11px] text-gray-500">{docType} — Select blocks, choose layout, preview & print</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {/* Step indicator */}
            <div className="flex items-center gap-1.5">
              {[1, 2, 3].map((s) => (
                <button
                  key={s}
                  onClick={() => setStep(s as 1 | 2 | 3)}
                  className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] transition-colors ${
                    step === s
                      ? "bg-indigo-100 text-indigo-700"
                      : step > s
                        ? "bg-emerald-50 text-emerald-600"
                        : "bg-gray-100 text-gray-400"
                  }`}
                  style={{ fontWeight: 600 }}
                >
                  {step > s ? <Check className="w-3 h-3" /> : <span className="w-3 h-3 flex items-center justify-center">{s}</span>}
                  {s === 1 ? "Select" : s === 2 ? "Layout" : "Preview"}
                </button>
              ))}
            </div>
            <button onClick={onClose} className="p-1.5 hover:bg-gray-100 rounded-lg">
              <X className="w-4 h-4 text-gray-400" />
            </button>
          </div>
        </div>

        {/* ── Content ── */}
        <div className="flex-1 overflow-hidden flex min-h-0">
          {/* Step 1: Select blocks */}
          {step === 1 && (
            <div className="flex-1 overflow-y-auto p-6">
              <div className="max-w-2xl mx-auto">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-[13px] text-gray-900" style={{ fontWeight: 600 }}>Select Blocks to Print</p>
                    <p className="text-[11px] text-gray-500 mt-0.5">Choose which blocks to include in the printed layout. Drag to reorder.</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={selectAll} className="text-[10px] text-indigo-600 hover:text-indigo-700 px-2 py-1 rounded hover:bg-indigo-50" style={{ fontWeight: 500 }}>
                      Select All
                    </button>
                    <button onClick={deselectAll} className="text-[10px] text-gray-500 hover:text-gray-700 px-2 py-1 rounded hover:bg-gray-100" style={{ fontWeight: 500 }}>
                      Clear
                    </button>
                  </div>
                </div>
                <div className="space-y-1.5">
                  {blockOrder.map((id, idx) => {
                    const block = blocks.find((b) => b.id === id);
                    if (!block) return null;
                    const isSelected = selectedBlockIds.has(id);
                    const IconComp = ICON_MAP[block.icon] || Hash;
                    return (
                      <div
                        key={id}
                        className={`flex items-center gap-3 px-3 py-2.5 rounded-xl border transition-all cursor-pointer ${
                          isSelected
                            ? "bg-indigo-50/50 border-indigo-200 ring-1 ring-indigo-100"
                            : "bg-white border-gray-200 hover:border-gray-300"
                        }`}
                        onClick={() => toggleBlock(id)}
                      >
                        {/* Drag handle */}
                        <div
                          className="p-0.5 cursor-grab text-gray-300 hover:text-gray-500 shrink-0"
                          onMouseDown={(e) => {
                            e.stopPropagation();
                            setDragIdx(idx);
                          }}
                        >
                          <GripVertical className="w-3.5 h-3.5" />
                        </div>

                        {/* Checkbox */}
                        {isSelected ? (
                          <CheckSquare className="w-4 h-4 text-indigo-500 shrink-0" />
                        ) : (
                          <Square className="w-4 h-4 text-gray-300 shrink-0" />
                        )}

                        {/* Icon + label */}
                        <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0" style={{ backgroundColor: block.color }}>
                          <IconComp className="w-3.5 h-3.5 text-gray-600" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className={`text-[12px] truncate ${isSelected ? "text-gray-900" : "text-gray-500"}`} style={{ fontWeight: 500 }}>{block.label}</p>
                          <p className="text-[9px] text-gray-400">{block.width} x {block.height}px</p>
                        </div>

                        {/* Order controls */}
                        <div className="flex items-center gap-0.5 shrink-0">
                          <button
                            onClick={(e) => { e.stopPropagation(); if (idx > 0) moveBlockInOrder(idx, idx - 1); }}
                            className="p-0.5 hover:bg-gray-200 rounded text-gray-400"
                            disabled={idx === 0}
                          >
                            <ArrowUp className="w-3 h-3" />
                          </button>
                          <button
                            onClick={(e) => { e.stopPropagation(); if (idx < blockOrder.length - 1) moveBlockInOrder(idx, idx + 1); }}
                            className="p-0.5 hover:bg-gray-200 rounded text-gray-400"
                            disabled={idx === blockOrder.length - 1}
                          >
                            <ArrowDown className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="mt-4 p-3 bg-gray-50 rounded-xl border border-gray-200">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] text-gray-600" style={{ fontWeight: 500 }}>
                      {selectedBlockIds.size} of {blocks.length} blocks selected
                    </span>
                    <button
                      onClick={() => { if (selectedBlockIds.size > 0) setStep(2); else toast.info("Select at least one block"); }}
                      className="px-4 py-2 bg-indigo-600 text-white rounded-xl text-[12px] hover:bg-indigo-700 transition-colors"
                      style={{ fontWeight: 600 }}
                    >
                      Next: Choose Layout
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Choose layout */}
          {step === 2 && (
            <div className="flex-1 overflow-y-auto p-6">
              <div className="max-w-lg mx-auto">
                <p className="text-[13px] text-gray-900 mb-1" style={{ fontWeight: 600 }}>Choose Page Layout</p>
                <p className="text-[11px] text-gray-500 mb-6">Select page size and orientation for printing.</p>

                {/* Page size */}
                <div className="mb-6">
                  <p className="text-[10px] text-gray-400 uppercase tracking-wider mb-2" style={{ fontWeight: 600 }}>Page Size</p>
                  <div className="grid grid-cols-3 gap-3">
                    {(["A4", "Letter", "Legal"] as PageSize[]).map((size) => (
                      <button
                        key={size}
                        onClick={() => setPageSize(size)}
                        className={`px-4 py-3 rounded-xl border-2 text-center transition-all ${
                          pageSize === size
                            ? "border-indigo-500 bg-indigo-50/50 text-indigo-700"
                            : "border-gray-200 bg-white text-gray-600 hover:border-gray-300"
                        }`}
                      >
                        <p className="text-[13px]" style={{ fontWeight: 600 }}>{size}</p>
                        <p className="text-[9px] text-gray-400 mt-0.5">
                          {size === "A4" ? "210 x 297mm" : size === "Letter" ? "8.5 x 11 in" : "8.5 x 14 in"}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Orientation */}
                <div className="mb-6">
                  <p className="text-[10px] text-gray-400 uppercase tracking-wider mb-2" style={{ fontWeight: 600 }}>Orientation</p>
                  <div className="grid grid-cols-2 gap-3">
                    {(["Portrait", "Landscape"] as PageOrientation[]).map((ori) => (
                      <button
                        key={ori}
                        onClick={() => setOrientation(ori)}
                        className={`px-4 py-4 rounded-xl border-2 flex flex-col items-center gap-2 transition-all ${
                          orientation === ori
                            ? "border-indigo-500 bg-indigo-50/50 text-indigo-700"
                            : "border-gray-200 bg-white text-gray-600 hover:border-gray-300"
                        }`}
                      >
                        <div className={`bg-gray-200 rounded ${ori === "Portrait" ? "w-8 h-11" : "w-11 h-8"} ${orientation === ori ? "bg-indigo-300" : ""}`} />
                        <p className="text-[12px]" style={{ fontWeight: 600 }}>{ori}</p>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Summary */}
                <div className="p-4 bg-gray-50 rounded-xl border border-gray-200 mb-4">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-gray-500">Estimated pages:</span>
                    <span className="text-indigo-600" style={{ fontWeight: 600 }}>{layout.pages.length}</span>
                  </div>
                  <div className="flex items-center justify-between text-[11px] mt-1">
                    <span className="text-gray-500">Blocks included:</span>
                    <span className="text-gray-700" style={{ fontWeight: 500 }}>{orderedSelected.length}</span>
                  </div>
                  <div className="flex items-center justify-between text-[11px] mt-1">
                    <span className="text-gray-500">Paper:</span>
                    <span className="text-gray-700" style={{ fontWeight: 500 }}>{pageSize} {orientation}</span>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button onClick={() => setStep(1)} className="px-4 py-2.5 text-gray-500 text-[12px] hover:bg-gray-100 rounded-xl transition-colors" style={{ fontWeight: 500 }}>
                    Back
                  </button>
                  <button
                    onClick={() => setStep(3)}
                    className="flex-1 px-4 py-2.5 bg-indigo-600 text-white rounded-xl text-[12px] hover:bg-indigo-700 transition-colors"
                    style={{ fontWeight: 600 }}
                  >
                    Preview & Print
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Preview */}
          {step === 3 && (
            <div className="flex-1 flex flex-col min-h-0">
              {/* Preview toolbar */}
              <div className="px-4 py-2 border-b border-gray-100 flex items-center gap-3 shrink-0 bg-gray-50">
                <button onClick={() => setStep(2)} className="text-[11px] text-gray-500 hover:text-gray-700 px-2 py-1 rounded hover:bg-gray-200" style={{ fontWeight: 500 }}>
                  Back
                </button>
                <div className="w-px h-4 bg-gray-200" />
                {/* Page nav */}
                <div className="flex items-center gap-1.5 text-[11px] text-gray-600">
                  <span style={{ fontWeight: 500 }}>Page {currentPreviewPage + 1} of {layout.pages.length}</span>
                  <div className="flex items-center gap-0.5 ml-1">
                    {layout.pages.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setCurrentPreviewPage(i)}
                        className={`w-5 h-5 rounded text-[9px] transition-colors ${
                          i === currentPreviewPage ? "bg-indigo-500 text-white" : "bg-gray-200 text-gray-500 hover:bg-gray-300"
                        }`}
                        style={{ fontWeight: 600 }}
                      >
                        {i + 1}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex-1" />
                {/* Zoom */}
                <div className="flex items-center gap-1">
                  <button onClick={() => setPreviewZoom(Math.max(30, previewZoom - 10))} className="p-1 hover:bg-gray-200 rounded">
                    <ZoomOut className="w-3 h-3 text-gray-500" />
                  </button>
                  <span className="text-[10px] text-gray-500 w-7 text-center" style={{ fontWeight: 500 }}>{previewZoom}%</span>
                  <button onClick={() => setPreviewZoom(Math.min(150, previewZoom + 10))} className="p-1 hover:bg-gray-200 rounded">
                    <ZoomIn className="w-3 h-3 text-gray-500" />
                  </button>
                  <button onClick={() => setPreviewZoom(60)} className="p-1 hover:bg-gray-200 rounded ml-1" title="Reset zoom">
                    <RotateCcw className="w-3 h-3 text-gray-500" />
                  </button>
                </div>
                <div className="w-px h-4 bg-gray-200" />
                <button
                  onClick={handleExportPDF}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-[11px] text-gray-700 hover:bg-gray-200 rounded-lg transition-colors"
                  style={{ fontWeight: 500 }}
                >
                  <Download className="w-3.5 h-3.5" /> Export PDF
                </button>
                <button
                  onClick={handlePrint}
                  className="flex items-center gap-1.5 px-4 py-1.5 bg-indigo-600 text-white text-[11px] rounded-lg hover:bg-indigo-700 transition-colors"
                  style={{ fontWeight: 600 }}
                >
                  <Printer className="w-3.5 h-3.5" /> Print
                </button>
              </div>

              {/* Preview area */}
              <div ref={previewRef} className="flex-1 overflow-auto bg-[#3a3a4a] flex justify-center p-8">
                <div className="flex flex-col gap-8" style={{ transform: `scale(${previewZoom / 100})`, transformOrigin: "top center" }}>
                  {layout.pages.map((pageBlocks, pageIdx) => (
                    <div
                      key={pageIdx}
                      className={`bg-white shadow-2xl relative ${pageIdx === currentPreviewPage ? "ring-2 ring-indigo-400" : ""}`}
                      style={{
                        width: layout.pageWidth,
                        height: layout.pageHeight,
                        borderRadius: 4,
                      }}
                      onClick={() => setCurrentPreviewPage(pageIdx)}
                    >
                      {/* Page number */}
                      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 text-[9px] text-gray-400" style={{ fontWeight: 500 }}>
                        Page {pageIdx + 1}
                      </div>
                      {/* Margin guides */}
                      <div className="absolute border border-dashed border-gray-200 pointer-events-none" style={{ top: MARGIN, left: MARGIN, right: MARGIN, bottom: MARGIN, borderRadius: 4 }} />

                      {/* Blocks on this page */}
                      {pageBlocks.map((block) => {
                        const IconComp = ICON_MAP[block.icon] || Hash;
                        return (
                          <div
                            key={block.id}
                            className="absolute rounded-lg border border-gray-200 overflow-hidden"
                            style={{
                              left: block.x,
                              top: block.y,
                              width: block.width,
                              height: block.height,
                              backgroundColor: block.color,
                            }}
                          >
                            <div className="flex items-center gap-1.5 px-2.5 pt-2 pb-1">
                              <IconComp className="w-3 h-3 text-gray-500 shrink-0" />
                              <span className="text-[10px] text-gray-700 truncate" style={{ fontWeight: 600 }}>{block.label}</span>
                            </div>
                            <div className="px-3 py-1 text-[9px] text-gray-500 overflow-hidden" style={{ maxHeight: block.height - 32 }}>
                              {block.content}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}