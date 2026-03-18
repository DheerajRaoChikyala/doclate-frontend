// Signing module data models & mock data

export type SigningStatus = "awaiting" | "in_progress" | "completed" | "expired" | "revoked";
export type SignerStatus = "not_viewed" | "viewed" | "started" | "signed" | "failed" | "declined";
export type SigningMethod = "otp_verified" | "aadhaar_esign" | "dsc";
export type SignerRole = "signer" | "approver" | "cc";
export type DocCategory = "Legal" | "HR" | "Finance" | "Internal" | "Vendor" | "Board";

export interface SigningRequest {
  id: string;
  requestId: string;
  docId: string;
  docTitle: string;
  docVersionId: string;
  category: DocCategory;
  status: SigningStatus;
  sha256: string;
  displayFingerprint: string;
  signers: Signer[];
  expiresAt: string;
  createdAt: string;
  completedAt?: string;
  owner: string;
  ownerEmail: string;
  message?: string;
  reminderSchedule: number[];
  deliveryChannels: string[];
  uvc?: string;
}

export interface Signer {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: SignerRole;
  methodAllowed: SigningMethod[];
  methodUsed?: SigningMethod;
  status: SignerStatus;
  signedAt?: string;
  lastReminderSent?: string;
  signatureHash?: string;
  colorCode: string;
}

export interface SignatureRecord {
  id: string;
  signerId: string;
  requestId: string;
  methodUsed: SigningMethod;
  signedAt: string;
  signatureHash: string;
  ipMasked: string;
  userAgent: string;
}

export interface SignEvent {
  id: string;
  requestId: string;
  type: string;
  at: string;
  actor: string;
  description: string;
  ipMasked?: string;
}

export interface SignEvidence {
  id: string;
  signatureId: string;
  certChainRef?: string;
  ocspRef?: string;
  crlRef?: string;
  tsaRef?: string;
}

export interface UvcCode {
  uvc: string;
  requestId: string;
  status: "active" | "expired" | "revoked";
  expiresAt: string;
  createdAt: string;
}

export interface VerifyAttempt {
  id: string;
  uvc: string;
  result: "valid" | "expired" | "revoked" | "not_found";
  at: string;
  ipMasked: string;
}

export interface SigningPolicy {
  id: string;
  tenantId: string;
  docCategory: DocCategory;
  allowOtp: boolean;
  allowEsign: boolean;
  allowDsc: boolean;
  linkExpiryDays: number;
  requireReviewCheckbox: boolean;
  disablePartialDownload: boolean;
  evidenceAutoAttach: boolean;
  otpSendsPerHour: number;
  verifyAttemptsPerHourPerIp: number;
  fileUploadMaxSizeMb: number;
  auditLogRetentionDays: number;
  signedPdfRetentionDays: number;
}

export interface UserProfile {
  id: string;
  email: string;
  emailVerified: boolean;
  fullName: string;
  designation?: string;
  phone?: string;
  phoneVerified: boolean;
  avatarInitials: string;
  signatureImageUrl?: string;
  mfaEnabled: boolean;
  createdAt: string;
}

// --- Mock data ---

const signerColors = ["#6366f1", "#ec4899", "#f59e0b", "#10b981", "#8b5cf6", "#ef4444"];

export const mockProfile: UserProfile = {
  id: "u1",
  email: "priya.sharma@aiyug.com",
  emailVerified: true,
  fullName: "Priya Sharma",
  designation: "Finance Manager",
  phone: "+91 98xxx xxx90",
  phoneVerified: true,
  avatarInitials: "PS",
  mfaEnabled: false,
  createdAt: "2025-11-15T10:00:00+05:30",
};

