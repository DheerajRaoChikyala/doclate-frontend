// Mock data for Doclate workspace

export interface Document {
  id: string;
  docId: string;
  title: string;
  category: string;
  status: "draft" | "in_review" | "issued" | "signed" | "archived";
  version: number;
  updatedAt: string;
  owner: string;
  ownerAvatar: string;
  projectName?: string;
  templateName?: string;
  sha256?: string;
  issuedAt?: string;
  locked?: boolean;
  starred?: boolean;
  tags?: string[];
  versionHistory?: VersionEntry[];
  folderId?: string | null;
  editorMode?: "structured" | "canvas";
  sourceFile?: string;
  importedFrom?: string; // original file type: pdf, docx, xlsx etc
}

export interface VersionEntry {
  version: number;
  status: string;
  updatedAt: string;
  actor: string;
  note: string;
  sha256?: string;
}

export interface Template {
  id: string;
  name: string;
  category: string;
  pack?: string;
  estimatedTime: string;
  requiredFields: number;
  badges: string[];
  version: string;
  updatedAt: string;
  description: string;
  preparedBy: string;
  preparedFor: string;
  summary: string;
}

export interface AuditEvent {
  id: string;
  type: string;
  actor: string;
  at: string;
  description: string;
}

export const documents: Document[] = [
  {
    id: "1",
    docId: "DOC-2026-001",
    title: "Tax Invoice - Webcraft Solutions",
    category: "Finance",
    status: "issued",
    version: 2,
    updatedAt: "2026-03-02",
    owner: "Priya Sharma",
    ownerAvatar: "PS",
    projectName: "Webcraft Q4",
    templateName: "Tax Invoice",
    sha256: "a3f2b8c1d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1",
    issuedAt: "2026-03-02T14:30:00+05:30",
    starred: true,
    tags: ["Q4", "webcraft"],
    versionHistory: [
      { version: 1, status: "draft", updatedAt: "2026-02-28", actor: "Priya Sharma", note: "Created from Tax Invoice template" },
      { version: 1, status: "in_review", updatedAt: "2026-03-01", actor: "Priya Sharma", note: "Submitted for review to Arjun Mehta" },
      { version: 2, status: "issued", updatedAt: "2026-03-02", actor: "Arjun Mehta", note: "Approved and issued with SHA-256 fingerprint", sha256: "a3f2b8c1d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1" },
    ],
    folderId: "f5",
  },
  {
    id: "2",
    docId: "DOC-2026-002",
    title: "Purchase Order - Steelworks Ltd",
    category: "Finance",
    status: "in_review",
    version: 1,
    updatedAt: "2026-03-01",
    owner: "Arjun Mehta",
    ownerAvatar: "AM",
    projectName: "Steelworks Procurement",
    templateName: "Purchase Order",
    tags: ["procurement"],
    versionHistory: [
      { version: 1, status: "draft", updatedAt: "2026-02-27", actor: "Arjun Mehta", note: "Created from Purchase Order template" },
      { version: 1, status: "in_review", updatedAt: "2026-03-01", actor: "Arjun Mehta", note: "Submitted for review" },
    ],
    folderId: "f2",
  },
  {
    id: "3",
    docId: "DOC-2026-003",
    title: "Debit Note - InfoTech Services",
    category: "Finance",
    status: "draft",
    version: 1,
    updatedAt: "2026-02-28",
    owner: "Kavita Rao",
    ownerAvatar: "KR",
    templateName: "Debit Note",
    versionHistory: [
      { version: 1, status: "draft", updatedAt: "2026-02-28", actor: "Kavita Rao", note: "Created from Debit Note template" },
    ],
    folderId: "f3",
  },
  {
    id: "4",
    docId: "DOC-2026-004",
    title: "Bill of Supply - GreenLeaf Organics",
    category: "Finance",
    status: "signed",
    version: 3,
    updatedAt: "2026-02-25",
    owner: "Priya Sharma",
    ownerAvatar: "PS",
    projectName: "GreenLeaf Engagement",
    templateName: "Bill of Supply",
    sha256: "b4c3d2e1f0a9b8c7d6e5f4a3b2c1d0e9f8a7b6c5d4e3f2a1b0c9d8e7f6a5b4c3",
    issuedAt: "2026-02-24T10:15:00+05:30",
    locked: true,
    starred: true,
    tags: ["greenleaf", "signed"],
    versionHistory: [
      { version: 1, status: "draft", updatedAt: "2026-02-18", actor: "Priya Sharma", note: "Created from Bill of Supply template" },
      { version: 2, status: "issued", updatedAt: "2026-02-22", actor: "Priya Sharma", note: "Issued after review" },
      { version: 3, status: "signed", updatedAt: "2026-02-25", actor: "Priya Sharma", note: "E-signed by all parties", sha256: "b4c3d2e1f0a9b8c7d6e5f4a3b2c1d0e9f8a7b6c5d4e3f2a1b0c9d8e7f6a5b4c3" },
    ],
    folderId: "f4",
  },
  {
    id: "5",
    docId: "DOC-2026-005",
    title: "Self Invoice (RCM) - Unregistered Vendor",
    category: "Finance",
    status: "issued",
    version: 1,
    updatedAt: "2026-02-20",
    owner: "Arjun Mehta",
    ownerAvatar: "AM",
    projectName: "RCM Compliance Q4",
    templateName: "Self Invoice (RCM)",
    sha256: "c5d4e3f2a1b0c9d8e7f6a5b4c3d2e1f0a9b8c7d6e5f4a3b2c1d0e9f8a7b6c5d4",
    issuedAt: "2026-02-20T16:45:00+05:30",
    tags: ["RCM", "Q4"],
    versionHistory: [
      { version: 1, status: "draft", updatedAt: "2026-02-18", actor: "Arjun Mehta", note: "Created from Self Invoice (RCM) template" },
      { version: 1, status: "issued", updatedAt: "2026-02-20", actor: "Arjun Mehta", note: "Issued with SHA-256 fingerprint", sha256: "c5d4e3f2a1b0c9d8e7f6a5b4c3d2e1f0a9b8c7d6e5f4a3b2c1d0e9f8a7b6c5d4" },
    ],
    folderId: "f4",
  },
  {
    id: "6",
    docId: "DOC-2026-006",
    title: "Credit Note - RetailMart",
    category: "Finance",
    status: "draft",
    version: 1,
    updatedAt: "2026-03-03",
    owner: "Kavita Rao",
    ownerAvatar: "KR",
    templateName: "Credit Note",
    versionHistory: [
      { version: 1, status: "draft", updatedAt: "2026-03-03", actor: "Kavita Rao", note: "Created from Credit Note template" },
    ],
    folderId: "f3",
  },
  {
    id: "7",
    docId: "DOC-2026-007",
    title: "Tax Invoice - CloudTech Pvt Ltd",
    category: "Finance",
    status: "in_review",
    version: 2,
    updatedAt: "2026-03-01",
    owner: "Priya Sharma",
    ownerAvatar: "PS",
    projectName: "CloudTech Engagement",
    templateName: "Tax Invoice",
    tags: ["cloudtech"],
    versionHistory: [
      { version: 1, status: "draft", updatedAt: "2026-02-25", actor: "Priya Sharma", note: "Created from Tax Invoice template" },
      { version: 2, status: "in_review", updatedAt: "2026-03-01", actor: "Priya Sharma", note: "Updated line items, resubmitted for review" },
    ],
    folderId: "f5",
  },
  {
    id: "8",
    docId: "DOC-2026-008",
    title: "Purchase Order - NexGen Hardware",
    category: "Finance",
    status: "issued",
    version: 1,
    updatedAt: "2026-02-27",
    owner: "Kavita Rao",
    ownerAvatar: "KR",
    projectName: "NexGen Procurement",
    templateName: "Purchase Order",
    sha256: "d6e5f4a3b2c1d0e9f8a7b6c5d4e3f2a1b0c9d8e7f6a5b4c3d2e1f0a9b8c7d6e5",
    issuedAt: "2026-02-27T11:00:00+05:30",
    locked: true,
    versionHistory: [
      { version: 1, status: "draft", updatedAt: "2026-02-25", actor: "Kavita Rao", note: "Created from Purchase Order template" },
      { version: 1, status: "issued", updatedAt: "2026-02-27", actor: "Kavita Rao", note: "Issued with SHA-256 fingerprint", sha256: "d6e5f4a3b2c1d0e9f8a7b6c5d4e3f2a1b0c9d8e7f6a5b4c3d2e1f0a9b8c7d6e5" },
    ],
    folderId: "f2",
  },
];

