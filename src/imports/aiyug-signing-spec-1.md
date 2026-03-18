# Aiyug Workspace Signing and SignIDed Specification

## Executive summary

Aiyug Phase‑1 Signing is a **document‑centric signing orchestration** layer inside Aiyug Workspace that produces **audit‑ready evidence** and activates **SignIDed** (a public verification page) for every finalized signed document.  
This spec defines **end‑to‑end flows**, **screen‑level UI states/microcopy/error handling**, **RBAC & signer roles**, **data model + APIs/webhooks**, and **legal‑safe UX wording** aligned to India’s IT Act, Evidence Act, CCA eSign, DPDP, and CERT‑In directions. citeturn0search1turn0search6turn1search6turn1search1turn1search0  
Unspecified inputs are treated as assumptions (eSign/DSC provider selection, OTP delivery channel pricing, and final domain for SignIDed).

## Assumptions and scope

### Phase scope

This document covers **only**:
- **Aiyug Workspace → Signing module** (admin + internal users + external signers)
- **SignIDed public verification page** (UVC verify + optional PDF upload, and privacy gating)

It assumes **Doclate already exists** as the document source (Draft → Review → Issued) and that the signing process operates on an **Issued snapshot** (immutable for the signing transaction).

### Key assumptions to confirm internally

- Aadhaar eSign is delivered via **licensed eSign providers / CA ecosystem** (partner integration), not via Aiyug becoming a CA in Phase‑1. CCA describes eSign as an online electronic signature service governed by e-authentication guidelines, and highlights “thumbprint (hash)” submission rather than full document submission for privacy. citeturn1search6turn1search2  
- DSC signing experience will be either (a) integrated through a helper app/agent pattern, or (b) supported as a “sign externally and upload signed PDF” fallback in Phase‑1A (recommended to avoid browser token complexity in the first 12 weeks).  
- OTP delivery channel priority: **email OTP first** (low cost), then **SMS OTP** only when policy requires; OTP security controls follow OWASP MFA guidance (TTL, attempt caps, secure handling). citeturn2search3  

### Legal and compliance baseline (must align)

- **IT Act, 2000**: electronic signatures and legal recognition (notably §3A, §5). citeturn0search1turn0search5  
- **Indian Evidence Act**: admissibility of electronic records (§65B) and presumptions for secure electronic records/signatures (§85B). citeturn0search6turn0search7  
- **CCA eSign framework** for Aadhaar eSign integration posture and privacy-hash posture. citeturn1search6turn1search2  
- **DPDP Act, 2023**: purpose limitation, notice, safeguards, retention/deletion readiness. citeturn1search1  
- **CERT‑In Directions (2022)**: incident reporting timelines, log retention, time sync expectations for service providers. citeturn1search0  
- **PAdES readiness**: ETSI EN 319 142‑1 baseline and LTV embedding principles; PDF 2.0 references (ISO 32000‑2). citeturn1search3turn2search0turn2search4  

## End-to-end user flows and screen specifications

### Flow map

```mermaid
flowchart LR
  A[Signup/Login] --> B[Profile & Workspace Setup]
  B --> C[Dashboard]
  C --> D[Signing: Overview]
  D --> E[Requests List]
  E --> F[Create Signing Request Wizard]
  E --> G[Request Detail]
  F --> G
  G --> H[Signer Link Landing]
  H --> I[Review]
  I --> J[Choose Method]
  J --> K[Verify Identity]
  K --> L[Signed Confirmation]
  L --> M[Proof Pack + Evidence]
  L --> N[Generate UVC/QR]
  N --> O[SignIDed Verify Landing]
  O --> P[Verify Result]
```

### Global UI and accessibility rules (apply to all screens)

- Every form field must have a visible label (not placeholder-only), inline validation, and accessible error messages linked via aria-describedby.
- Keyboard support: tab order, Enter to submit, Escape closes modals; OTP inputs support paste to fill all boxes.
- Color contrast: use WCAG thresholds (≥4.5:1 for normal text; treat threshold as strict). citeturn3search3  
- Status should never rely only on color (use icon + label: “Valid”, “Expired”, “Revoked”, “Not found”).
- Loading states must include both skeleton UI and a text status for screen readers.

### Signup and login (Signing prerequisites)

Even though Signing is the focus, this flow must be consistent because it underpins identity and audit evidence.

#### Screen: Signup

