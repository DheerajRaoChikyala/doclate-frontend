// Template-specific structure trees, section properties, canvas data, and recommended blocks
// Used by the editor to render dynamic content per template type

export interface StructureNode {
  id: string;
  label: string;
  type: "section" | "field";
  icon: "hash" | "users" | "table" | "calculator" | "file" | "pen" | "truck" | "shield" | "clipboard";
  linked?: boolean;
  children?: StructureNode[];
}

export interface CanvasFieldData {
  label: string;
  value: string;
}

export interface CanvasLineItem {
  desc: string;
  hsn: string;
  qty: string;
  rate: string;
  taxable: string;
  gst: string;
  total: string;
}

export interface CanvasSummaryRow {
  label: string;
  value: string;
}

export interface TemplateCanvasData {
  companyName: string;
  companyGSTIN: string;
  companyAddress: string;
  companyContact: string;
  headerAccentLabel: string; // e.g. "TAX INVOICE", "PURCHASE ORDER"
  documentNumberLabel: string; // e.g. "Invoice No", "PO No"
  documentNumberValue: string;
  documentDateLabel: string;
  documentDateValue: string;
  extraHeaderFields: CanvasFieldData[];
  partyLabel: string; // e.g. "Recipient (TO)", "Vendor (FROM)", etc.
  partyFields: CanvasFieldData[];
  partyBillingAddress: string;
  partyShippingAddress: string;
  showShippingAddress: boolean;
  lineItemColumns: string[];
  lineItems: CanvasLineItem[];
  showTaxColumns: boolean;
  summaryRows: CanvasSummaryRow[];
  grandTotalLabel: string;
  grandTotalValue: string;
  amountInWords: string;
  bankDetails: CanvasFieldData[];
  showBankDetails: boolean;
  declarationText: string;
  buyerLabel: string;
  buyerName: string;
  recipientLabel: string;
  recipientName: string;
  specialNotices?: string[]; // e.g. "Reverse Charge Applicable", "Exempt Supply"
}

// ═══════════════════════════════════════════════
// STRUCTURES PER TEMPLATE
// ═══════════════════════════════════════════════

// Tax Invoice uses canonical group.kebab-case block IDs (see block-registry.ts).
// Groups: billing | items | closing
const taxInvoiceStructure: StructureNode[] = [
  {
    id: "billing", label: "Billing", type: "section", icon: "hash",
    children: [
      { id: "billing.company-header", label: "Company Header", type: "section", icon: "hash", linked: true },
      { id: "billing.invoice-no", label: "Invoice Number", type: "field", icon: "hash", linked: true },
      { id: "billing.invoice-date", label: "Invoice Date", type: "field", icon: "hash", linked: true },
      { id: "billing.terms", label: "Terms", type: "field", icon: "clipboard" },
      { id: "billing.due-date", label: "Due Date", type: "field", icon: "hash" },
      { id: "billing.place-of-supply", label: "Place of Supply", type: "field", icon: "hash", linked: true },
      { id: "billing.billing-address", label: "Billing Address", type: "section", icon: "users" },
    ],
  },
  {
    id: "items", label: "Items & Totals", type: "section", icon: "table",
    children: [
      { id: "items.product-grid", label: "Products Table", type: "field", icon: "table" },
      { id: "items.tax-summary", label: "Tax Summary", type: "field", icon: "calculator" },
    ],
  },
  {
    id: "closing", label: "Closing", type: "section", icon: "pen",
    children: [
      { id: "closing.payment-details", label: "Payment Details", type: "field", icon: "file" },
      { id: "closing.signature", label: "Signature", type: "field", icon: "pen" },
      { id: "closing.authorized-by", label: "Authorized By", type: "field", icon: "pen" },
    ],
  },
];

const purchaseOrderStructure: StructureNode[] = [
  {
    id: "company-header", label: "Buyer Company", type: "section", icon: "hash",
    children: [
      { id: "f-company-name", label: "Company Name", type: "field", icon: "hash", linked: true },
      { id: "f-gstin", label: "GSTIN", type: "field", icon: "hash", linked: true },
      { id: "f-address", label: "Registered Address", type: "field", icon: "hash", linked: true },
      { id: "f-po-no", label: "PO Number", type: "field", icon: "hash" },
      { id: "f-po-date", label: "PO Date", type: "field", icon: "hash" },
    ],
  },
  {
    id: "party-details", label: "Vendor / Supplier", type: "section", icon: "users",
    children: [
      { id: "f-vendor-name", label: "Vendor Name", type: "field", icon: "users" },
      { id: "f-vendor-gstin", label: "Vendor GSTIN", type: "field", icon: "users" },
      { id: "f-vendor-id", label: "Vendor Code", type: "field", icon: "users" },
      { id: "f-vendor-contact", label: "Contact Person", type: "field", icon: "users" },
      { id: "f-vendor-email", label: "Email", type: "field", icon: "users" },
      { id: "f-vendor-addr", label: "Vendor Address", type: "field", icon: "users" },
    ],
  },
  {
    id: "delivery-details", label: "Delivery Details", type: "section", icon: "truck",
    children: [
      { id: "f-delivery-addr", label: "Delivery Address", type: "field", icon: "truck" },
      { id: "f-delivery-date", label: "Expected Delivery", type: "field", icon: "truck" },
      { id: "f-ship-mode", label: "Shipping Mode", type: "field", icon: "truck" },
    ],
  },
  {
    id: "line-items", label: "Order Items", type: "section", icon: "table",
    children: [
      { id: "f-item-1", label: "Item 1", type: "field", icon: "table" },
      { id: "f-item-2", label: "Item 2", type: "field", icon: "table" },
    ],
  },
  {
    id: "tax-summary", label: "Order Value", type: "section", icon: "calculator",
    children: [
      { id: "f-subtotal", label: "Subtotal", type: "field", icon: "calculator", linked: true },
      { id: "f-gst", label: "GST", type: "field", icon: "calculator", linked: true },
      { id: "f-total", label: "Total PO Value", type: "field", icon: "calculator", linked: true },
    ],
  },
  {
    id: "terms", label: "Terms & Conditions", type: "section", icon: "clipboard",
    children: [
      { id: "f-payment-terms", label: "Payment Terms", type: "field", icon: "clipboard" },
      { id: "f-warranty", label: "Warranty Period", type: "field", icon: "clipboard" },
      { id: "f-penalty", label: "Late Delivery Penalty", type: "field", icon: "clipboard" },
    ],
  },
  {
    id: "signature-block", label: "Authorization", type: "section", icon: "pen",
    children: [
      { id: "f-auth-sig", label: "Authorized Buyer", type: "field", icon: "pen" },
      { id: "f-vendor-ack", label: "Vendor Acknowledgement", type: "field", icon: "pen" },
    ],
  },
];