export const templates: Template[] = [
  {
    id: "t1",
    name: "Tax Invoice",
    category: "Finance",
    pack: "GST Compliance Pack",
    estimatedTime: "~3 min",
    requiredFields: 22,
    badges: ["GST-ready (Rule 46 fields)"],
    version: "v4",
    updatedAt: "2026-02-15",
    description: "Standard GST tax invoice with all Rule 46 mandatory fields including supplier/recipient GSTIN, HSN/SAC codes, and tax breakup.",
    preparedBy: "Registered Supplier / Seller",
    preparedFor: "Buyer / Recipient (B2B or B2C)",
    summary: "Full GST tax invoice per Rule 46 of CGST Rules. Includes supplier & recipient GSTIN, HSN/SAC codes, itemised tax breakup (CGST + SGST or IGST), place of supply, reverse charge flag, and digital signature block. Supports both inter-state and intra-state transactions.",
  },
  {
    id: "t2",
    name: "Purchase Order",
    category: "Finance",
    pack: "GST Compliance Pack",
    estimatedTime: "~4 min",
    requiredFields: 18,
    badges: ["Linked to Tax Invoice"],
    version: "v3",
    updatedAt: "2026-02-20",
    description: "Purchase order with vendor details, delivery schedule, item-wise HSN mapping, and terms & conditions for procurement workflows.",
    preparedBy: "Buyer / Procurement Team",
    preparedFor: "Vendor / Supplier",
    summary: "Procurement-stage purchase order with vendor master mapping, delivery schedule, item-wise HSN codes, payment terms, and T&C. Auto-links to corresponding Tax Invoice upon receipt for three-way matching (PO → GRN → Invoice).",
  },
  {
    id: "t3",
    name: "Credit Note",
    category: "Finance",
    pack: "GST Compliance Pack",
    estimatedTime: "~3 min",
    requiredFields: 16,
    badges: ["GST-ready (Rule 46 fields)"],
    version: "v2",
    updatedAt: "2026-02-10",
    description: "GST credit note for post-supply price reductions, returns, or deficiency adjustments — linked to original invoice with auto tax recalculation.",
    preparedBy: "Original Supplier / Issuer",
    preparedFor: "Original Buyer / Recipient",
    summary: "Post-supply credit note under §34 of CGST Act for price reductions, goods returns, or service deficiency. References original invoice number, auto-recalculates CGST/SGST/IGST differential, and generates updated ITC-eligible values for the recipient.",
  },
  {
    id: "t4",
    name: "Debit Note",
    category: "Finance",
    pack: "GST Compliance Pack",
    estimatedTime: "~3 min",
    requiredFields: 16,
    badges: ["GST-ready (Rule 46 fields)"],
    version: "v2",
    updatedAt: "2026-02-18",
    description: "GST debit note for supplementary invoices covering post-supply price increases or undercharged tax, with original invoice reference.",
    preparedBy: "Original Supplier / Issuer",
    preparedFor: "Original Buyer / Recipient",
    summary: "Supplementary debit note under §34 of CGST Act for post-supply price increases or undercharged tax amounts. Links to original invoice, computes tax differential, and updates both outward liability for supplier and ITC for recipient.",
  },
  {
    id: "t5",
    name: "Bill of Supply",
    category: "Finance",
    pack: "GST Compliance Pack",
    estimatedTime: "~2 min",
    requiredFields: 14,
    badges: ["Exempt / Composition"],
    version: "v2",
    updatedAt: "2026-02-22",
    description: "Bill of supply for exempt goods/services or composition dealers — no tax breakup columns, Rule 49 compliant format.",
    preparedBy: "Exempt Supplier / Composition Dealer",
    preparedFor: "Buyer / Recipient",
    summary: "Bill of supply per Rule 49 for exempt goods/services or composition-scheme dealers. Omits tax breakup columns entirely. Includes supplier details, item descriptions, values, and mandatory declaration for composition dealers under §10 of CGST Act.",
  },
  {
    id: "t6",
    name: "Self Invoice (RCM)",
    category: "Finance",
    pack: "GST Compliance Pack",
    estimatedTime: "~3 min",
    requiredFields: 20,
    badges: ["Reverse Charge", "GST-ready"],
    version: "v1",
    updatedAt: "2026-02-25",
    description: "Self-invoice issued by recipient under Reverse Charge Mechanism (§9(3)/9(4)) for unregistered supplier purchases — auto-populates recipient as taxpayer.",
    preparedBy: "Recipient (as Taxpayer under RCM)",
    preparedFor: "Unregistered / Specified Supplier",
    summary: "Self-invoice under Reverse Charge Mechanism per §9(3)/9(4) of CGST Act. Issued by the registered recipient for purchases from unregistered suppliers. Auto-populates recipient's GSTIN as taxpayer, computes applicable CGST/SGST/IGST, and enables ITC claim for the recipient.",
  },
];