**Purpose**: create a verified user identity, minimal friction baseline.

**Components**
- Work email (required)
- Password (required)
- Continue with Google (optional)
- Checkbox: “I agree to Terms & Privacy Policy” (required)

**Microcopy (paste-ready)**
- Helper: “We use your email to secure your workspace and deliver signing notifications.”
- Consent line: “By continuing, you agree to our Terms and acknowledge our Privacy Policy.”

**Validation**
- Email format check
- Password policy (min length, complexity)
- Prevent duplicate accounts via “Email already exists → Log in”

**Events**
- `auth.signup_started`
- `auth.signup_completed`
- `auth.signup_failed`

**Acceptance criteria**
- Account creation logs: timestamp, IP (masked in UI), user agent in audit event store.

#### Screen: Login (password + OTP alternative)

**Purpose**: allow quick entry while maintaining secure authentication patterns.

**OTP security requirements**
- TTL <= 10 minutes
- Attempt cap (e.g., 5 attempts), then cooldown
- Resend invalidates prior OTP
- Never log OTP value; log only send/verify events. citeturn2search3  

**Microcopy**
- “We’ll send a one-time code to your verified email/phone.”
- Error: “That code didn’t work. Try again. (3 attempts left)”

### Profile and workspace setup (Signing identity)

#### Screen: Profile

**Purpose**: define an identity that appears in evidence/audit packs and signature stamps (display only).

**Fields**
- Full name (required)
- Role / designation (optional but recommended)
- Email (verified badge)
- Phone (verified badge; required if SMS OTP is enforced)
- Signature appearance (optional image, used only as a visible mark; not the cryptographic signature)

**Microcopy**
- “Your designation may appear in audit evidence as part of the signing record.”
- “Signature image is for visual display; legal signature is cryptographic.”

**DPDP notice reminder**
- “We collect contact details to deliver signing verification and notifications.” citeturn1search1  

### Dashboard entry points for Signing

#### Dashboard widget: “Needs your attention”

**Cards**
- “Awaiting your signature”
- “Expiring within 24 hours”
- “Waiting on external signer”

**CTA per card**
- Primary: “Sign now”
- Secondary: “Resend reminder”
- Tertiary: “Open request”

**Acceptance criteria**
- Card counts match Signing list filters (no mismatch).

---

## Signing module: screens, states, microcopy, error handling

### Signing: information architecture

Tabs:
- Overview
- Requests (All)
- Awaiting
- In progress
- Completed
- Expired
- Revoked
- Settings (Admin-only shortcut)

### Screen: Signing Overview

**Purpose**: operations control panel for signing.

**Above-fold KPIs**
- Pending requests
- Completed (7d / 30d)
- Expired (7d / 30d)
- Revoked (7d / 30d)
- Median time to complete
- Delivery health (OTP/email bounce rate)

**Action queue**
- “Reminders due” (sorted by due date)
- “Expiring soon”
- “Failures” (delivery failures, repeated OTP failures)

**States**
- Loading: skeleton tiles + “Loading signing overview…”
- Empty: “No signing activity yet. Create your first request.”

### Screen: Requests list (All + filter views)

**Columns**
- Document (title + docId)
- Category (Legal/HR/Finance/etc.)
- Status (Awaiting / In progress / Completed / Expired / Revoked)
- Progress (1/2 signed)
- Due date
- Owner (creator)
- Actions

**Filter controls**
- Status
- Category
- Date range
- Method (OTP / Aadhaar eSign / DSC)
- My requests toggle
- Search: doc name, docId, signer email

**Row actions**
- Open
- Resend reminder (if status Awaiting/In progress)
- Copy signing link (admin policy dependent)
- Extend expiry (admin-only)
- Revoke request (admin/owner only)

**Microcopy**
- Status hint: “Expired means the signing link is no longer valid. You can re-send with a new expiry.”
- “Revoked means the issuer canceled the request. A new request is required.”

**Error states**
- Fetch failed: “Couldn’t load signing requests. Retry.” + incident ID
- Permission denied: “You don’t have access to this signing request.”

**Accessibility**
- Table rows keyboard navigable; actions menu accessible via keyboard.

### Create Signing Request wizard (Figma-ready specification)

**Wizard steps**
- Select document
- Add signers
- Place fields
- Policies & delivery
- Review & send

#### Step: Select document

