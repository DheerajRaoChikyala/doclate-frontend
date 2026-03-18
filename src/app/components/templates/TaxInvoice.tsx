/**
 * TaxInvoice — authoritative canvas renderer for Tax Invoice documents.
 *
 * Rules:
 * - Every selectable region has data-block-id with a canonical group.kebab-case ID.
 * - Clicking any region calls onSelectBlock(canonicalId).
 * - Optional sections (addons) render only when enabledBlocks[id] === true.
 * - previewMode hides all editing chrome (collaborative highlights, edit buttons, etc.).
 * - Never hardcode selection ring positions — use data-block-id + SelectionOverlay.
 */

import React from "react";
import {
  Calendar, GripVertical, Plus, Pencil, FileText, PenLine, Check,
  BadgeCheck, Send, Shield, Stamp, Users, Download, Layers,
  Table, ArrowUp, ChevronDown, X, Package, Scale, Globe,
} from "lucide-react";
import { CollaborativeHighlight } from "../collaborative-presence";
import { SpreadsheetBlock, type SpreadsheetHandle } from "../spreadsheet-block";
import type { TemplateCanvasData } from "../../data/template-structures";

// ─────────────────────────────────────────────────────────────────────────────
// TYPES
// ─────────────────────────────────────────────────────────────────────────────

export interface AddedBlockInfo {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  category: string;
  placement: string;
  sampleValues?: string[];
  sampleLabel?: string;
  sampleValue?: string;
}

export interface TaxInvoiceProps {
  canvasData: TemplateCanvasData;

  // Selection
  selectedBlockId: string | null;
  onSelectBlock: (id: string) => void;

  // Block enable/disable (addon sections)
  enabledBlocks: Record<string, boolean>;

  // Added blocks (from inspector recommendations)
  getAddedBlocksForSection: (sectionId: string) => AddedBlockInfo[];
  onRemoveBlock: (blockId: string, sectionId: string) => void;

  // UI state
  previewMode: boolean;
  isLandscapeLayout: boolean;

  // Line items display mode
  lineItemsMode: "table" | "spreadsheet";
  onSetLineItemsMode: (mode: "table" | "spreadsheet") => void;

  // Spreadsheet props
  spreadsheetRef: React.RefObject<SpreadsheetHandle>;
  spreadsheetExpanded: boolean;
  onToggleSpreadsheetExpand: () => void;
  spreadsheetBlockHeight: number;
  onSpreadsheetHeightChange: (h: number) => void;
  showSpreadsheetExport: boolean;
  onSetShowSpreadsheetExport: (v: boolean) => void;

  // Field interaction (for floating toolbar)
  onFieldClick: (e: React.MouseEvent, fieldId: string) => void;
  onSpreadsheetFocus: (rect: DOMRect) => void;

  // Tap-to-place (mobile)
  armedField: string | null;
  onTapToPlace: (blockId: string) => void;

  // Signing integration
  signingRequest: {
    id: string;
    requestId: string;
    status: string;
    uvc?: string;
    docId?: string;
  } | null;
  signingProgress: {
    percent: number;
    signers: Array<{ name: string; status: string }>;
  } | null;
  signingStatusLabels: Record<string, string>;
  signingStatusColors: Record<string, { text: string; bg: string; dot?: string }>;
  signerStatusLabels: Record<string, string>;

  onNavigate: (path: string) => void;
  docId: string;
}

// ─────────────────────────────────────────────────────────────────────────────
// CANVAS BLOCK WRAPPER
// Each selectable region is wrapped with this component.
// It sets data-block-id, id="canvas-{id}", selection ring, and click handler.
// ─────────────────────────────────────────────────────────────────────────────