export const auditEvents: AuditEvent[] = [
  { id: "e1", type: "created", actor: "Priya Sharma", at: "2026-02-28T09:00:00+05:30", description: "Doclate created from Tax Invoice template" },
  { id: "e2", type: "edited", actor: "Priya Sharma", at: "2026-02-28T09:30:00+05:30", description: "Updated line items and totals" },
  { id: "e3", type: "submitted_for_review", actor: "Priya Sharma", at: "2026-03-01T10:00:00+05:30", description: "Submitted for review to Arjun Mehta" },
  { id: "e4", type: "approved", actor: "Arjun Mehta", at: "2026-03-01T14:00:00+05:30", description: "Approved with comment: 'All fields verified'" },
  { id: "e5", type: "issued", actor: "Priya Sharma", at: "2026-03-02T14:30:00+05:30", description: "Doclate issued as v2 with SHA-256 fingerprint" },
  { id: "e6", type: "exported", actor: "Priya Sharma", at: "2026-03-02T14:35:00+05:30", description: "Exported as PDF (no watermark)" },
];

export const statusColors: Record<string, { bg: string; text: string }> = {
  draft: { bg: "bg-amber-50 border-amber-200", text: "text-amber-700" },
  in_review: { bg: "bg-blue-50 border-blue-200", text: "text-blue-700" },
  issued: { bg: "bg-emerald-50 border-emerald-200", text: "text-emerald-700" },
  signed: { bg: "bg-purple-50 border-purple-200", text: "text-purple-700" },
  archived: { bg: "bg-gray-50 border-gray-200", text: "text-gray-500" },
};