**Rules**
- Only **Issued** documents can be sent by default (recommended). If not issued: show warning + require “Create signing snapshot” action.
- System creates immutable `docVersionId` used for signing & hashing.

**Microcopy**
- “Signing locks the document content. We’ll create a signing snapshot.”

#### Step: Add signers

**Per signer inputs**
- Full name (required)
- Email (required)
- Phone (optional; required if SMS OTP is enforced by policy)
- Signer role: Signer / Approver (optional) / CC (optional)
- Signing order: Parallel (Phase‑1A). Sequential (Phase‑1B/1C).

**Method allowed**
- Aadhaar eSign (Legal)
- DSC (Legal)
- OTP Verified (Internal/Workflow)

**Method availability rules**
- Determined by (a) doc category, (b) workspace policy, (c) signer context (external vs internal).
- If category=Legal and workspace policy forbids OTP: disable OTP option with tooltip: “Disabled by policy for Legal documents.”

**Microcopy**
- For Aadhaar eSign option: “Aadhaar eSign is provided via licensed eSign services.” citeturn1search6  
- For OTP: “OTP Verified is recommended for internal approvals and low-risk documents.”

#### Step: Place fields

**Field types**
- Signature (required for each signer)
- Name (auto)
- Date/time (auto, IST with UTC tooltip)
- Purpose/Reason (optional)
- Location (optional)

**Rules**
- At least one signature field for each signer.
- Field placement per signer color-coded + label.

**Error states**
- “Missing signature field for Signer 2.”
- “Overlapping fields not allowed.”

#### Step: Policies & delivery

**Policy settings**
- Expiry (default 7 days, configurable)
- Reminders (e.g., 24h + 48h)
- Delivery channels: Email (default), WhatsApp (if integrated), SMS (if enabled)
- Message to signers

**Rate limit note**
- Resend reminder capped (e.g., 3 per day per signer) to prevent abuse; aligns with OWASP resource consumption concerns. citeturn3search2  

#### Step: Review & send

Show:
- Document details: title, docId, version, SHA‑256 fingerprint (truncated)
- Signers list + allowed methods
- Expiry + reminders + channels

CTA:
- “Send signing request”

**Success state**
- “Request sent. We’ll notify signers and track progress.”

**Failure state**
- “Request could not be sent. Retry.” + incident ID

### Signing Request Detail (issuer/admin view)

Tabs:
- Overview
- Signers
- Evidence
- Activity log
- Actions

#### Overview tab

Show:
- Status + progress bar
- Timeline events (created, delivered, viewed, signed)
- Next action + due date

CTAs:
- Resend reminder
- Extend expiry
- Copy link (policy based)
- Revoke request

#### Signers tab

Per signer:
- Status: Not viewed / Viewed / Started / Signed / Failed
- Last reminder sent
- Method used (after completion)
- “Resend reminder” (if pending)
- “Replace signer” (admin-only; creates new signer record + audit event)

#### Evidence tab (Proof Pack v1)

Provide:
- Signed document (download)
- Evidence report PDF (download)
- Hash fingerprint
- Signature IDs
- Method used
- Timestamps IST and UTC
- Certificate chain status (for eSign/DSC flows)
- Revocation status

**Evidence rationale**  
Evidence Act §65B is commonly used to admit electronic records; your export should be designed to support “computer output” evidence packaging. citeturn0search6  
Do not overclaim “secure electronic signature” presumptions unless you meet statutory secure criteria; Evidence Act §85B highlights presumptions tied to “secure” records/signatures. citeturn0search7  

#### Activity log tab (immutable)

Log:
- request.created
- request.sent
- signer.viewed
- otp.sent / otp.verified (no OTP content stored) citeturn2search3  
- method.selected
- signature.completed
- request.expired
- request.revoked
- evidence.downloaded
- verification.uvc_generated

CERT‑In directions emphasize security practices and incident readiness; operationally treat these logs as mandatory for your security posture and retention baseline. citeturn1search0  

---

## Signer experience (external)

### Signer link landing

**Purpose**: confirm context and reduce phishing concerns.

Display:
- Document title + sender org
- Due date + “expires on”
- Signer name (masked if privacy policy requires)
- CTA: “Review document”

Microcopy:
- “This link is secure and expires automatically.”
- “Do not share this link. It is intended for you.”

Error states:
- Link expired → “This request has expired. Ask the sender to resend.”
- Request revoked → “This request was revoked by the sender.”
- Wrong email mismatch (if email-bound links) → “This signing link is not for this email.”