function CanvasBlock({
  id, selectedBlockId, onSelect, className = "", children,
}: {
  id: string;
  selectedBlockId: string | null;
  onSelect: (id: string) => void;
  className?: string;
  children: React.ReactNode;
}) {
  const isSelected = selectedBlockId === id;
  return (
    <div
      data-block-id={id}
      id={`canvas-${id}`}
      onClick={(e) => { e.stopPropagation(); onSelect(id); }}
      className={`relative p-3 -m-3 rounded-lg transition-all cursor-pointer ${
        isSelected
          ? "ring-2 ring-indigo-400/30 bg-indigo-50/20"
          : "hover:ring-1 hover:ring-gray-200"
      } ${className}`}
    >
      {children}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// FIELD CELL — compact label + value display
// ─────────────────────────────────────────────────────────────────────────────

function FieldCell({
  id, label, value, trailing, selectedBlockId, onSelect, onClick,
}: {
  id?: string;
  label: string;
  value: string;
  trailing?: React.ReactNode;
  selectedBlockId?: string | null;
  onSelect?: (id: string) => void;
  onClick?: (e: React.MouseEvent) => void;
}) {
  const isSelectable = !!id && !!onSelect;
  const isSelected = isSelectable && selectedBlockId === id;

  return (
    <div
      {...(id ? { "data-block-id": id } : {})}
      onClick={(e) => {
        if (isSelectable) { e.stopPropagation(); onSelect!(id!); }
        onClick?.(e);
      }}
      className={`${isSelectable ? "cursor-pointer rounded p-1 -m-1 transition-all" : ""} ${
        isSelected ? "ring-2 ring-indigo-400/30 bg-indigo-50/20" : ""
      }`}
    >
      <p className="text-[10px] text-gray-500 mb-1" style={{ fontWeight: 500 }}>{label}</p>
      <div className="flex items-center gap-1.5 border-b border-gray-200 pb-1">
        <span className="text-[12px] text-indigo-600 flex-1" style={{ fontWeight: 500 }}>{value}</span>
        {trailing}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// ADDED BLOCKS PREVIEW — shows injected blocks within a section
// ─────────────────────────────────────────────────────────────────────────────

function AddedBlocksPreview({
  blocks, onRemove, sectionId,
}: {
  blocks: AddedBlockInfo[];
  onRemove: (blockId: string, sectionId: string) => void;
  sectionId: string;
}) {
  if (blocks.length === 0) return null;
  return (
    <div className="mt-4 pt-3 border-t border-dashed border-indigo-200">
      <div className="flex items-center gap-1.5 mb-2">
        <Plus className="w-3 h-3 text-indigo-500" />
        <span className="text-[10px] text-indigo-600 uppercase tracking-wider" style={{ fontWeight: 600 }}>
          Added Fields
        </span>
        <span className="text-[9px] text-indigo-400 bg-indigo-50 px-1.5 py-0.5 rounded-full" style={{ fontWeight: 500 }}>
          {blocks.length}
        </span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
        {blocks.map((block) => {
          const Icon = block.icon;
          return (
            <div key={block.id} className="group transition-all">
              <div className="px-2.5 py-0.5">
                <div className="flex items-center gap-1.5 mb-1">
                  <Icon className="w-3 h-3 text-indigo-500 shrink-0" />
                  <p className="text-[10px] text-gray-500 truncate" style={{ fontWeight: 500 }}>
                    {block.sampleLabel || block.label}
                  </p>
                  <span className="text-[7px] bg-indigo-500 text-white px-1 rounded-sm shrink-0" style={{ fontWeight: 700 }}>NEW</span>
                  <button
                    onClick={(e) => { e.stopPropagation(); onRemove(block.id, sectionId); }}
                    className="ml-auto p-0.5 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-50 rounded shrink-0"
                  >
                    <X className="w-2.5 h-2.5 text-gray-400 hover:text-red-500" />
                  </button>
                </div>
                <div className="flex items-center gap-1.5 border-b border-indigo-200 pb-1">
                  <span className="text-[12px] text-indigo-600 flex-1" style={{ fontWeight: 500 }}>
                    {block.sampleValue || "—"}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// MAIN COMPONENT
// ─────────────────────────────────────────────────────────────────────────────

export function TaxInvoice({
  canvasData,
  selectedBlockId,
  onSelectBlock,
  enabledBlocks,
  getAddedBlocksForSection,
  onRemoveBlock,
  previewMode,
  isLandscapeLayout,
  lineItemsMode,
  onSetLineItemsMode,
  spreadsheetRef,
  spreadsheetExpanded,
  onToggleSpreadsheetExpand,
  spreadsheetBlockHeight,
  onSpreadsheetHeightChange,
  showSpreadsheetExport,
  onSetShowSpreadsheetExport,
  onFieldClick,
  onSpreadsheetFocus,
  armedField,
  onTapToPlace,
  signingRequest,
  signingProgress,
  signingStatusLabels,
  signingStatusColors,
  signerStatusLabels,
  onNavigate,
  docId,
}: TaxInvoiceProps) {
  // Grid layout adapts to orientation
  const gridColsClass = isLandscapeLayout
    ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
    : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";
  const gridCols2Class = isLandscapeLayout ? "grid-cols-1 sm:grid-cols-3" : "grid-cols-1 sm:grid-cols-2";
  const summaryWidthClass = isLandscapeLayout ? "w-96" : "w-72";
  const tableMinWidth = isLandscapeLayout ? "min-w-[700px]" : "min-w-[500px]";

  // Helper: wrap onSelectBlock with armedField tap-to-place
  const handleSelect = (id: string) => {
    onSelectBlock(id);
    if (armedField) onTapToPlace(id);
  };

  // ── Special notices (e.g. RCM applicable) ──
  if (canvasData.specialNotices && canvasData.specialNotices.length > 0) {
    /* rendered inline below */
  }

  return (
    <div>
      {/* Special notices */}
      {canvasData.specialNotices && canvasData.specialNotices.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {canvasData.specialNotices.map((notice, i) => (
            <span
              key={i}
              className="text-[10px] px-2.5 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200"
              style={{ fontWeight: 500 }}
            >
              {notice}
            </span>
          ))}
        </div>
      )}

      {/* ── COMPANY HEADER ── data-block-id="billing.company-header" */}
      <CanvasBlock
        id="billing.company-header"
        selectedBlockId={selectedBlockId}
        onSelect={handleSelect}
      >
        {!previewMode && (
          <CollaborativeHighlight section="Company Header" editorName="Ravi K." color="#10b981" />
        )}
        <div
          className="flex items-start justify-between cursor-text"
          onClick={(e) => onFieldClick(e, "billing.company-header")}
        >
          <div>
            <h1 className="text-[20px] text-gray-900" style={{ fontWeight: 700 }}>
              {canvasData.companyName}
            </h1>
            <p className="text-[11px] text-gray-500 mt-0.5">{canvasData.companyGSTIN}</p>
            <p className="text-[11px] text-gray-500">{canvasData.companyAddress}</p>
            <p className="text-[11px] text-gray-500">{canvasData.companyContact}</p>
          </div>
          <div className="flex flex-col items-end gap-1.5">
            <div className="w-12 h-12 bg-indigo-50 rounded-full flex items-center justify-center shrink-0">
              <FileText className="w-5 h-5 text-indigo-500" />
            </div>
            <span className="text-[9px] text-indigo-600 tracking-wider" style={{ fontWeight: 700 }}>
              {canvasData.headerAccentLabel}
            </span>
          </div>
        </div>
        <div className="border-b-2 border-indigo-500 mt-4" />
        <AddedBlocksPreview
          blocks={getAddedBlocksForSection("billing.company-header")}
          onRemove={onRemoveBlock}
          sectionId="billing.company-header"
        />
      </CanvasBlock>

      {/* ── INVOICE DETAILS (invoice no, date, terms, etc.) ── */}
      <div className="mt-6">
        <div className={`grid ${gridColsClass} gap-3 lg:gap-4 text-[12px]`}>
          {/* Invoice Number — data-block-id="billing.invoice-no" */}
          <FieldCell
            id="billing.invoice-no"
            label={canvasData.documentNumberLabel}
            value={canvasData.documentNumberValue}
            selectedBlockId={selectedBlockId}
            onSelect={handleSelect}
            onClick={(e) => onFieldClick(e, "billing.invoice-no")}
          />
          {/* Invoice Date — data-block-id="billing.invoice-date" */}
          <FieldCell
            id="billing.invoice-date"
            label={canvasData.documentDateLabel}
            value={canvasData.documentDateValue}
            trailing={<Calendar className="w-3 h-3 text-gray-400" />}
            selectedBlockId={selectedBlockId}
            onSelect={handleSelect}
            onClick={(e) => onFieldClick(e, "billing.invoice-date")}
          />
          {/* Extra header fields (terms, due date, place of supply, etc.) */}
          {canvasData.extraHeaderFields.map((f, i) => {
            // Map known field labels to canonical IDs
            const canonicalId =
              f.label.toLowerCase().includes("terms") ? "billing.terms" :
              f.label.toLowerCase().includes("due") ? "billing.due-date" :
              f.label.toLowerCase().includes("supply") ? "billing.place-of-supply" :
              `billing.extra-${i}`;
            return (
              <FieldCell
                key={f.label}
                id={canonicalId}
                label={f.label}
                value={f.value}
                selectedBlockId={selectedBlockId}
                onSelect={handleSelect}
                onClick={(e) => onFieldClick(e, canonicalId)}
              />
            );
          })}
        </div>
        <AddedBlocksPreview
          blocks={getAddedBlocksForSection("billing.invoice-details")}
          onRemove={onRemoveBlock}
          sectionId="billing.invoice-details"
        />
      </div>

      {/* ── BILLING ADDRESS (Recipient) ── data-block-id="billing.billing-address" */}
      <CanvasBlock
        id="billing.billing-address"
        selectedBlockId={selectedBlockId}
        onSelect={handleSelect}
        className="mt-6"
      >
        <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-3" style={{ fontWeight: 600 }}>
          {canvasData.partyLabel}
        </p>
        <div className={`grid ${gridColsClass} gap-3 lg:gap-4 text-[12px]`}>
          {canvasData.partyFields.map((f) => (
            <FieldCell
              key={f.label}
              label={f.label}
              value={f.value}
              onClick={(e) => onFieldClick(e, `party-${f.label}`)}
            />
          ))}
        </div>
        {/* Shipping address visible when addon enabled OR canvasData opts in */}
        {(() => {
          const showShipping = enabledBlocks["billing.shipping-address"] === true || canvasData.showShippingAddress;
          return (
            <div className={`grid ${showShipping ? gridCols2Class : "grid-cols-1"} gap-3 lg:gap-4 mt-4 text-[12px]`}>
              <div>
                <p className="text-[10px] text-gray-500 mb-1" style={{ fontWeight: 500 }}>Billing Address:</p>
                <div className="flex items-start gap-2">
                  <p className="text-gray-700 flex-1">{canvasData.partyBillingAddress}</p>
                  {!previewMode && (
                    <button className="p-1 hover:bg-gray-100 rounded shrink-0">
                      <Pencil className="w-3 h-3 text-gray-400" />
                    </button>
                  )}
                </div>
              </div>
              {showShipping && (
                <div>
                  <p className="text-[10px] text-gray-500 mb-1" style={{ fontWeight: 500 }}>Shipping Address *:</p>
                  <div className="flex items-start gap-2">
                    <p className="text-gray-700 flex-1">{canvasData.partyShippingAddress}</p>
                    {!previewMode && (
                      <button className="p-1 hover:bg-gray-100 rounded shrink-0">
                        <Pencil className="w-3 h-3 text-gray-400" />
                      </button>
                    )}
                  </div>
                  {!previewMode && (
                    <label className="flex items-center gap-1.5 mt-1.5">
                      <input type="checkbox" defaultChecked className="rounded border-gray-300 text-indigo-500 w-3.5 h-3.5" />
                      <span className="text-[10px] text-gray-500">Same as Billing Address</span>
                    </label>
                  )}
                </div>
              )}
            </div>
          );
        })()}
        <AddedBlocksPreview
          blocks={getAddedBlocksForSection("billing.billing-address")}
          onRemove={onRemoveBlock}
          sectionId="billing.billing-address"
        />
      </CanvasBlock>

      {/* ── LINE ITEMS TABLE ── data-block-id="items.product-grid" */}
      <CanvasBlock
        id="items.product-grid"
        selectedBlockId={selectedBlockId}
        onSelect={handleSelect}
        className="mt-6"
      >
        {!previewMode && (
          <CollaborativeHighlight section="Line Items" editorName="Arjun M." color="#3b82f6" />
        )}

        {/* View toggle: Table vs Spreadsheet */}
        <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
          <p className="text-[10px] text-gray-500 uppercase tracking-wider" style={{ fontWeight: 600 }}>
            Line Items
          </p>
          {!previewMode && (
            <div className="flex items-center gap-2">
              {/* Import / Export (spreadsheet mode) */}
              {lineItemsMode === "spreadsheet" && (
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => spreadsheetRef.current?.importData()}
                    className="flex items-center gap-1 px-2 py-1 rounded-md text-[10px] text-gray-500 hover:bg-gray-100 hover:text-gray-700 transition-colors border border-gray-200"
                  >
                    <ArrowUp className="w-3 h-3" /> Import
                  </button>
                  <div className="relative">
                    <button
                      onClick={() => onSetShowSpreadsheetExport(!showSpreadsheetExport)}
                      className="flex items-center gap-1 px-2 py-1 rounded-md text-[10px] text-gray-500 hover:bg-gray-100 hover:text-gray-700 transition-colors border border-gray-200"
                    >
                      <Download className="w-3 h-3" /> Export <ChevronDown className="w-2.5 h-2.5" />
                    </button>
                    {showSpreadsheetExport && (
                      <div className="absolute right-0 top-full mt-1 w-44 bg-white rounded-lg shadow-xl border border-gray-200 py-1 z-30">
                        <div className="fixed inset-0 z-[-1]" onClick={() => onSetShowSpreadsheetExport(false)} />
                        {(["csv", "tsv", "json", "xlsx-csv"] as const).map((fmt) => (
                          <button
                            key={fmt}
                            onClick={() => { spreadsheetRef.current?.exportAs(fmt); onSetShowSpreadsheetExport(false); }}
                            className="w-full flex items-center gap-2 px-3 py-1.5 text-[11px] text-gray-700 hover:bg-gray-50"
                          >
                            <Download className="w-3 h-3 text-gray-400" />
                            {fmt === "xlsx-csv" ? "Excel-compatible CSV" : `Export as ${fmt.toUpperCase()}`}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}
              {/* Mode toggle */}
              <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-0.5">
                <button
                  onClick={() => onSetLineItemsMode("table")}
                  className={`px-2.5 py-1 rounded-md text-[10px] transition-all ${lineItemsMode === "table" ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-700"}`}
                  style={{ fontWeight: 500 }}
                >
                  <span className="flex items-center gap-1"><Table className="w-3 h-3" /> Table</span>
                </button>
                <button
                  onClick={() => onSetLineItemsMode("spreadsheet")}
                  className={`px-2.5 py-1 rounded-md text-[10px] transition-all ${lineItemsMode === "spreadsheet" ? "bg-white text-indigo-600 shadow-sm" : "text-gray-500 hover:text-gray-700"}`}
                  style={{ fontWeight: 500 }}
                >
                  <span className="flex items-center gap-1"><Layers className="w-3 h-3" /> Spreadsheet</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {lineItemsMode === "spreadsheet" ? (
          <SpreadsheetBlock
            ref={spreadsheetRef}
            id={`sheet-${docId}`}
            title="Tax Invoice — Line Items"
            expanded={spreadsheetExpanded}
            onToggleExpand={onToggleSpreadsheetExpand}
            blockHeight={spreadsheetBlockHeight}
            onBlockHeightChange={onSpreadsheetHeightChange}
            onCellSelect={(info) => onSpreadsheetFocus(info.rect)}
          />
        ) : (
          <LineItemsTable
            canvasData={canvasData}
            isLandscapeLayout={isLandscapeLayout}
            tableMinWidth={tableMinWidth}
            addedBlocks={getAddedBlocksForSection("items.product-grid")}
            onRemoveBlock={onRemoveBlock}
            onFieldClick={onFieldClick}
            previewMode={previewMode}
            onSetLineItemsMode={onSetLineItemsMode}
          />
        )}
      </CanvasBlock>

      {/* ── TAX SUMMARY / TOTALS ── data-block-id="items.tax-summary" */}
      <CanvasBlock
        id="items.tax-summary"
        selectedBlockId={selectedBlockId}
        onSelect={handleSelect}
        className="mt-6"
      >
        <TaxSummaryContent
          canvasData={canvasData}
          summaryWidthClass={summaryWidthClass}
          addedBlocks={getAddedBlocksForSection("items.tax-summary")}
          onRemoveBlock={onRemoveBlock}
        />
      </CanvasBlock>

      {/* ── PAYMENT DETAILS (addon) ── data-block-id="closing.payment-details" */}
      {enabledBlocks["closing.payment-details"] !== false && canvasData.showBankDetails && (
        <CanvasBlock
          id="closing.payment-details"
          selectedBlockId={selectedBlockId}
          onSelect={handleSelect}
          className="mt-6"
        >
          <PaymentDetailsContent
            canvasData={canvasData}
            addedBlocks={getAddedBlocksForSection("closing.payment-details")}
            onRemoveBlock={onRemoveBlock}
          />
        </CanvasBlock>
      )}

      {/* ── DECLARATION ── */}
      <div className="mt-6 text-[11px] text-gray-600 leading-relaxed">
        <p style={{ fontWeight: 600 }} className="text-gray-900 mb-1">Declaration</p>
        <p className="text-gray-500">{canvasData.declarationText}</p>
      </div>

      {/* ── SIGNATURE BLOCK (addon) ── data-block-id="closing.signature" */}
      {enabledBlocks["closing.signature"] !== false && (
        <CanvasBlock
          id="closing.signature"
          selectedBlockId={selectedBlockId}
          onSelect={handleSelect}
          className="mt-12"
        >
          <SignatureContent
            canvasData={canvasData}
            signingRequest={signingRequest}
            signingProgress={signingProgress}
            signingStatusLabels={signingStatusLabels}
            signingStatusColors={signingStatusColors}
            signerStatusLabels={signerStatusLabels}
            addedBlocks={getAddedBlocksForSection("closing.signature")}
            onRemoveBlock={onRemoveBlock}
            isLandscapeLayout={isLandscapeLayout}
            previewMode={previewMode}
            onNavigate={onNavigate}
            docId={docId}
          />
        </CanvasBlock>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// SUB-COMPONENTS (keep TaxInvoice readable)
// ─────────────────────────────────────────────────────────────────────────────

function LineItemsTable({
  canvasData, isLandscapeLayout, tableMinWidth, addedBlocks, onRemoveBlock, onFieldClick, previewMode, onSetLineItemsMode,
}: {
  canvasData: TemplateCanvasData;
  isLandscapeLayout: boolean;
  tableMinWidth: string;
  addedBlocks: AddedBlockInfo[];
  onRemoveBlock: (id: string, sectionId: string) => void;
  onFieldClick: (e: React.MouseEvent, fieldId: string) => void;
  previewMode: boolean;
  onSetLineItemsMode: (m: "table" | "spreadsheet") => void;
}) {
  const tableColumnBlocks = addedBlocks.filter((b) => b.placement === "table-column");
  const fieldBlocks = addedBlocks.filter((b) => b.placement !== "table-column");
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
                        {!previewMode && (
                          <button
                            onClick={(e) => { e.stopPropagation(); onRemoveBlock(tb.id, "items.product-grid"); }}
                            className="absolute -top-1.5 -left-0.5 w-3.5 h-3.5 bg-red-500 text-white rounded-full items-center justify-center opacity-0 group-hover/colhdr:opacity-100 transition-opacity hidden sm:flex"
                          >
                            <X className="w-2 h-2" />
                          </button>
                        )}
                      </th>
                    );
                  });
                }
                cells.push(
                  <th
                    key={col}
                    className={`py-2 text-[10px] text-gray-500 ${
                      col === "#" ? "text-left w-6" :
                      col === "Description" || col === "Desc" ? "text-left" :
                      ["Qty.", "Rate", "Taxable Amt", "GST %", "Total", "Amount"].includes(col) ? "text-right" :
                      "text-left"
                    }`}
                    style={{ fontWeight: 600 }}
                  >
                    {col}
                  </th>
                );
                return cells;
              })}
            </tr>
          </thead>
          <tbody>
            {canvasData.lineItems.map((item, i) => (
              <tr
                key={i}
                className="border-b border-gray-100 group"
                onClick={(e) => onFieldClick(e, `line-item-${i}`)}
              >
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
              <td className="py-2" colSpan={totalColCount - 1}>
                <span className="text-[11px] text-gray-400 italic">Type or search item</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      {!previewMode && (
        <div className="flex items-center gap-3 mt-2">
          <button className="flex items-center gap-1 text-[11px] text-gray-500 hover:text-gray-700">
            <Plus className="w-3 h-3" /> Add Item
          </button>
          <button
            onClick={() => onSetLineItemsMode("spreadsheet")}
            className="flex items-center gap-1 text-[11px] text-indigo-500 hover:text-indigo-700 ml-auto"
          >
            <Layers className="w-3 h-3" /> Open in Spreadsheet
          </button>
        </div>
      )}
      {fieldBlocks.length > 0 && (
        <AddedBlocksPreview blocks={fieldBlocks} onRemove={onRemoveBlock} sectionId="items.product-grid" />
      )}
    </div>
  );
}

function TaxSummaryContent({
  canvasData, summaryWidthClass, addedBlocks, onRemoveBlock,
}: {
  canvasData: TemplateCanvasData;
  summaryWidthClass: string;
  addedBlocks: AddedBlockInfo[];
  onRemoveBlock: (id: string, sectionId: string) => void;
}) {
  const summaryRowBlocks = addedBlocks.filter((b) => b.placement === "summary-row");
  const otherBlocks = addedBlocks.filter((b) => b.placement !== "summary-row");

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
          {summaryRowBlocks.map((sr) => (
            <div key={sr.id} className="flex justify-between py-1 text-[11px] bg-indigo-50/60 -mx-2 px-2 rounded group/srow relative">
              <span className="text-indigo-600" style={{ fontWeight: 500 }}>{sr.sampleLabel}</span>
              <div className="flex items-center gap-1.5">
                <span className="text-indigo-700" style={{ fontWeight: 500 }}>{sr.sampleValue}</span>
                <span className="text-[7px] bg-indigo-500 text-white px-1 rounded-sm" style={{ fontWeight: 700 }}>NEW</span>
                <button
                  onClick={(e) => { e.stopPropagation(); onRemoveBlock(sr.id, "items.tax-summary"); }}
                  className="w-3.5 h-3.5 flex items-center justify-center opacity-0 group-hover/srow:opacity-100 transition-opacity hover:bg-red-100 rounded"
                >
                  <X className="w-2.5 h-2.5 text-red-500" />
                </button>
              </div>
            </div>
          ))}
          <div className="border-t-2 border-gray-900 mt-2 pt-2 flex justify-between text-[13px]">
            <span className="text-gray-900" style={{ fontWeight: 700 }}>{canvasData.grandTotalLabel}</span>
            <span className="text-gray-900" style={{ fontWeight: 700 }}>₹{canvasData.grandTotalValue}</span>
          </div>
          {canvasData.amountInWords && (
            <p className="text-[10px] text-gray-500 mt-1 italic">{canvasData.amountInWords}</p>
          )}
        </div>
      </div>
      {otherBlocks.length > 0 && (
        <AddedBlocksPreview blocks={otherBlocks} onRemove={onRemoveBlock} sectionId="items.tax-summary" />
      )}
    </div>
  );
}

function PaymentDetailsContent({
  canvasData, addedBlocks, onRemoveBlock,
}: {
  canvasData: TemplateCanvasData;
  addedBlocks: AddedBlockInfo[];
  onRemoveBlock: (id: string, sectionId: string) => void;
}) {
  const detailRows = addedBlocks.filter((b) => b.placement === "detail-row");
  const qrBlocks = addedBlocks.filter((b) => b.placement === "qr-placeholder");
  const otherBlocks = addedBlocks.filter((b) => b.placement !== "detail-row" && b.placement !== "qr-placeholder");

  return (
    <div>
      <div className="flex gap-4 flex-wrap">
        <div className="bg-gray-50 rounded-lg p-4 flex-1 min-w-[200px]">
          <p className="text-[10px] text-gray-500 mb-2 uppercase tracking-wider" style={{ fontWeight: 600 }}>
            Bank Details
          </p>
          {canvasData.bankDetails.map((d) => (
            <p key={d.label} className="text-[11px] text-gray-700">
              {d.label}: {d.value}
            </p>
          ))}
          {detailRows.map((dr) => (
            <div key={dr.id} className="flex items-center gap-1.5 mt-1 group/drow">
              <p className="text-[11px] text-indigo-700" style={{ fontWeight: 500 }}>
                {dr.sampleLabel}: <span className="text-indigo-600" style={{ fontWeight: 400 }}>{dr.sampleValue}</span>
              </p>
              <span className="text-[7px] bg-indigo-500 text-white px-1 rounded-sm" style={{ fontWeight: 700 }}>NEW</span>
              <button
                onClick={(e) => { e.stopPropagation(); onRemoveBlock(dr.id, "closing.payment-details"); }}
                className="p-0.5 opacity-0 group-hover/drow:opacity-100 transition-opacity hover:bg-red-100 rounded"
              >
                <X className="w-2.5 h-2.5 text-red-500" />
              </button>
            </div>
          ))}
        </div>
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
              onClick={(e) => { e.stopPropagation(); onRemoveBlock(qr.id, "closing.payment-details"); }}
              className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover/qr:opacity-100 transition-opacity"
            >
              <X className="w-2.5 h-2.5" />
            </button>
          </div>
        ))}
      </div>
      {otherBlocks.length > 0 && (
        <AddedBlocksPreview blocks={otherBlocks} onRemove={onRemoveBlock} sectionId="closing.payment-details" />
      )}
    </div>
  );
}

function SignatureContent({
  canvasData, signingRequest, signingProgress, signingStatusLabels, signingStatusColors,
  signerStatusLabels, addedBlocks, onRemoveBlock, isLandscapeLayout, previewMode, onNavigate, docId,
}: {
  canvasData: TemplateCanvasData;
  signingRequest: TaxInvoiceProps["signingRequest"];
  signingProgress: TaxInvoiceProps["signingProgress"];
  signingStatusLabels: TaxInvoiceProps["signingStatusLabels"];
  signingStatusColors: TaxInvoiceProps["signingStatusColors"];
  signerStatusLabels: TaxInvoiceProps["signerStatusLabels"];
  addedBlocks: AddedBlockInfo[];
  onRemoveBlock: (id: string, sectionId: string) => void;
  isLandscapeLayout: boolean;
  previewMode: boolean;
  onNavigate: (path: string) => void;
  docId: string;
}) {
  const sigAreas = addedBlocks.filter((b) => b.placement === "signature-area");
  const otherBlocks = addedBlocks.filter((b) => b.placement !== "signature-area");

  return (
    <div>
      {/* Signing status overlay */}
      {signingRequest && signingProgress && (
        <div className={`mb-4 p-3 rounded-lg border ${
          signingRequest.status === "completed" ? "bg-emerald-50/60 border-emerald-200" :
          signingRequest.status === "in_progress" ? "bg-blue-50/60 border-blue-200" :
          signingRequest.status === "awaiting" ? "bg-amber-50/60 border-amber-200" :
          "bg-gray-50 border-gray-200"
        }`}>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <PenLine className={`w-3.5 h-3.5 ${signingStatusColors[signingRequest.status]?.text}`} />
              <span className={`text-[11px] ${signingStatusColors[signingRequest.status]?.text}`} style={{ fontWeight: 600 }}>
                {signingStatusLabels[signingRequest.status]}
              </span>
              <span className="text-[9px] text-gray-500">{signingRequest.requestId}</span>
            </div>
            <button
              onClick={() => onNavigate(`/signing/${signingRequest.id}`)}
              className="text-[10px] text-indigo-600 hover:text-indigo-800 hover:underline"
              style={{ fontWeight: 500 }}
            >
              Details &rarr;
            </button>
          </div>
          <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden mb-2">
            <div
              className={`h-full rounded-full transition-all ${signingRequest.status === "completed" ? "bg-emerald-500" : "bg-indigo-500"}`}
              style={{ width: `${signingProgress.percent}%` }}
            />
          </div>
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
                onClick={() => onNavigate("/verify?uvc=" + signingRequest.uvc)}
                className="text-[9px] text-indigo-600 hover:underline ml-auto"
              >
                Verify
              </button>
            </div>
          )}
        </div>
      )}

      {/* Signature lines */}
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

      {/* Request signing CTA */}
      {!signingRequest && !previewMode && (
        <div className="mt-4 pt-3 border-t border-dashed border-gray-200">
          <button
            onClick={() => onNavigate(`/signing/new${docId ? `?docId=${docId}` : ""}`)}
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
                  onClick={(e) => { e.stopPropagation(); onRemoveBlock(sa.id, "closing.signature"); }}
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
        <AddedBlocksPreview blocks={otherBlocks} onRemove={onRemoveBlock} sectionId="closing.signature" />
      )}

      {/* Authorized by — data-block-id on parent CanvasBlock covers this */}
      <div className="mt-4 pt-3 border-t border-gray-100">
        <p className="text-[10px] text-gray-500" style={{ fontWeight: 600 }}>For {canvasData.companyName}</p>
        <div className="mt-4 flex items-end gap-4">
          <div>
            <div className="w-40 h-10 border-b border-gray-300 mb-1" />
            <p className="text-[10px] text-gray-500">Authorised Signatory</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// suppress unused import warnings for icons only used in sub-components
void Package; void Scale; void Globe; void Users;