export const mockSigningRequests: SigningRequest[] = [
  {
    id: "sr1",
    requestId: "SGN-2026-001",
    docId: "DOC-2026-001",
    docTitle: "Tax Invoice - Webcraft Solutions",
    docVersionId: "v2-001",
    category: "Finance",
    status: "completed",
    sha256: "a3f2b8c1d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1",
    displayFingerprint: "a3f2b8c1d4e5...c7d8e9f0a1",
    signers: [
      { id: "s1", name: "Arjun Mehta", email: "arjun@webcraft.in", role: "signer", methodAllowed: ["otp_verified", "aadhaar_esign"], methodUsed: "otp_verified", status: "signed", signedAt: "2026-03-02T16:00:00+05:30", lastReminderSent: "2026-03-02T10:00:00+05:30", signatureHash: "e4f5a6b7c8d9", colorCode: signerColors[0] },
      { id: "s2", name: "Priya Sharma", email: "priya.sharma@aiyug.com", role: "approver", methodAllowed: ["otp_verified"], methodUsed: "otp_verified", status: "signed", signedAt: "2026-03-02T17:30:00+05:30", signatureHash: "f5a6b7c8d9e0", colorCode: signerColors[1] },
    ],
    expiresAt: "2026-03-09T23:59:59+05:30",
    createdAt: "2026-03-02T09:00:00+05:30",
    completedAt: "2026-03-02T17:30:00+05:30",
    owner: "Priya Sharma",
    ownerEmail: "priya.sharma@aiyug.com",
    message: "Please sign the tax invoice for Webcraft Q4 deliverables.",
    reminderSchedule: [24, 48],
    deliveryChannels: ["email"],
    uvc: "AYG-SGN-7K3M9P",
  },
  {
    id: "sr2",
    requestId: "SGN-2026-002",
    docId: "DOC-2026-003",
    docTitle: "Employment Agreement - Rahul Verma",
    docVersionId: "v1-003",
    category: "HR",
    status: "awaiting",
    sha256: "b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5",
    displayFingerprint: "b4c5d6e7f8a9...e1f2a3b4c5",
    signers: [
      { id: "s3", name: "Rahul Verma", email: "rahul.verma@gmail.com", role: "signer", methodAllowed: ["aadhaar_esign", "otp_verified"], status: "not_viewed", colorCode: signerColors[0] },
      { id: "s4", name: "Sneha Kapoor", email: "sneha@aiyug.com", role: "approver", methodAllowed: ["otp_verified"], status: "not_viewed", colorCode: signerColors[1] },
    ],
    expiresAt: "2026-03-12T23:59:59+05:30",
    createdAt: "2026-03-04T11:00:00+05:30",
    owner: "Sneha Kapoor",
    ownerEmail: "sneha@aiyug.com",
    message: "Hi Rahul, please sign the employment agreement at your earliest convenience.",
    reminderSchedule: [24, 48],
    deliveryChannels: ["email"],
  },
  {
    id: "sr3",
    requestId: "SGN-2026-003",
    docId: "DOC-2026-005",
    docTitle: "Vendor Contract - Steelworks Ltd",
    docVersionId: "v1-005",
    category: "Legal",
    status: "in_progress",
    sha256: "c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6",
    displayFingerprint: "c5d6e7f8a9b0...f2a3b4c5d6",
    signers: [
      { id: "s5", name: "Vikram Singh", email: "vikram@steelworks.in", role: "signer", methodAllowed: ["aadhaar_esign", "dsc"], methodUsed: "aadhaar_esign", status: "signed", signedAt: "2026-03-04T14:00:00+05:30", signatureHash: "a1b2c3d4e5f6", colorCode: signerColors[0] },
      { id: "s6", name: "Priya Sharma", email: "priya.sharma@aiyug.com", role: "signer", methodAllowed: ["aadhaar_esign", "dsc"], status: "viewed", colorCode: signerColors[1] },
    ],
    expiresAt: "2026-03-11T23:59:59+05:30",
    createdAt: "2026-03-03T15:00:00+05:30",
    owner: "Priya Sharma",
    ownerEmail: "priya.sharma@aiyug.com",
    reminderSchedule: [24, 48, 72],
    deliveryChannels: ["email"],
  },
  {
    id: "sr4",
    requestId: "SGN-2026-004",
    docId: "DOC-2026-007",
    docTitle: "Board Resolution - Q1 Approval",
    docVersionId: "v1-007",
    category: "Board",
    status: "expired",
    sha256: "d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7",
    displayFingerprint: "d6e7f8a9b0c1...a3b4c5d6e7",
    signers: [
      { id: "s7", name: "Amit Patel", email: "amit.patel@aiyug.com", role: "signer", methodAllowed: ["dsc"], status: "viewed", colorCode: signerColors[0] },
      { id: "s8", name: "Neha Gupta", email: "neha@aiyug.com", role: "signer", methodAllowed: ["dsc"], status: "not_viewed", colorCode: signerColors[1] },
    ],
    expiresAt: "2026-02-28T23:59:59+05:30",
    createdAt: "2026-02-21T09:00:00+05:30",
    owner: "Priya Sharma",
    ownerEmail: "priya.sharma@aiyug.com",
    reminderSchedule: [24, 48],
    deliveryChannels: ["email"],
  },
  {
    id: "sr5",
    requestId: "SGN-2026-005",
    docId: "DOC-2026-009",
    docTitle: "NDA - TechVentures Inc",
    docVersionId: "v2-009",
    category: "Legal",
    status: "revoked",
    sha256: "e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8",
    displayFingerprint: "e7f8a9b0c1d2...b4c5d6e7f8",
    signers: [
      { id: "s9", name: "John Smith", email: "john@techventures.com", role: "signer", methodAllowed: ["aadhaar_esign"], status: "viewed", colorCode: signerColors[0] },
    ],
    expiresAt: "2026-03-10T23:59:59+05:30",
    createdAt: "2026-03-01T11:00:00+05:30",
    owner: "Priya Sharma",
    ownerEmail: "priya.sharma@aiyug.com",
    reminderSchedule: [24],
    deliveryChannels: ["email"],
  },
  {
    id: "sr6",
    requestId: "SGN-2026-006",
    docId: "DOC-2026-002",
    docTitle: "Purchase Order - Office Supplies",
    docVersionId: "v1-002",
    category: "Finance",
    status: "in_progress",
    sha256: "f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9",
    displayFingerprint: "f8a9b0c1d2e3...c5d6e7f8a9",
    signers: [
      { id: "s10", name: "Rajesh Kumar", email: "rajesh@suppliers.in", role: "signer", methodAllowed: ["otp_verified"], methodUsed: "otp_verified", status: "signed", signedAt: "2026-03-05T10:00:00+05:30", signatureHash: "b2c3d4e5f6a7", colorCode: signerColors[0] },
      { id: "s11", name: "Meera Joshi", email: "meera@aiyug.com", role: "approver", methodAllowed: ["otp_verified"], status: "started", colorCode: signerColors[1] },
    ],
    expiresAt: "2026-03-12T23:59:59+05:30",
    createdAt: "2026-03-04T14:00:00+05:30",
    owner: "Meera Joshi",
    ownerEmail: "meera@aiyug.com",
    reminderSchedule: [24, 48],
    deliveryChannels: ["email"],
  },
];