export const statusLabels: Record<string, string> = {
  draft: "Draft",
  in_review: "In Review",
  issued: "Issued",
  signed: "Signed",
  archived: "Archived",
};

export const categoryColors: Record<string, string> = {
  Finance: "bg-green-50 text-green-700 border-green-200",
  Secretarial: "bg-indigo-50 text-indigo-700 border-indigo-200",
  HR: "bg-orange-50 text-orange-700 border-orange-200",
  Legal: "bg-rose-50 text-rose-700 border-rose-200",
  Compliance: "bg-cyan-50 text-cyan-700 border-cyan-200",
};

export interface Folder {
  id: string;
  name: string;
  color: string;
  parentId: string | null;
  createdAt: string;
  updatedAt: string;
  description?: string;
}

export const folderColors: Record<string, { bg: string; text: string; icon: string; border: string }> = {
  indigo:  { bg: "bg-indigo-50",  text: "text-indigo-600",  icon: "text-indigo-500",  border: "border-indigo-200" },
  emerald: { bg: "bg-emerald-50", text: "text-emerald-600", icon: "text-emerald-500", border: "border-emerald-200" },
  amber:   { bg: "bg-amber-50",   text: "text-amber-600",   icon: "text-amber-500",   border: "border-amber-200" },
  rose:    { bg: "bg-rose-50",    text: "text-rose-600",    icon: "text-rose-500",    border: "border-rose-200" },
  violet:  { bg: "bg-violet-50",  text: "text-violet-600",  icon: "text-violet-500",  border: "border-violet-200" },
  cyan:    { bg: "bg-cyan-50",    text: "text-cyan-600",    icon: "text-cyan-500",    border: "border-cyan-200" },
  gray:    { bg: "bg-gray-50",    text: "text-gray-600",    icon: "text-gray-500",    border: "border-gray-200" },
};

export const folders: Folder[] = [
  { id: "f1", name: "GST Q4 Returns",  color: "indigo",  parentId: null, createdAt: "2026-02-01", updatedAt: "2026-03-02", description: "All Q4 GST invoices and returns" },
  { id: "f2", name: "Procurement",     color: "emerald", parentId: null, createdAt: "2026-02-05", updatedAt: "2026-03-01", description: "Purchase orders and vendor docs" },
  { id: "f3", name: "Adjustments",     color: "amber",   parentId: null, createdAt: "2026-02-10", updatedAt: "2026-03-03", description: "Credit notes, debit notes, adjustments" },
  { id: "f4", name: "Compliance",      color: "rose",    parentId: null, createdAt: "2026-02-12", updatedAt: "2026-02-25", description: "RCM self-invoices and bills of supply" },
  { id: "f5", name: "Webcraft Project", color: "violet", parentId: "f1", createdAt: "2026-02-15", updatedAt: "2026-03-02", description: "Webcraft Solutions engagement" },
  { id: "f6", name: "Archive 2025",    color: "gray",    parentId: null, createdAt: "2026-01-05", updatedAt: "2026-01-15", description: "Older documents for retention" },
  { id: "f7", name: "CloudTech Invoices", color: "cyan", parentId: "f1", createdAt: "2026-02-20", updatedAt: "2026-03-01", description: "CloudTech Pvt Ltd invoices" },
  { id: "f8", name: "Steelworks POs",  color: "emerald", parentId: "f2", createdAt: "2026-02-22", updatedAt: "2026-03-01", description: "Steelworks Ltd purchase orders" },
  { id: "f9", name: "RCM Docs",        color: "rose",    parentId: "f4", createdAt: "2026-02-14", updatedAt: "2026-02-25", description: "Reverse Charge Mechanism documents" },
];

// ── Helpers ──

/** Find a document by its docId (e.g. "DOC-2026-001") */
export function findDocumentByDocId(docId: string): Document | undefined {
  return documents.find((d) => d.docId === docId);
}