### Stepper: Review → Method → Verify → Signed

#### Review

- Read-only PDF viewer
- “Jump to signature fields”
- “I have reviewed the document” checkbox (policy-controlled)

#### Method selection

Show only allowed methods:
- Aadhaar eSign (Legal)
- DSC (Legal)
- OTP Verified (Internal/Workflow)

**Method descriptions (paste-ready, legally safe)**

Aadhaar eSign:
- “Aadhaar eSign uses licensed eSign services. For privacy, only the document fingerprint (hash) is submitted for signing.” citeturn1search6  

OTP Verified:
- “OTP Verified captures signer intent and creates an audit record. For legal-grade electronic signatures, use Aadhaar eSign or DSC.” citeturn0search1turn0search5  

DSC:
- “DSC signing uses your Digital Signature Certificate. You may need your signing token or signing application.”

Fallback behavior:
- If Aadhaar eSign provider down: show fallback: “Try OTP Verified (if allowed) or come back later.”
- If DSC not detected: offer “Upload signed PDF” fallback (Phase‑1A recommended).

#### Verify

OTP UX rules:
- 6-digit code input with paste support
- TTL shown: “Code expires in 10 minutes”
- Attempt limit + cooldown

OWASP MFA guidance supports secure MFA implementation; follow its rate limiting and secure handling posture. citeturn2search3  

#### Signed confirmation

Show:
- “Signed successfully”
- Timestamp (IST)
- “Verification code is ready” (if last signer)
- Buttons: “Download signed PDF” (policy based), “Copy verification link”, “Done”

---

## Signing methods, legal copy, and method availability rules

### Method availability decision tree (Phase‑1)

- **Document category = Legal / Board / Vendor contract**
  - Allowed: Aadhaar eSign, DSC
  - OTP Verified: disabled by default (admin can override for internal-only docs)
- **Document category = HR / Internal policy**
  - Allowed: OTP Verified, Aadhaar eSign optional
- **Document category = Finance operational**
  - Allowed: OTP Verified for approvals; Aadhaar eSign/DSC for external binding docs if required.

### Safe UI copy library (paste-ready)

Use these short phrases in tooltips, method cards, and policy screens:

**IT Act phrasing (safe)**
- “Electronic signatures have legal recognition when applied as prescribed under applicable law.” citeturn0search1turn0search5  
- “This platform provides audit evidence of signing actions. Consult your counsel for legal applicability to your use case.”

**Evidence Act phrasing (safe)**
- “Evidence exports include timestamps, hashes, and event logs to support audit and dispute resolution.” citeturn0search6turn0search7  

**CCA eSign phrasing (safe)**
- “Aadhaar eSign is delivered via licensed eSign services and signs the document fingerprint (hash) to protect privacy.” citeturn1search6turn1search2  

### Canonical hash requirement (SHA‑256)

- Use SHA‑256 as the canonical fingerprint algorithm; it’s standardized in NIST FIPS 180‑4. citeturn4search0  
- Hash the **exact bytes** of the final “signing snapshot PDF” stored in object storage.
- Store:
  - full SHA‑256 (64 hex chars)
  - display fingerprint: first 12 + last 12 chars for UI

---

## Data model, APIs, webhooks, telemetry, and monitoring

### Mermaid ERD (developer alignment)