export const mockSignEvents: Record<string, SignEvent[]> = {
  sr1: [
    { id: "ev1", requestId: "sr1", type: "request.created", at: "2026-03-02T09:00:00+05:30", actor: "Priya Sharma", description: "Signing request created" },
    { id: "ev2", requestId: "sr1", type: "request.sent", at: "2026-03-02T09:01:00+05:30", actor: "System", description: "Signing links delivered via email" },
    { id: "ev3", requestId: "sr1", type: "signer.viewed", at: "2026-03-02T10:15:00+05:30", actor: "Arjun Mehta", description: "Signer viewed the document" },
    { id: "ev4", requestId: "sr1", type: "otp.sent", at: "2026-03-02T15:45:00+05:30", actor: "System", description: "OTP sent to arjun@webcraft.in" },
    { id: "ev5", requestId: "sr1", type: "otp.verified", at: "2026-03-02T15:46:00+05:30", actor: "Arjun Mehta", description: "OTP verified successfully" },
    { id: "ev6", requestId: "sr1", type: "signature.completed", at: "2026-03-02T16:00:00+05:30", actor: "Arjun Mehta", description: "Signature completed via OTP Verified", ipMasked: "103.xxx.xxx.42" },
    { id: "ev7", requestId: "sr1", type: "signer.viewed", at: "2026-03-02T17:00:00+05:30", actor: "Priya Sharma", description: "Approver viewed the document" },
    { id: "ev8", requestId: "sr1", type: "otp.sent", at: "2026-03-02T17:25:00+05:30", actor: "System", description: "OTP sent to priya.sharma@aiyug.com" },
    { id: "ev9", requestId: "sr1", type: "otp.verified", at: "2026-03-02T17:26:00+05:30", actor: "Priya Sharma", description: "OTP verified successfully" },
    { id: "ev10", requestId: "sr1", type: "signature.completed", at: "2026-03-02T17:30:00+05:30", actor: "Priya Sharma", description: "Signature completed via OTP Verified", ipMasked: "49.xxx.xxx.18" },
    { id: "ev11", requestId: "sr1", type: "verification.uvc_generated", at: "2026-03-02T17:30:01+05:30", actor: "System", description: "UVC generated: AYG-SGN-7K3M9P" },
    { id: "ev12", requestId: "sr1", type: "evidence.downloaded", at: "2026-03-02T18:00:00+05:30", actor: "Priya Sharma", description: "Evidence pack downloaded" },
  ],
  sr3: [
    { id: "ev20", requestId: "sr3", type: "request.created", at: "2026-03-03T15:00:00+05:30", actor: "Priya Sharma", description: "Signing request created" },
    { id: "ev21", requestId: "sr3", type: "request.sent", at: "2026-03-03T15:01:00+05:30", actor: "System", description: "Signing links delivered via email" },
    { id: "ev22", requestId: "sr3", type: "signer.viewed", at: "2026-03-04T09:30:00+05:30", actor: "Vikram Singh", description: "Signer viewed the document" },
    { id: "ev23", requestId: "sr3", type: "method.selected", at: "2026-03-04T13:45:00+05:30", actor: "Vikram Singh", description: "Selected Aadhaar eSign method" },
    { id: "ev24", requestId: "sr3", type: "signature.completed", at: "2026-03-04T14:00:00+05:30", actor: "Vikram Singh", description: "Signature completed via Aadhaar eSign", ipMasked: "122.xxx.xxx.77" },
    { id: "ev25", requestId: "sr3", type: "signer.viewed", at: "2026-03-05T08:00:00+05:30", actor: "Priya Sharma", description: "Signer viewed the document" },
  ],
};