const creditNoteStructure: StructureNode[] = [
  {
    id: "company-header", label: "Issuer Details", type: "section", icon: "hash",
    children: [
      { id: "f-company-name", label: "Company Name", type: "field", icon: "hash", linked: true },
      { id: "f-gstin", label: "GSTIN", type: "field", icon: "hash", linked: true },
      { id: "f-address", label: "Address", type: "field", icon: "hash", linked: true },
      { id: "f-cn-no", label: "Credit Note No", type: "field", icon: "hash" },
      { id: "f-cn-date", label: "Credit Note Date", type: "field", icon: "hash" },
    ],
  },
  {
    id: "original-invoice", label: "Original Invoice Ref", type: "section", icon: "file",
    children: [
      { id: "f-orig-inv-no", label: "Original Invoice No", type: "field", icon: "file" },
      { id: "f-orig-inv-date", label: "Original Invoice Date", type: "field", icon: "file" },
      { id: "f-orig-amount", label: "Original Amount", type: "field", icon: "file" },
      { id: "f-reason", label: "Reason for Credit", type: "field", icon: "file" },
    ],
  },
  {
    id: "party-details", label: "Recipient", type: "section", icon: "users",
    children: [
      { id: "f-client-name", label: "Customer Name", type: "field", icon: "users" },
      { id: "f-client-gstin", label: "GSTIN", type: "field", icon: "users" },
      { id: "f-client-addr", label: "Address", type: "field", icon: "users" },
    ],
  },
  {
    id: "line-items", label: "Adjustment Items", type: "section", icon: "table",
    children: [
      { id: "f-item-1", label: "Adjusted Item 1", type: "field", icon: "table" },
      { id: "f-item-2", label: "Adjusted Item 2", type: "field", icon: "table" },
    ],
  },
  {
    id: "tax-summary", label: "Adjustment Totals", type: "section", icon: "calculator",
    children: [
      { id: "f-adj-subtotal", label: "Adjusted Subtotal", type: "field", icon: "calculator", linked: true },
      { id: "f-adj-tax", label: "Tax Reversal", type: "field", icon: "calculator", linked: true },
      { id: "f-adj-total", label: "Credit Amount", type: "field", icon: "calculator", linked: true },
    ],
  },
  { id: "bank-details", label: "Refund / Bank Details", type: "section", icon: "file" },
  {
    id: "signature-block", label: "Closing & Signature", type: "section", icon: "pen",
    children: [
      { id: "f-auth-sig", label: "Authorized Signature", type: "field", icon: "pen" },
    ],
  },
];

const debitNoteStructure: StructureNode[] = [
  {
    id: "company-header", label: "Issuer Details", type: "section", icon: "hash",
    children: [
      { id: "f-company-name", label: "Company Name", type: "field", icon: "hash", linked: true },
      { id: "f-gstin", label: "GSTIN", type: "field", icon: "hash", linked: true },
      { id: "f-address", label: "Address", type: "field", icon: "hash", linked: true },
      { id: "f-dn-no", label: "Debit Note No", type: "field", icon: "hash" },
      { id: "f-dn-date", label: "Debit Note Date", type: "field", icon: "hash" },
    ],
  },
  {
    id: "original-invoice", label: "Original Invoice Ref", type: "section", icon: "file",
    children: [
      { id: "f-orig-inv-no", label: "Original Invoice No", type: "field", icon: "file" },
      { id: "f-orig-inv-date", label: "Original Invoice Date", type: "field", icon: "file" },
      { id: "f-orig-amount", label: "Original Amount", type: "field", icon: "file" },
      { id: "f-reason", label: "Reason for Debit", type: "field", icon: "file" },
    ],
  },
  {
    id: "party-details", label: "Recipient", type: "section", icon: "users",
    children: [
      { id: "f-client-name", label: "Customer Name", type: "field", icon: "users" },
      { id: "f-client-gstin", label: "GSTIN", type: "field", icon: "users" },
      { id: "f-client-addr", label: "Address", type: "field", icon: "users" },
    ],
  },
  {
    id: "line-items", label: "Supplementary Items", type: "section", icon: "table",
    children: [
      { id: "f-item-1", label: "Additional Charge 1", type: "field", icon: "table" },
      { id: "f-item-2", label: "Additional Charge 2", type: "field", icon: "table" },
    ],
  },
  {
    id: "tax-summary", label: "Additional Tax & Totals", type: "section", icon: "calculator",
    children: [
      { id: "f-add-subtotal", label: "Additional Subtotal", type: "field", icon: "calculator", linked: true },
      { id: "f-add-tax", label: "Additional Tax", type: "field", icon: "calculator", linked: true },
      { id: "f-total-debit", label: "Total Debit Amount", type: "field", icon: "calculator", linked: true },
    ],
  },
  { id: "bank-details", label: "Bank Details", type: "section", icon: "file" },
  {
    id: "signature-block", label: "Closing & Signature", type: "section", icon: "pen",
    children: [
      { id: "f-auth-sig", label: "Authorized Signature", type: "field", icon: "pen" },
    ],
  },
];