```mermaid
erDiagram
  TENANT ||--o{ USER_MEMBERSHIP : has
  USER ||--o{ USER_MEMBERSHIP : joins
  TENANT ||--o{ DOCUMENT : owns
  DOCUMENT ||--o{ DOC_VERSION : versions
  DOC_VERSION ||--o{ SIGNING_REQUEST : signs
  SIGNING_REQUEST ||--o{ SIGNER : includes
  SIGNER ||--o{ SIGNATURE_RECORD : produces
  SIGNATURE_RECORD ||--o{ SIGN_EVIDENCE : stores
  SIGNING_REQUEST ||--o{ SIGN_EVENT : logs
  SIGNING_REQUEST ||--|| UVC_CODE : generates
  UVC_CODE ||--o{ VERIFY_ATTEMPT : logs
  TENANT ||--o{ POLICY : configures

  TENANT {
    uuid tenant_id PK
    string name
    string plan
    datetime created_at
  }
  USER {
    uuid user_id PK
    string email
    string name
    bool mfa_enabled
    datetime created_at
  }
  DOCUMENT {
    uuid doc_id PK
    uuid tenant_id FK
    string title
    string category
    datetime updated_at
  }
  DOC_VERSION {
    uuid version_id PK
    uuid doc_id FK
    string status
    string pdf_object_key
    string sha256
    datetime issued_at
  }
  SIGNING_REQUEST {
    uuid request_id PK
    uuid version_id FK
    uuid tenant_id FK
    string status
    datetime expires_at
    datetime created_at
  }
  SIGNER {
    uuid signer_id PK
    uuid request_id FK
    string name
    string email
    string phone_masked
    string role  // signer/approver/cc
    string method_allowed
    string status
  }
  SIGNATURE_RECORD {
    uuid signature_id PK
    uuid signer_id FK
    uuid request_id FK
    string method_used
    datetime signed_at
    string signature_hash
  }
  SIGN_EVIDENCE {
    uuid evidence_id PK
    uuid signature_id FK
    string cert_chain_ref
    string ocsp_ref
    string crl_ref
    string tsa_ref
  }
  SIGN_EVENT {
    uuid event_id PK
    uuid request_id FK
    string type
    datetime at
    string ip_masked
    string user_agent
  }
  UVC_CODE {
    string uvc PK
    uuid request_id FK
    string status
    datetime expires_at
  }
  VERIFY_ATTEMPT {
    uuid attempt_id PK
    string uvc FK
    string result
    datetime at
    string ip_masked
  }
  POLICY {
    uuid policy_id PK
    uuid tenant_id FK
    string doc_category
    bool allow_otp
    bool allow_esign
    bool allow_dsc
    int link_expiry_days
  }
```

### API endpoints (minimal Phase‑1)

Issuer/admin:
- `POST /v1/signing/requests` create request
- `GET /v1/signing/requests` list/filter
- `GET /v1/signing/requests/{id}` detail
- `POST /v1/signing/requests/{id}/remind`
- `POST /v1/signing/requests/{id}/extend`
- `POST /v1/signing/requests/{id}/revoke`

Signer:
- `GET /v1/signing/public/{token}` landing + metadata (masked)
- `POST /v1/signing/public/{token}/method`
- `POST /v1/signing/public/{token}/otp/send`
- `POST /v1/signing/public/{token}/otp/verify`
- `POST /v1/signing/public/{token}/complete`

SignIDed:
- `GET /v1/verify/uvc/{uvc}`
- `POST /v1/verify/upload` (PDF upload → hash compare)

### Webhook events (Phase‑1 required)

- `document.created`
- `document.issued`
- `signing.requested`
- `signing.viewed`
- `signing.completed`
- `signing.expired`
- `signature.revoked`
- `verification.checked`

Payload guidelines:
- include `tenant_id`, `request_id`, `doc_id`, `version_id`, `status`, `timestamp`
- never include OTP values or sensitive signer PII
- include `uvc` only if policy allows

### Telemetry and KPIs

Product KPIs:
- Time-to-first-signing-request
- Signing completion rate (viewed → completed)
- Median and p95 completion time
- Expired rate
- Revoked rate
- Verification checks per signed doc
- Secure preview approval rate (Phase‑1B if enabled)

SRE metrics (alerts):
- OTP delivery failure rate spikes
- eSign provider callback failure rate
- Verify endpoint p95 latency
- Upload verification CPU/memory spikes (OWASP API4 highlights resource consumption risks) citeturn3search2  
- Unusual verification attempts per IP (possible brute force)

---

## Evidence pack, security/privacy controls, admin policies, and SEO

### Evidence / Proof Pack specification (Proof Pack v1)

**Purpose**: dispute‑ready export that a compliance team can hand to internal audit or a lawyer.

**Artifacts**
- Signed PDF (final)
- Evidence report PDF (1–2 pages)
- Optional JSON evidence bundle (for API buyers)

**Evidence report PDF layout**
- Header: Issuer organization + doc title + docId + versionId
- Section: Document fingerprint
  - SHA‑256 full (copyable), and a short display fingerprint
- Section: Signing summary
  - requestId, status, createdAt, completedAt, expiry
- Section: Signers table
  - signer role, method used, signedAt (IST + UTC), status
- Section: Integrity statement (safe wording)
  - “The document fingerprint shown above matches the stored signed snapshot.” (No “secure signature” presumptions)