export const mockUvcCodes: UvcCode[] = [
  { uvc: "AYG-SGN-7K3M9P", requestId: "sr1", status: "active", expiresAt: "2027-03-02T17:30:00+05:30", createdAt: "2026-03-02T17:30:01+05:30" },
];

export const mockPolicies: SigningPolicy[] = [
  { id: "p1", tenantId: "t1", docCategory: "Legal", allowOtp: false, allowEsign: true, allowDsc: true, linkExpiryDays: 7, requireReviewCheckbox: true, disablePartialDownload: true, evidenceAutoAttach: true, otpSendsPerHour: 5, verifyAttemptsPerHourPerIp: 10, fileUploadMaxSizeMb: 25, auditLogRetentionDays: 365, signedPdfRetentionDays: 365 },
  { id: "p2", tenantId: "t1", docCategory: "HR", allowOtp: true, allowEsign: true, allowDsc: false, linkExpiryDays: 7, requireReviewCheckbox: false, disablePartialDownload: false, evidenceAutoAttach: true, otpSendsPerHour: 5, verifyAttemptsPerHourPerIp: 10, fileUploadMaxSizeMb: 25, auditLogRetentionDays: 180, signedPdfRetentionDays: 365 },
  { id: "p3", tenantId: "t1", docCategory: "Finance", allowOtp: true, allowEsign: true, allowDsc: true, linkExpiryDays: 7, requireReviewCheckbox: false, disablePartialDownload: false, evidenceAutoAttach: true, otpSendsPerHour: 5, verifyAttemptsPerHourPerIp: 10, fileUploadMaxSizeMb: 25, auditLogRetentionDays: 180, signedPdfRetentionDays: 365 },
  { id: "p4", tenantId: "t1", docCategory: "Board", allowOtp: false, allowEsign: true, allowDsc: true, linkExpiryDays: 14, requireReviewCheckbox: true, disablePartialDownload: true, evidenceAutoAttach: true, otpSendsPerHour: 3, verifyAttemptsPerHourPerIp: 5, fileUploadMaxSizeMb: 50, auditLogRetentionDays: 365, signedPdfRetentionDays: 730 },
];