const billOfSupplyStructure: StructureNode[] = [
  {
    id: "company-header", label: "Supplier Details", type: "section", icon: "hash",
    children: [
      { id: "f-company-name", label: "Company Name", type: "field", icon: "hash", linked: true },
      { id: "f-gstin", label: "GSTIN", type: "field", icon: "hash", linked: true },
      { id: "f-address", label: "Address", type: "field", icon: "hash", linked: true },
      { id: "f-bill-no", label: "Bill Number", type: "field", icon: "hash" },
      { id: "f-bill-date", label: "Bill Date", type: "field", icon: "hash" },
    ],
  },
  {
    id: "party-details", label: "Buyer Details", type: "section", icon: "users",
    children: [
      { id: "f-buyer-name", label: "Buyer Name", type: "field", icon: "users" },
      { id: "f-buyer-addr", label: "Buyer Address", type: "field", icon: "users" },
      { id: "f-buyer-state", label: "State", type: "field", icon: "users" },
    ],
  },
  {
    id: "line-items", label: "Supply Items", type: "section", icon: "table",
    children: [
      { id: "f-item-1", label: "Item 1", type: "field", icon: "table" },
      { id: "f-item-2", label: "Item 2", type: "field", icon: "table" },
      { id: "f-item-3", label: "Item 3", type: "field", icon: "table" },
    ],
  },
  {
    id: "tax-summary", label: "Total Value", type: "section", icon: "calculator",
    children: [
      { id: "f-subtotal", label: "Subtotal", type: "field", icon: "calculator", linked: true },
      { id: "f-total", label: "Total Amount", type: "field", icon: "calculator", linked: true },
    ],
  },
  { id: "bank-details", label: "Bank Details", type: "section", icon: "file" },
  {
    id: "signature-block", label: "Closing & Signature", type: "section", icon: "pen",
    children: [
      { id: "f-auth-sig", label: "Authorized Signature", type: "field", icon: "pen" },
    ],
  },
];

const selfInvoiceStructure: StructureNode[] = [
  {
    id: "company-header", label: "Recipient (Self)", type: "section", icon: "hash",
    children: [
      { id: "f-company-name", label: "Your Company Name", type: "field", icon: "hash", linked: true },
      { id: "f-gstin", label: "Your GSTIN", type: "field", icon: "hash", linked: true },
      { id: "f-address", label: "Your Address", type: "field", icon: "hash", linked: true },
      { id: "f-self-inv-no", label: "Self Invoice No", type: "field", icon: "hash" },
      { id: "f-self-inv-date", label: "Self Invoice Date", type: "field", icon: "hash" },
    ],
  },
  {
    id: "party-details", label: "Unregistered Supplier", type: "section", icon: "users",
    children: [
      { id: "f-supplier-name", label: "Supplier Name", type: "field", icon: "users" },
      { id: "f-supplier-addr", label: "Supplier Address", type: "field", icon: "users" },
      { id: "f-supplier-state", label: "Supplier State", type: "field", icon: "users" },
      { id: "f-supplier-pan", label: "Supplier PAN (if available)", type: "field", icon: "users" },
    ],
  },
  {
    id: "rcm-details", label: "RCM Supply Details", type: "section", icon: "shield",
    children: [
      { id: "f-rcm-section", label: "Applicable Section", type: "field", icon: "shield" },
      { id: "f-supply-type", label: "Type of Supply", type: "field", icon: "shield" },
      { id: "f-place-supply", label: "Place of Supply", type: "field", icon: "shield" },
    ],
  },
  {
    id: "line-items", label: "Supply Items", type: "section", icon: "table",
    children: [
      { id: "f-item-1", label: "Item 1", type: "field", icon: "table" },
      { id: "f-item-2", label: "Item 2", type: "field", icon: "table" },
    ],
  },
  {
    id: "tax-summary", label: "Tax (Reverse Charge)", type: "section", icon: "calculator",
    children: [
      { id: "f-subtotal", label: "Taxable Value", type: "field", icon: "calculator", linked: true },
      { id: "f-rcm-tax", label: "Tax Under RCM", type: "field", icon: "calculator", linked: true },
      { id: "f-total", label: "Total Payable", type: "field", icon: "calculator", linked: true },
    ],
  },
  {
    id: "signature-block", label: "Declaration & Signature", type: "section", icon: "pen",
    children: [
      { id: "f-auth-sig", label: "Authorized Signature", type: "field", icon: "pen" },
    ],
  },
];

export const templateStructures: Record<string, StructureNode[]> = {
  "Tax Invoice": taxInvoiceStructure,
  "Purchase Order": purchaseOrderStructure,
  "Credit Note": creditNoteStructure,
  "Debit Note": debitNoteStructure,
  "Bill of Supply": billOfSupplyStructure,
  "Self Invoice (RCM)": selfInvoiceStructure,
  "Blank": [],
};

// ═══════════════════════════════════════════════
// SECTION PROPERTIES PER TEMPLATE
// ═══════════════════════════════════════════════