- Section: Event timeline (audit log subset)
  - created, sent, viewed, otp verified, signed, revoked, downloaded
- Footer: support reference ID + generation timestamp

**Retention**
- Minimum 180 days logs retention aligned to CERT‑In operational expectations; keep configurable extension for enterprise. citeturn1search0  
- Signed PDFs retention: policy-based (e.g., 1 year default; enterprise configurable).

### Security and privacy controls (Phase‑1)

Transport and storage:
- TLS for all endpoints; OWASP authentication guidance recommends transport protection for login and subsequent pages. citeturn4search3  
- Encryption at rest for DB/object storage; manage keys in KMS.
- Never store OTP values; store only send/verify events. citeturn2search3  

Abuse controls:
- Rate limits on:
  - OTP send
  - OTP verify
  - UVC verify attempts
  - PDF upload verify (file size cap + early rejection)
OWASP API4 warns about unrestricted resource consumption; apply caps and throttling. citeturn3search2  

DPDP alignment (Phase‑1 “ready” posture):
- Notice: explain purpose for collecting signer contact details.
- Consent capture + timestamps.
- Deletion/retention controls.
- Breach response process (operational runbook). citeturn1search1  

CERT‑In readiness:
- Incident response playbook with 6-hour reporting readiness.
- Log retention (180 days) + time synchronization controls. citeturn1search0  

### Operational runbooks (minimum)

**Incident runbook**
- Severity levels (SEV1–SEV3)
- SEV1 triggers: signing outage, verification outage, evidence corruption, data exposure
- Steps:
  - isolate, stop the bleeding
  - preserve logs
  - notify internal PoC
  - customer communications template
  - CERT‑In notification readiness per directions citeturn1search0  

**Revocation runbook**
- Who can revoke: owner/admin only
- Required: reason code, effective time
- Outcome: request status becomes “Revoked”; SignIDed validate returns status “Revoked”
- Generate new request if needed

**Dispute runbook**
- Customer submits dispute with requestId/uvc
- Support generates Proof Pack
- Validate hash match and event timeline
- If mismatch → escalate to security incident

### Admin signing settings and policies (Figma-ready fields)

Policy page: “Signing & Security”

Controls:
- Default signing link expiry (days)
- Reminder schedule defaults
- Allowed methods by doc category:
  - Allow OTP verified (toggle)
  - Allow Aadhaar eSign (toggle)
  - Allow DSC (toggle)
- Require “I reviewed” checkbox before signing (toggle)
- Disable downloads for partially signed docs (toggle)
- Evidence pack auto-attach (toggle)
- Rate limits:
  - OTP sends per hour
  - Verify attempts per hour per IP
  - File upload max size
- Retention:
  - Audit logs retention (min 180 days)
  - Signed PDFs retention

### SignIDed SEO and indexing rules

- `/verify` landing page: indexable, contains “how it works” and FAQ.
- Result pages: apply `noindex` to prevent indexing of per-document verification results; Google documents how noindex blocks indexing. citeturn3search0  
- Structured data:
  - Only mark up visible content; Google structured data policies explicitly warn against markup for hidden content. citeturn3search1  
- Do not include UVC or PII in URLs; keep results behind POST/opaque IDs.

---

## Acceptance criteria, QA checklist, estimates, pricing lines, and build plan

### Acceptance criteria highlights (per epic)

**Signing request creation**
- Can create request from issued doc version
- Signers must each have a signature field
- Expiry/reminders applied
- List updates show correct statuses

**Signer flow**
- Link landing shows correct doc and signer context
- Method selection respects policy
- OTP TTL/attempt limits enforced
- Signed state generates evidence and updates issuer in near real-time

**SignIDed verify**
- UVC verify returns correct status and fingerprint
- Upload verify rejects non-PDF and too-large files
- Result pages noindex
- Rate limit triggers appropriate error UI

**Evidence pack**
- Hash matches stored signed PDF
- Timeline matches stored events
- Export is reproducible and includes reference IDs
- Access controlled by RBAC

### QA checklist (condensed but exhaustive)

Functional:
- Status transitions: Awaiting → In progress → Completed; Expired/Revoked branches
- Reminders and expiry edge cases
- Signer replacement behavior
- Resend throttles
- Verification: not found vs revoked vs expired vs valid

Security:
- OTP not logged
- Rate limiting works
- Links are time bound and revocable
- PII masked in public verify
- Signed PDF snapshot immutability