// Helpers
export const signingStatusLabels: Record<SigningStatus, string> = {
  awaiting: "Awaiting",
  in_progress: "In Progress",
  completed: "Completed",
  expired: "Expired",
  revoked: "Revoked",
};

export const signingStatusColors: Record<SigningStatus, { text: string; bg: string; dot: string }> = {
  awaiting: { text: "text-amber-700", bg: "bg-amber-50", dot: "bg-amber-500" },
  in_progress: { text: "text-blue-700", bg: "bg-blue-50", dot: "bg-blue-500" },
  completed: { text: "text-emerald-700", bg: "bg-emerald-50", dot: "bg-emerald-500" },
  expired: { text: "text-gray-600", bg: "bg-gray-100", dot: "bg-gray-400" },
  revoked: { text: "text-red-700", bg: "bg-red-50", dot: "bg-red-500" },
};

export const signerStatusLabels: Record<SignerStatus, string> = {
  not_viewed: "Not Viewed",
  viewed: "Viewed",
  started: "Started",
  signed: "Signed",
  failed: "Failed",
  declined: "Declined",
};

export const methodLabels: Record<SigningMethod, string> = {
  otp_verified: "OTP Verified",
  aadhaar_esign: "Aadhaar eSign",
  dsc: "DSC",
};

export const methodDescriptions: Record<SigningMethod, string> = {
  otp_verified: "OTP Verified captures signer intent and creates an audit record. For legal-grade electronic signatures, use Aadhaar eSign or DSC.",
  aadhaar_esign: "Aadhaar eSign uses licensed eSign services. For privacy, only the document fingerprint (hash) is submitted for signing.",
  dsc: "DSC signing uses your Digital Signature Certificate. You may need your signing token or signing application.",
};

// ── Helpers to bridge editor ↔ signing module ──

/** Find signing request(s) for a given document ID */
export function getSigningRequestsForDoc(docId: string): SigningRequest[] {
  return mockSigningRequests.filter((r) => r.docId === docId);
}

/** Get the most recent / active signing request for a doc */
export function getActiveSigningRequestForDoc(docId: string): SigningRequest | null {
  const requests = getSigningRequestsForDoc(docId);
  // Prefer in_progress or awaiting, then completed, then any
  const active = requests.find((r) => r.status === "in_progress")
    || requests.find((r) => r.status === "awaiting")
    || requests.find((r) => r.status === "completed")
    || requests[0]
    || null;
  return active;
}

/** Compute signing progress summary for a request */
export function getSigningProgress(request: SigningRequest): {
  signed: number;
  total: number;
  percent: number;
  label: string;
  signers: { name: string; status: SignerStatus; signedAt?: string }[];
} {
  const signers = request.signers.filter((s) => s.role !== "cc");
  const signed = signers.filter((s) => s.status === "signed").length;
  const total = signers.length;
  const percent = total > 0 ? Math.round((signed / total) * 100) : 0;
  const label = request.status === "completed"
    ? "All signed"
    : request.status === "expired"
    ? "Expired"
    : request.status === "revoked"
    ? "Revoked"
    : `${signed}/${total} signed`;
  return {
    signed,
    total,
    percent,
    label,
    signers: signers.map((s) => ({ name: s.name, status: s.status, signedAt: s.signedAt })),
  };
}