const baseSectionProperties: Record<string, Record<string, { label: string; value: string }[]>> = {
  "Tax Invoice": {
    "company-header": [
      { label: "Company Name", value: "Aiyug Corp Private Limited" },
      { label: "GSTIN", value: "29AABCU9603R1ZM" },
      { label: "CIN", value: "U72200KA2024PTC012345" },
      { label: "Address", value: "Floor 8, Hi-Tech City, Hyderabad, TS 500036" },
    ],
    "party-details": [
      { label: "Client Name", value: "Vibrant Infrastructure" },
      { label: "Client GSTIN", value: "29AAAAQ0001A1Z5" },
      { label: "Place of Supply", value: "Telangana (36)" },
    ],
    "line-items": [
      { label: "Columns", value: "8 (#, Desc, HSN, Qty, Rate, Taxable, GST%, Total)" },
      { label: "Row Count", value: "3 items" },
    ],
    "tax-summary": [
      { label: "Subtotal", value: "3,50,000" },
      { label: "Tax Type", value: "CGST + SGST" },
      { label: "Total", value: "4,13,000" },
    ],
    "bank-details": [
      { label: "Account Name", value: "Aiyug Corp Private Limited" },
      { label: "Account No", value: "1234567890" },
      { label: "IFSC", value: "HDFC0001234" },
    ],
    "signature-block": [
      { label: "Signatory", value: "Authorized Signatory" },
      { label: "Type", value: "Placeholder (unsigned)" },
    ],
  },
  "Purchase Order": {
    "company-header": [
      { label: "Company Name", value: "Aiyug Corp Private Limited" },
      { label: "GSTIN", value: "29AABCU9603R1ZM" },
      { label: "Address", value: "Floor 8, Hi-Tech City, Hyderabad, TS 500036" },
    ],
    "party-details": [
      { label: "Vendor Name", value: "Steelworks Ltd" },
      { label: "Vendor GSTIN", value: "36AADCS7890F1ZH" },
      { label: "Vendor Code", value: "VND-0045" },
    ],
    "delivery-details": [
      { label: "Delivery Address", value: "Warehouse B-12, MIDC Pune, MH 411018" },
      { label: "Expected Delivery", value: "2026-03-20" },
      { label: "Shipping Mode", value: "Road Transport" },
    ],
    "line-items": [
      { label: "Columns", value: "8 (#, Desc, HSN, Qty, Rate, Taxable, GST%, Total)" },
      { label: "Row Count", value: "2 items" },
    ],
    "tax-summary": [
      { label: "Subtotal", value: "5,80,000" },
      { label: "GST", value: "1,04,400" },
      { label: "Total PO Value", value: "6,84,400" },
    ],
    "terms": [
      { label: "Payment Terms", value: "Net 45 from delivery" },
      { label: "Warranty", value: "12 months from installation" },
      { label: "Late Penalty", value: "1% per week capped at 10%" },
    ],
    "signature-block": [
      { label: "Authorized Buyer", value: "Priya Sharma, Procurement Head" },
      { label: "Vendor Ack", value: "Pending" },
    ],
  },
  "Credit Note": {
    "company-header": [
      { label: "Company Name", value: "Aiyug Corp Private Limited" },
      { label: "GSTIN", value: "29AABCU9603R1ZM" },
      { label: "Address", value: "Floor 8, Hi-Tech City, Hyderabad, TS 500036" },
    ],
    "original-invoice": [
      { label: "Original Invoice No", value: "INV-2026-0038" },
      { label: "Original Invoice Date", value: "15-02-2026" },
      { label: "Original Amount", value: "2,36,000" },
      { label: "Reason", value: "Post-sale discount agreed" },
    ],
    "party-details": [
      { label: "Customer Name", value: "RetailMart Pvt Ltd" },
      { label: "GSTIN", value: "27AAACR0001B1ZP" },
      { label: "Address", value: "Shop 12, Market Complex, Mumbai 400001" },
    ],
    "line-items": [
      { label: "Columns", value: "6 (#, Desc, HSN, Original Amt, Adjustment, Revised)" },
      { label: "Row Count", value: "2 adjusted items" },
    ],
    "tax-summary": [
      { label: "Adjusted Subtotal", value: "20,000" },
      { label: "Tax Reversal", value: "3,600" },
      { label: "Credit Amount", value: "23,600" },
    ],
    "bank-details": [
      { label: "Refund Mode", value: "Bank Transfer" },
      { label: "Account No", value: "1234567890" },
      { label: "IFSC", value: "HDFC0001234" },
    ],
    "signature-block": [
      { label: "Signatory", value: "Authorized Signatory" },
    ],
  },
  "Debit Note": {
    "company-header": [
      { label: "Company Name", value: "Aiyug Corp Private Limited" },
      { label: "GSTIN", value: "29AABCU9603R1ZM" },
      { label: "Address", value: "Floor 8, Hi-Tech City, Hyderabad, TS 500036" },
    ],
    "original-invoice": [
      { label: "Original Invoice No", value: "INV-2026-0031" },
      { label: "Original Invoice Date", value: "10-01-2026" },
      { label: "Original Amount", value: "1,50,000" },
      { label: "Reason", value: "Rate revision - price increase effective Jan 2026" },
    ],
    "party-details": [
      { label: "Customer Name", value: "InfoTech Services LLP" },
      { label: "GSTIN", value: "36AADCI4567G1ZK" },
      { label: "Address", value: "Banjara Hills, Hyderabad 500034" },
    ],
    "line-items": [
      { label: "Columns", value: "6 (#, Desc, HSN, Original Amt, Additional, Revised)" },
      { label: "Row Count", value: "2 supplementary items" },
    ],
    "tax-summary": [
      { label: "Additional Subtotal", value: "15,000" },
      { label: "Additional Tax", value: "2,700" },
      { label: "Total Debit Amount", value: "17,700" },
    ],
    "bank-details": [
      { label: "Account Name", value: "Aiyug Corp Private Limited" },
      { label: "Account No", value: "1234567890" },
      { label: "IFSC", value: "HDFC0001234" },
    ],
    "signature-block": [
      { label: "Signatory", value: "Authorized Signatory" },
    ],
  },
  "Bill of Supply": {
    "company-header": [
      { label: "Company Name", value: "GreenLeaf Organics Pvt Ltd" },
      { label: "GSTIN", value: "36AADCG5678H1ZP" },
      { label: "Address", value: "Plot 18, Agri Zone, Warangal, TS 506004" },
    ],
    "party-details": [
      { label: "Buyer Name", value: "Fresh Basket Stores" },
      { label: "Buyer Address", value: "MG Road, Secunderabad, TS 500003" },
      { label: "State", value: "Telangana (36)" },
    ],
    "line-items": [
      { label: "Columns", value: "5 (#, Description, HSN, Qty, Amount)" },
      { label: "Row Count", value: "3 items" },
      { label: "Tax Columns", value: "Not applicable (exempt supply)" },
    ],
    "tax-summary": [
      { label: "Subtotal", value: "45,000" },
      { label: "Total Amount", value: "45,000" },
    ],
    "bank-details": [
      { label: "Account Name", value: "GreenLeaf Organics Pvt Ltd" },
      { label: "Account No", value: "9876543210" },
      { label: "IFSC", value: "SBIN0005678" },
    ],
    "signature-block": [
      { label: "Signatory", value: "Authorized Signatory" },
    ],
  },
  "Self Invoice (RCM)": {
    "company-header": [
      { label: "Your Company", value: "Aiyug Corp Private Limited" },
      { label: "GSTIN", value: "29AABCU9603R1ZM" },
      { label: "Address", value: "Floor 8, Hi-Tech City, Hyderabad, TS 500036" },
    ],
    "party-details": [
      { label: "Supplier Name", value: "Ramesh Transport Services" },
      { label: "Address", value: "Kukatpally, Hyderabad 500072" },
      { label: "State", value: "Telangana (36)" },
      { label: "PAN", value: "AXXPR1234K" },
    ],
    "rcm-details": [
      { label: "Applicable Section", value: "Section 9(3) CGST Act" },
      { label: "Type of Supply", value: "GTA Services (Goods Transport Agency)" },
      { label: "Place of Supply", value: "Telangana (36)" },
    ],
    "line-items": [
      { label: "Columns", value: "7 (#, Desc, SAC, Qty, Rate, Taxable, Total)" },
      { label: "Row Count", value: "2 items" },
    ],
    "tax-summary": [
      { label: "Taxable Value", value: "80,000" },
      { label: "Tax Under RCM (CGST 9%)", value: "7,200" },
      { label: "Tax Under RCM (SGST 9%)", value: "7,200" },
      { label: "Total Payable", value: "94,400" },
    ],
    "signature-block": [
      { label: "Signatory", value: "Authorized Signatory (Recipient)" },
    ],
  },
};