Accessibility:
- Keyboard navigation
- Focus trapping in modals
- Contrast compliance citeturn3search3  
- Screen reader labels and error announcements

SEO:
- `/verify` indexable
- Results noindex validated via meta or header citeturn3search0  
- Structured data only on visible FAQ content citeturn3search1  

### Implementation estimates (person‑weeks, 5-person team)

| Epic | Estimate (PW) | Notes |
|---|---:|---|
| Signing requests (list, filters, create wizard) | 10–14 | Core admin UX + service APIs |
| Signer link flow (review/method/verify/signed) | 10–16 | External flow + OTP + PDF viewer |
| Evidence pack v1 (PDF + audit timeline) | 6–10 | PDF generation + export UI |
| SignIDed verify (UVC + upload + SEO posture) | 8–12 | Includes rate limits + noindex |
| Policies (admin settings) | 4–6 | UI + policy enforcement |
| Logging/telemetry/alerts | 6–10 | SLOs + dashboards + alert rules |
| Security baseline (KMS, encryption at rest, abuse controls) | 6–12 | Depends on existing infra maturity |

### Sample pricing / credit lines (for product pages)

Keep it simple and forecastable:

- “Includes **X signing requests/month** and **Y verification checks/month**.”
- “Additional signing requests: ₹__ per request.”
- “Aadhaar eSign transactions billed at cost + service fee (varies by provider).”
- “Verification reports: ₹__ per report download.”
- “OTP Verified signing uses credits based on delivery channel (email/SMS).”

Use envelope-style language if helpful for buyer familiarity; DocuSign defines an envelope as a container used to send documents for signature. citeturn4search1turn4search5  

### Developer notes: PAdES/LTV readiness and OCSP/CRL storage

- Store signature evidence components separately:
  - certificate chain
  - OCSP responses (RFC 6960) citeturn2search1  
  - CRLs (RFC 5280) citeturn2search2  
  - TSA timestamps (if used)
- ETSI PAdES baseline signatures document outlines building blocks and supports approaches that incorporate signed/unsigned attributes; design your evidence store so you can later embed validation data for long-term validation. citeturn1search3  
- PDF 2.0 / ISO 32000‑2 is the modern PDF standard baseline; your pipeline should avoid unnecessary rewriting of signed PDFs after signature completion. citeturn2search0turn2search4  

### Figma handoff guidance (so engineering can ship accurately)

Organize Figma as a single source of truth:
- Components for status chips, steppers, OTP input, evidence tables, tables/filters
- Tokenized typography and colors
- “Ready for dev” pages
- Use Dev Mode handoff best practices (Figma’s own guide). citeturn4search2  

### 12-week build plan (Mermaid)

```mermaid
gantt
  title Aiyug Signing + SignIDed (12-week plan)
  dateFormat  YYYY-MM-DD
  section Foundations
  RBAC hooks + audit event schema           :a1, 2026-03-03, 10d
  Hashing + signed snapshot storage         :a2, 2026-03-05, 10d
  section Signing Admin
  Requests list + filters                   :b1, 2026-03-10, 14d
  Create request wizard (5 steps)           :b2, 2026-03-14, 21d
  Request detail (tabs + actions)           :b3, 2026-03-21, 21d
  section Signer UX
  Public link landing + review + stepper    :c1, 2026-03-18, 21d
  OTP send/verify + throttles               :c2, 2026-03-20, 14d
  Signed confirmation + evidence hooks      :c3, 2026-04-01, 14d
  section Evidence + SignIDed
  Proof Pack PDF v1                         :d1, 2026-04-05, 14d
  SignIDed verify (UVC + upload + noindex)  :d2, 2026-04-07, 21d
  section Hardening
  Rate limits + monitoring + alerts         :e1, 2026-04-20, 14d
  QA + security review + launch checklist   :e2, 2026-04-28, 14d
```

---

### Final note on “legally aligned phrasing”

Your UI should emphasize:
- “Aadhaar eSign via licensed eSign services; only fingerprint (hash) is submitted for privacy.” citeturn1search6  
- “Electronic signatures have legal recognition when applied as prescribed; we provide audit evidence exports.” citeturn0search1turn0search5turn0search6  
- Avoid claiming “secure electronic signature presumption” unless you meet statutory secure criteria; Evidence Act §85B is specific about presumptions. citeturn0search7  

