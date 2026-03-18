/**
 * Canonical block registry for Doclate document templates.
 *
 * All block IDs use group.kebab-case format (e.g. "billing.invoice-no").
 * These IDs MUST be identical across:
 *   - Structure panel  (StructureNode.id)
 *   - Canvas           (data-block-id attributes on DOM elements)
 *   - SelectionOverlay (queries data-block-id)
 *   - Inspector        (InspectorCard.id)
 *
 * Never use string heuristics like includes("billing") for matching.
 * Never use ad-hoc labels as IDs.
 */

export interface BlockDefinition {
  id: string;           // "billing.invoice-no"
  group: string;        // "billing"
  type: "header" | "field" | "table" | "summary" | "signature" | "section";
  label: string;
  locked: boolean;      // true = system-controlled, user cannot edit value
  defaultEnabled: boolean;
  isAddon?: boolean;    // addon rows can be toggled on/off via inspector
}

// ─────────────────────────────────────────────────────────────────────────────
// TAX INVOICE
// ─────────────────────────────────────────────────────────────────────────────

export const TAX_INVOICE_BLOCKS: Record<string, BlockDefinition> = {
  "billing.company-header": {
    id: "billing.company-header", group: "billing", type: "header",
    label: "Company Header", locked: true, defaultEnabled: true,
  },
  "billing.invoice-no": {
    id: "billing.invoice-no", group: "billing", type: "field",
    label: "Invoice Number", locked: true, defaultEnabled: true,
  },
  "billing.invoice-date": {
    id: "billing.invoice-date", group: "billing", type: "field",
    label: "Invoice Date", locked: true, defaultEnabled: true,
  },
  "billing.terms": {
    id: "billing.terms", group: "billing", type: "field",
    label: "Terms", locked: false, defaultEnabled: true,
  },
  "billing.due-date": {
    id: "billing.due-date", group: "billing", type: "field",
    label: "Due Date", locked: false, defaultEnabled: true,
  },
  "billing.place-of-supply": {
    id: "billing.place-of-supply", group: "billing", type: "field",
    label: "Place of Supply", locked: true, defaultEnabled: true,
  },
  "billing.billing-address": {
    id: "billing.billing-address", group: "billing", type: "section",
    label: "Billing Address", locked: false, defaultEnabled: true,
  },
  "billing.shipping-address": {
    id: "billing.shipping-address", group: "billing", type: "section",
    label: "Shipping Address", locked: false, defaultEnabled: false, isAddon: true,
  },
  "items.product-grid": {
    id: "items.product-grid", group: "items", type: "table",
    label: "Products Table", locked: true, defaultEnabled: true,
  },
  "items.tax-summary": {
    id: "items.tax-summary", group: "items", type: "summary",
    label: "Tax Summary", locked: true, defaultEnabled: true,
  },
  "closing.payment-details": {
    id: "closing.payment-details", group: "closing", type: "section",
    label: "Payment Details", locked: false, defaultEnabled: true, isAddon: true,
  },
  "closing.signature": {
    id: "closing.signature", group: "closing", type: "signature",
    label: "Signature", locked: false, defaultEnabled: true, isAddon: true,
  },
  "closing.authorized-by": {
    id: "closing.authorized-by", group: "closing", type: "field",
    label: "Authorized By", locked: false, defaultEnabled: true,
  },
};

export const TAX_INVOICE_GROUPS: Array<{ id: string; label: string; blockIds: string[] }> = [
  {
    id: "billing",
    label: "Billing",
    blockIds: [
      "billing.company-header",
      "billing.invoice-no",
      "billing.invoice-date",
      "billing.terms",
      "billing.due-date",
      "billing.place-of-supply",
      "billing.billing-address",
      "billing.shipping-address",
    ],
  },
  {
    id: "items",
    label: "Items & Totals",
    blockIds: ["items.product-grid", "items.tax-summary"],
  },
  {
    id: "closing",
    label: "Closing",
    blockIds: ["closing.payment-details", "closing.signature", "closing.authorized-by"],
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// HELPERS
// ─────────────────────────────────────────────────────────────────────────────

/** Build a default enabledBlocks map from block definitions. */
export function getDefaultEnabledBlocks(
  blocks: Record<string, BlockDefinition>
): Record<string, boolean> {
  return Object.fromEntries(
    Object.values(blocks).map((b) => [b.id, b.defaultEnabled])
  );
}

/** Returns true when an ID uses canonical group.kebab-case format (contains a dot). */
export function isCanonicalBlockId(id: string): boolean {
  return id.includes(".");
}

/** Extract the group prefix from a canonical block ID. */
export function getBlockGroup(id: string): string {
  return id.split(".")[0];
}