export function getSectionProperties(templateType: string): Record<string, { label: string; value: string }[]> {
  if (templateType === "Blank") return {};
  return baseSectionProperties[templateType] || {};
}

// ═══════════════════════════════════════════════
// CANVAS DATA PER TEMPLATE
// ═══════════════════════════════════════════════

export const templateCanvasData: Record<string, TemplateCanvasData> = {
  "Tax Invoice": {
    companyName: "Aiyug Corp Private Limited",
    companyGSTIN: "GSTIN: 29AABCU9603R1ZM",
    companyAddress: "Floor 8, Hi-Tech City, Hyderabad, Telangana 500036",
    companyContact: "Mobile +91 9876543210  Email info@aiyug.com",
    headerAccentLabel: "TAX INVOICE",
    documentNumberLabel: "Invoice No *",
    documentNumberValue: "INV-2026-0042",
    documentDateLabel: "Invoice Date",
    documentDateValue: "01-03-2026",
    extraHeaderFields: [
      { label: "Place of Supply", value: "Telangana (36)" },
    ],
    partyLabel: "Recipient (TO)",
    partyFields: [
      { label: "Customer Name *", value: "Vibrant Infrastructure" },
      { label: "Customer Type *", value: "Registered (Has GSTIN)" },
      { label: "GSTIN/UIN", value: "29AAAAQ0001A1Z5" },
      { label: "Customer ID *", value: "01112" },
      { label: "Contact No.", value: "+91 - 9876543234" },
      { label: "Email", value: "rohit@vibrant.com" },
    ],
    partyBillingAddress: "242/A Phase-3 IDL Jubilee Hills, Hyderabad, Telangana",
    partyShippingAddress: "242/A Phase-3 IDL Jubilee Hills, Hyderabad, Telangana",
    showShippingAddress: true,
    lineItemColumns: ["#", "Description", "HSN/SAC", "Qty.", "Rate", "Taxable Amt", "GST %", "Total"],
    lineItems: [
      { desc: "UI/UX Design Services", hsn: "998314", qty: "2.00", rate: "1,000", taxable: "1,000", gst: "1,000", total: "75,000" },
      { desc: "Frontend Development", hsn: "998314", qty: "1.00", rate: "1,50,000", taxable: "1,50,000", gst: "27,000", total: "1,77,000" },
      { desc: "Backend API Development", hsn: "998314", qty: "1.00", rate: "1,25,000", taxable: "1,25,000", gst: "22,500", total: "1,47,500" },
    ],
    showTaxColumns: true,
    summaryRows: [
      { label: "Total Taxable Value", value: "3,50,000" },
      { label: "Total CGST", value: "31,500" },
      { label: "Total SGST", value: "31,500" },
      { label: "Total IGST", value: "0.00" },
      { label: "Round-off", value: "0.00" },
    ],
    grandTotalLabel: "Total Invoice Value :",
    grandTotalValue: "4,13,000",
    amountInWords: "Four Lakh Thirteen Thousand Only",
    bankDetails: [
      { label: "Account Name", value: "Aiyug Corp Private Limited" },
      { label: "Account No", value: "1234567890" },
      { label: "IFSC", value: "HDFC0001234" },
      { label: "Bank", value: "HDFC Bank, Koramangala Branch" },
    ],
    showBankDetails: true,
    declarationText: "This invoice is issued against the services referenced above and the taxable value/tax liability is to the extent shown.",
    buyerLabel: "Buyer",
    buyerName: "Aiyug Corp Pvt Ltd",
    recipientLabel: "Recipient",
    recipientName: "Vibrant Infrastructure",
  },
  "Purchase Order": {
    companyName: "Aiyug Corp Private Limited",
    companyGSTIN: "GSTIN: 29AABCU9603R1ZM",
    companyAddress: "Floor 8, Hi-Tech City, Hyderabad, Telangana 500036",
    companyContact: "Procurement Dept · +91 9876543210",
    headerAccentLabel: "PURCHASE ORDER",
    documentNumberLabel: "PO Number *",
    documentNumberValue: "PO-2026-0018",
    documentDateLabel: "PO Date",
    documentDateValue: "01-03-2026",
    extraHeaderFields: [
      { label: "Delivery Date", value: "20-03-2026" },
      { label: "Shipping Mode", value: "Road Transport" },
    ],
    partyLabel: "Vendor / Supplier",
    partyFields: [
      { label: "Vendor Name *", value: "Steelworks Ltd" },
      { label: "Vendor GSTIN", value: "36AADCS7890F1ZH" },
      { label: "Vendor Code *", value: "VND-0045" },
      { label: "Contact Person", value: "Rajesh Kumar" },
      { label: "Email", value: "sales@steelworks.co.in" },
    ],
    partyBillingAddress: "Plot 24, Industrial Estate, Jeedimetla, Hyderabad 500055",
    partyShippingAddress: "Warehouse B-12, MIDC Pune, MH 411018",
    showShippingAddress: true,
    lineItemColumns: ["#", "Description", "HSN/SAC", "Qty.", "Rate", "Taxable Amt", "GST %", "Total"],
    lineItems: [
      { desc: "MS Steel Plates (10mm)", hsn: "7208", qty: "500 Kg", rate: "85", taxable: "42,500", gst: "7,650", total: "50,150" },
      { desc: "Structural Steel Beams", hsn: "7216", qty: "200 Kg", rate: "120", taxable: "24,000", gst: "4,320", total: "28,320" },
    ],
    showTaxColumns: true,
    summaryRows: [
      { label: "Total Taxable Value", value: "5,80,000" },
      { label: "CGST @ 9%", value: "52,200" },
      { label: "SGST @ 9%", value: "52,200" },
      { label: "Round-off", value: "0.00" },
    ],
    grandTotalLabel: "Total PO Value :",
    grandTotalValue: "6,84,400",
    amountInWords: "Six Lakh Eighty-Four Thousand Four Hundred Only",
    bankDetails: [],
    showBankDetails: false,
    declarationText: "This Purchase Order is subject to the Terms & Conditions attached herewith. Vendor acceptance confirms agreement to all terms including delivery schedule and quality specifications.",
    buyerLabel: "Authorized Buyer",
    buyerName: "Priya Sharma, Procurement Head",
    recipientLabel: "Vendor Acknowledgement",
    recipientName: "Steelworks Ltd",
    specialNotices: ["Payment: Net 45 from Delivery", "Warranty: 12 months from installation", "Late delivery penalty: 1% per week, max 10%"],
  },
  "Credit Note": {
    companyName: "Aiyug Corp Private Limited",
    companyGSTIN: "GSTIN: 29AABCU9603R1ZM",
    companyAddress: "Floor 8, Hi-Tech City, Hyderabad, Telangana 500036",
    companyContact: "Accounts Dept · +91 9876543210",
    headerAccentLabel: "CREDIT NOTE",
    documentNumberLabel: "Credit Note No *",
    documentNumberValue: "CN-2026-0007",
    documentDateLabel: "Credit Note Date",
    documentDateValue: "03-03-2026",
    extraHeaderFields: [
      { label: "Original Invoice Ref.", value: "INV-2026-0038" },
      { label: "Original Invoice Date", value: "15-02-2026" },
      { label: "Reason for Credit", value: "Post-sale discount agreed" },
    ],
    partyLabel: "Recipient",
    partyFields: [
      { label: "Customer Name *", value: "RetailMart Pvt Ltd" },
      { label: "GSTIN", value: "27AAACR0001B1ZP" },
      { label: "Contact", value: "+91 9898767654" },
    ],
    partyBillingAddress: "Shop 12, Market Complex, Andheri West, Mumbai 400001",
    partyShippingAddress: "",
    showShippingAddress: false,
    lineItemColumns: ["#", "Description", "HSN/SAC", "Original Amt", "Adjustment", "Revised Amt"],
    lineItems: [
      { desc: "Software License (Annual)", hsn: "998314", qty: "1.00", rate: "1,20,000", taxable: "12,000", gst: "2,160", total: "14,160" },
      { desc: "Support & Maintenance", hsn: "998319", qty: "1.00", rate: "80,000", taxable: "8,000", gst: "1,440", total: "9,440" },
    ],
    showTaxColumns: true,
    summaryRows: [
      { label: "Original Invoice Amount", value: "2,36,000" },
      { label: "Adjusted Subtotal", value: "20,000" },
      { label: "Tax Reversal (CGST)", value: "1,800" },
      { label: "Tax Reversal (SGST)", value: "1,800" },
    ],
    grandTotalLabel: "Total Credit Amount :",
    grandTotalValue: "23,600",
    amountInWords: "Twenty-Three Thousand Six Hundred Only",
    bankDetails: [
      { label: "Refund Mode", value: "Bank Transfer / Credit Adjustment" },
      { label: "Account No", value: "1234567890" },
      { label: "IFSC", value: "HDFC0001234" },
      { label: "Bank", value: "HDFC Bank, Koramangala Branch" },
    ],
    showBankDetails: true,
    declarationText: "This credit note is issued in accordance with Section 34 of the CGST Act, 2017. The recipient is required to reverse the corresponding ITC claimed on the original invoice.",
    buyerLabel: "Issuer",
    buyerName: "Aiyug Corp Pvt Ltd",
    recipientLabel: "Recipient",
    recipientName: "RetailMart Pvt Ltd",
  },
  "Debit Note": {
    companyName: "Aiyug Corp Private Limited",
    companyGSTIN: "GSTIN: 29AABCU9603R1ZM",
    companyAddress: "Floor 8, Hi-Tech City, Hyderabad, Telangana 500036",
    companyContact: "Accounts Dept · +91 9876543210",
    headerAccentLabel: "DEBIT NOTE",
    documentNumberLabel: "Debit Note No *",
    documentNumberValue: "DN-2026-0003",
    documentDateLabel: "Debit Note Date",
    documentDateValue: "28-02-2026",
    extraHeaderFields: [
      { label: "Original Invoice Ref.", value: "INV-2026-0031" },
      { label: "Original Invoice Date", value: "10-01-2026" },
      { label: "Reason for Debit", value: "Rate revision - price increase" },
    ],
    partyLabel: "Recipient",
    partyFields: [
      { label: "Customer Name *", value: "InfoTech Services LLP" },
      { label: "GSTIN", value: "36AADCI4567G1ZK" },
      { label: "Contact", value: "+91 9090808070" },
    ],
    partyBillingAddress: "Banjara Hills, Hyderabad, Telangana 500034",
    partyShippingAddress: "",
    showShippingAddress: false,
    lineItemColumns: ["#", "Description", "HSN/SAC", "Original Amt", "Additional Amt", "Revised Amt"],
    lineItems: [
      { desc: "Consulting Services (Rate Revision)", hsn: "998311", qty: "1.00", rate: "1,00,000", taxable: "10,000", gst: "1,800", total: "11,800" },
      { desc: "Project Management (Rate Revision)", hsn: "998312", qty: "1.00", rate: "50,000", taxable: "5,000", gst: "900", total: "5,900" },
    ],
    showTaxColumns: true,
    summaryRows: [
      { label: "Original Invoice Amount", value: "1,50,000" },
      { label: "Additional Subtotal", value: "15,000" },
      { label: "Additional CGST", value: "1,350" },
      { label: "Additional SGST", value: "1,350" },
    ],
    grandTotalLabel: "Total Debit Amount :",
    grandTotalValue: "17,700",
    amountInWords: "Seventeen Thousand Seven Hundred Only",
    bankDetails: [
      { label: "Account Name", value: "Aiyug Corp Private Limited" },
      { label: "Account No", value: "1234567890" },
      { label: "IFSC", value: "HDFC0001234" },
      { label: "Bank", value: "HDFC Bank, Koramangala Branch" },
    ],
    showBankDetails: true,
    declarationText: "This debit note is issued under Section 34 of the CGST Act, 2017 for the additional tax liability arising from the price revision on the original supply.",
    buyerLabel: "Issuer",
    buyerName: "Aiyug Corp Pvt Ltd",
    recipientLabel: "Recipient",
    recipientName: "InfoTech Services LLP",
  },
  "Bill of Supply": {
    companyName: "GreenLeaf Organics Pvt Ltd",
    companyGSTIN: "GSTIN: 36AADCG5678H1ZP (Composition Dealer)",
    companyAddress: "Plot 18, Agri Zone, Warangal, Telangana 506004",
    companyContact: "Sales · +91 8765432109",
    headerAccentLabel: "BILL OF SUPPLY",
    documentNumberLabel: "Bill No *",
    documentNumberValue: "BOS-2026-0012",
    documentDateLabel: "Bill Date",
    documentDateValue: "25-02-2026",
    extraHeaderFields: [],
    partyLabel: "Buyer Details",
    partyFields: [
      { label: "Buyer Name *", value: "Fresh Basket Stores" },
      { label: "Address", value: "MG Road, Secunderabad, TS 500003" },
      { label: "State", value: "Telangana (36)" },
    ],
    partyBillingAddress: "MG Road, Secunderabad, Telangana 500003",
    partyShippingAddress: "",
    showShippingAddress: false,
    lineItemColumns: ["#", "Description", "HSN/SAC", "Qty.", "Amount"],
    lineItems: [
      { desc: "Organic Brown Rice (25 Kg)", hsn: "1006", qty: "20 bags", rate: "850", taxable: "17,000", gst: "-", total: "17,000" },
      { desc: "Cold-pressed Groundnut Oil (5L)", hsn: "1508", qty: "30 cans", rate: "550", taxable: "16,500", gst: "-", total: "16,500" },
      { desc: "Organic Turmeric Powder (1 Kg)", hsn: "0910", qty: "50 packs", rate: "230", taxable: "11,500", gst: "-", total: "11,500" },
    ],
    showTaxColumns: false,
    summaryRows: [
      { label: "Total Value", value: "45,000" },
    ],
    grandTotalLabel: "Total Amount :",
    grandTotalValue: "45,000",
    amountInWords: "Forty-Five Thousand Only",
    bankDetails: [
      { label: "Account Name", value: "GreenLeaf Organics Pvt Ltd" },
      { label: "Account No", value: "9876543210" },
      { label: "IFSC", value: "SBIN0005678" },
      { label: "Bank", value: "SBI, Warangal Branch" },
    ],
    showBankDetails: true,
    declarationText: "This is a Bill of Supply issued under Rule 49 of the CGST Rules, 2017. No tax is charged as the supply is exempt / supplier is registered under composition scheme.",
    buyerLabel: "Supplier",
    buyerName: "GreenLeaf Organics Pvt Ltd",
    recipientLabel: "Buyer",
    recipientName: "Fresh Basket Stores",
    specialNotices: ["Exempt Supply - No GST Charged", "Composition Scheme - Rule 49 Compliant"],
  },
  "Self Invoice (RCM)": {
    companyName: "Aiyug Corp Private Limited",
    companyGSTIN: "GSTIN: 29AABCU9603R1ZM",
    companyAddress: "Floor 8, Hi-Tech City, Hyderabad, Telangana 500036",
    companyContact: "Accounts Dept · +91 9876543210",
    headerAccentLabel: "SELF INVOICE (REVERSE CHARGE)",
    documentNumberLabel: "Self Invoice No *",
    documentNumberValue: "SI-RCM-2026-0004",
    documentDateLabel: "Self Invoice Date",
    documentDateValue: "20-02-2026",
    extraHeaderFields: [
      { label: "Applicable Section", value: "Section 9(3) CGST Act" },
      { label: "Type of Supply", value: "GTA Services" },
      { label: "Place of Supply", value: "Telangana (36)" },
    ],
    partyLabel: "Unregistered Supplier",
    partyFields: [
      { label: "Supplier Name *", value: "Ramesh Transport Services" },
      { label: "Supplier Address", value: "Kukatpally, Hyderabad 500072" },
      { label: "State", value: "Telangana (36)" },
      { label: "PAN (if available)", value: "AXXPR1234K" },
    ],
    partyBillingAddress: "Kukatpally, Hyderabad, Telangana 500072",
    partyShippingAddress: "",
    showShippingAddress: false,
    lineItemColumns: ["#", "Description", "SAC", "Qty.", "Rate", "Taxable Amt", "Total"],
    lineItems: [
      { desc: "Freight Charges - HYD to BLR", hsn: "996511", qty: "1", rate: "45,000", taxable: "45,000", gst: "8,100", total: "53,100" },
      { desc: "Freight Charges - HYD to MUM", hsn: "996511", qty: "1", rate: "35,000", taxable: "35,000", gst: "6,300", total: "41,300" },
    ],
    showTaxColumns: true,
    summaryRows: [
      { label: "Total Taxable Value", value: "80,000" },
      { label: "CGST @ 9% (RCM)", value: "7,200" },
      { label: "SGST @ 9% (RCM)", value: "7,200" },
    ],
    grandTotalLabel: "Total Payable (incl. RCM Tax) :",
    grandTotalValue: "94,400",
    amountInWords: "Ninety-Four Thousand Four Hundred Only",
    bankDetails: [],
    showBankDetails: false,
    declarationText: "This self-invoice is issued under Section 31(3)(f) of the CGST Act, 2017. Tax is payable by the recipient under Reverse Charge Mechanism. The ITC on this tax can be claimed in the same month's return.",
    buyerLabel: "Recipient (Self)",
    buyerName: "Aiyug Corp Pvt Ltd",
    recipientLabel: "Supplier (Unregistered)",
    recipientName: "Ramesh Transport Services",
    specialNotices: ["Reverse Charge Mechanism Applicable", "Tax payable by recipient u/s 9(3)"],
  },
  "Blank": [],
};

// ═══════════════════════════════════════════════
// VALIDATION RULES PER TEMPLATE
// ═══════════════════════════════════════════════

export interface ValidationRule {
  type: "pass" | "warn" | "error";
  title: string;
  desc: string;
  section: string;
}

export const templateValidations: Record<string, ValidationRule[]> = {
  "Tax Invoice": [
    { type: "pass", title: "GSTIN format valid", desc: "Supplier GSTIN passes format check", section: "company-header" },
    { type: "pass", title: "All Rule 46 fields present", desc: "22/22 required fields filled", section: "line-items" },
    { type: "warn", title: "Reverse charge indicator", desc: "Consider adding if applicable", section: "tax-summary" },
    { type: "error", title: "Amount in words missing", desc: "Required by Rule 46(m)", section: "tax-summary" },
  ],
  "Purchase Order": [
    { type: "pass", title: "PO number generated", desc: "Unique PO number assigned", section: "company-header" },
    { type: "pass", title: "Vendor GSTIN valid", desc: "Vendor GSTIN passes format check", section: "party-details" },
    { type: "warn", title: "Delivery date approaching", desc: "Expected delivery in 17 days", section: "delivery-details" },
    { type: "pass", title: "Terms & conditions attached", desc: "Payment, warranty, and penalty terms present", section: "terms" },
  ],
  "Credit Note": [
    { type: "pass", title: "Original invoice referenced", desc: "INV-2026-0038 linked correctly", section: "original-invoice" },
    { type: "pass", title: "GSTIN format valid", desc: "Issuer GSTIN passes format check", section: "company-header" },
    { type: "warn", title: "ITC reversal reminder", desc: "Recipient must reverse ITC on credit amount", section: "tax-summary" },
    { type: "error", title: "Credit reason required", desc: "Reason for credit must be specified per §34", section: "original-invoice" },
  ],
  "Debit Note": [
    { type: "pass", title: "Original invoice referenced", desc: "INV-2026-0031 linked correctly", section: "original-invoice" },
    { type: "pass", title: "GSTIN format valid", desc: "Issuer GSTIN passes format check", section: "company-header" },
    { type: "warn", title: "Price revision documentation", desc: "Attach revised rate agreement", section: "line-items" },
    { type: "pass", title: "Additional tax calculated", desc: "Supplementary tax correctly computed", section: "tax-summary" },
  ],
  "Bill of Supply": [
    { type: "pass", title: "Rule 49 compliant", desc: "All mandatory Bill of Supply fields present", section: "company-header" },
    { type: "pass", title: "No tax columns", desc: "Tax breakup correctly omitted for exempt supply", section: "line-items" },
    { type: "warn", title: "Composition scheme flag", desc: "Confirm supplier is under composition scheme", section: "company-header" },
    { type: "pass", title: "HSN codes present", desc: "All items have valid HSN codes", section: "line-items" },
  ],
  "Self Invoice (RCM)": [
    { type: "pass", title: "RCM section specified", desc: "Section 9(3) CGST Act correctly referenced", section: "rcm-details" },
    { type: "pass", title: "Supplier is unregistered", desc: "Self-invoice valid for unregistered supplier", section: "party-details" },
    { type: "warn", title: "ITC eligibility", desc: "Verify if ITC can be claimed in same month", section: "tax-summary" },
    { type: "error", title: "Place of supply required", desc: "Mandatory for determining CGST/SGST vs IGST", section: "rcm-details" },
  ],
  "Blank": [],
};

