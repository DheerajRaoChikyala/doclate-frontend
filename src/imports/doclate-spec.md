# Aiyug Workspace Doclate Specification

## Executive summary

Doclate is Aiyug Workspace’s **document system of record**: templates → drafting → approvals → issuing → export, producing an **immutable issued snapshot** that can be routed to **Signing** and made publicly verifiable via **SignIDed**.  
This spec is **developer-ready + Figma-ready**: granular flows, UI states, microcopy, error handling, RBAC, data model, APIs/webhooks, and operational/security requirements aligned to Indian legal and regulatory expectations.  
Legal alignment prioritizes India’s **IT Act (electronic records/signatures, retention)**, **Evidence Act (electronic record admissibility + “secure” presumptions)**, **DPDP privacy law**, and **CERT-In Directions**, plus standards for PDF and signatures (PDF 2.0 and ETSI PAdES). citeturn7search0turn0search5turn3search0turn2search7turn0search3turn1search0turn1search1

## Scope and principles

### Phase focus and non-goals

This spec covers **Doclate only** (document workspace + editor + issuance + versioning + export + template governance) and formally defines how Doclate outputs connect to **Signing** and **SignIDed** (without re-specifying Signing screens). The following are **non-goals for the first 12-week build** (mark as “Later” in Figma and UI if needed): full real-time multi-cursor collaboration with CRDT/OT, deep bidirectional sync with accounting ERPs, and full PAdES-LTV embedding inside the PDF at issuance.

### Legal and compliance posture Doclate must support

Doclate’s key legal constraint is: once a record is “issued” (and especially once signed), it must remain **accessible, accurate, and retained in the original format or an accurately representable format**, with supporting metadata to identify origin, destination, date, and time—consistent with IT Act provisions on electronic record retention. citeturn4search0turn7search0

Doclate must also avoid overclaiming “secure electronic record” or “secure electronic signature” presumptions. Evidence Act Section 85B creates presumptions only for “secure” electronic records/signatures under the law’s definitions; your UI should not imply those presumptions automatically. citeturn3search0turn0search5

### Core product principles for Doclate

Doclate should be described and built as:
- Templates-first and data-structured: “Blueprint” defines layout/sections; “Smart fields” supply structured data.
- Immutable issuance: “Issue” produces a **signed-snapshot-ready PDF** with a canonical hash (SHA‑256) and audit trail.
- Auditability by default: actions become immutable events (create, edit, approve, issue, export) retained per policy.
- Safe AI: AI writes drafts and suggestions; it never silently alters or issues compliance documents without explicit user approval.

## Flows and screens for Figma and engineering

This section is written so you can paste each screen’s content into Figma as “Requirements” and hand to engineering.

### Global UI and accessibility requirements

All Doclate screens must comply with: keyboard navigation, visible focus states, error messages bound to inputs (aria-describedby), and color contrast that meets WCAG 2.2 contrast minimum thresholds (≥4.5:1 for normal text). citeturn0search3turn2search7turn3search0turn4search1turn4search2turn4search3turn4search1turn4search2turn4search3turn4search1turn4search2turn4search3turn3search3turn3search2turn0search5turn3search0turn2search0turn2search1turn2search2turn1search0turn1search1turn1search2turn4search1turn0search3turn4search3turn0search2turn1search5turn1search0turn1search3turn3search2turn3search3turn0search5turn3search0turn4search0turn1search2

### Flow from signup/login to Doclate

Doclate relies on identity and audit trails; minimum auth flows must capture event data without collecting excess personal data (DPDP principle: purpose limitation and safeguards). citeturn0search2turn2search7

#### Screen: Signup

**Purpose:** create an authenticated user identity and enable initial workspace creation or join.

**UI requirements**
- Inputs: Work email (required), Password (required), “Continue with Google” (optional)
- Checkbox: “I agree to Terms and acknowledge Privacy Policy” (required)
- Inline privacy microcopy: “We use your contact details for account security and document workflow notifications.”

**States**
- Loading: disable CTA, show “Creating your account…”
- Error: “This email already exists. Log in instead.”
- Error: “Password must be at least X characters.”

**Telemetry**
- `auth.signup_started`, `auth.signup_completed`, `auth.signup_failed`

#### Screen: Login

**Purpose:** access workspace; supports password and OTP login.

**OTP constraints**: TTL <= 10 minutes, resend invalidates previous OTP, attempt limits, never store OTP value. citeturn0search3turn4search2

**States**
- OTP send success: “Code sent. Expires in 10 minutes.”
- OTP failure: “Incorrect code. Try again. (Attempts remaining: N)”
- Rate limit: “Too many attempts. Try again in X minutes.”

#### Screen: Profile + “Company Identity” setup (required before issuing)

**Purpose:** ensure Issuer identity is available for templates and audit evidence.

**Fields**
- Profile: name, role/designation, verified email, verified phone (optional unless OTP signing uses it)
- Company identity: Organization legal name, address, GSTIN (if relevant), CIN (if relevant), timezone (IST default)

**Microcopy**
- “Company details may appear on document headers and audit packs.”
- “GSTIN and invoice series controls are required for GST invoices.” citeturn2search0turn2search4

### Dashboard entry points to Doclate

Doclate must be accessible from:
- Left navigation: “Doclate”
- Dashboard quick action: “New document / From template”
- Widget: “Recent documents”

### Doclate navigation structure

In your left nav: “Doclate” opens a Doclate home with tabs:

- Files
- Templates
- Drafts
- In review
- Issued
- Signed (from Signing module, read-only view)
- Exports (optional: can live inside each doc)

### Screen: Files

**Purpose:** operational list managing the lifecycle: draft → review → issued → signed.

**UI elements**
- Search: title, docId, client name, reference number, invoice number
- Filters: category, status, assigned reviewer, date range, project
- Columns:
  - Document title + docId
  - Category
  - Status
  - Version
  - Updated
  - Owner
  - Actions (Open, Duplicate, Export, Send to review, Issue, Send to signing)
- Summary tiles (optional): Draft, In review, Issued, Signed, Expired/Archived

**States**
- Empty: “No documents yet. Create from a template to start.”
- Loading: skeleton table
- Error: “Couldn’t load files. Retry.” + incident ID

**Key actions**
- “Create from template”
- “Form fill” (for structured templates)
- “Import DOCX”
- “Import PDF”

### Screen: Template Library

**Purpose:** discover templates, see trust metadata, start creation flows.

**UI requirements**
- Category filters: Finance (GST), HR, Legal, Secretarial, Compliance
- Search with synonyms (Invoice ↔ Tax Invoice, Board Resolution ↔ BR)
- Template cards show:
  - Template name
  - Category
  - Estimated fill time (e.g., “~3 min”)
  - Required fields count
  - “Trust badges” (see below)
  - Version (e.g., v3, updated date)
  - CTA: “Use template” and/or “Fill form”

**Trust badge guidance**
- “GST-ready (Rule 46 fields)” only if the template captures required Rule 46 particulars and validations. citeturn2search0turn2search4
- “Secretarial Standards SS‑1/SS‑2 aligned” only if structure matches ICSI revised standards and effective dates. citeturn2search1turn2search5
- “SEBI LODR support” only for disclosure formats and checklists; avoid “LODR compliant” language. SEBI publishes the LODR regulations and amendments. citeturn2search2

**States**
- Empty search result: “No templates found. Try a different keyword.”
- Permission state: “You don’t have access to edit templates. Ask an admin.”

### Flow: Create document from template and form-fill

Doclate must offer two creation modes per template:
- “Editor mode” (open in editor directly)
- “Form-fill mode” (guided capture → preview → issue/publish)

#### Screen: Form-fill wizard

**Purpose:** generate a correct doc without requiring users to understand layout/editing.

**Wizard structure**
- Stepper across top: e.g., Header → Party details → Line items → Totals → Bank → Review/Preview (template-defined)
- Each step has:
  - Required fields with inline validation
  - Save progress indicator (“12/17 fields completed”)
  - “Auto-fill from company profile” CTA (if available)
  - If integrations exist: “Auto-fill party from contacts” (Phase‑1B+)

**Critical GST invoice requirements**
For invoice templates carrying “GST-ready” badge, enforce Rule 46 fields as required or policy-based “blocker errors,” including supplier name/address/GSTIN, serial number, date, recipient details, HSN/SAC, tax rates, tax amounts, place of supply, reverse charge indicator, and signature/digital signature field. citeturn2search0turn2search4

**States**
- Validation error state: highlight missing/invalid fields; show summary panel “Fix 3 errors to continue.”
- Save state: “Saved” timestamp
- Offline state (optional): “Connection lost. Changes saved locally; syncing…”

#### Screen: Preview

**Purpose:** final check before issuing; highlight unresolved validation issues.

**UI requirements**
- Rendered document preview
- “Missing fields (N)” pill; clicking jumps to those fields
- “Edit section” action
- CTA: “Issue document” (or “Publish” depending naming—see naming guidance below)
- Secondary: “Open in editor” (optional)

**Microcopy**
- “Issuing locks this version for signing and verification.”
- “Draft exports can be watermarked to prevent misuse.”

### Editor (Doclate core UX)

Doclate editor must support:
- Blocks
- Blueprint vs Smart fields
- Tables engine (Phase‑1B/C depending on complexity)
- AI assistance (safe)
- Autosave and versioning
- Locking and collaborative semantics (Phase‑1 minimal: “presence + section locks”)

#### Editor layout

**Left rail:**
- Pages/thumbnails
- Blueprint (structure tree)
- Smart fields (data map)
- Comments

**Center:**
- Canvas (paginated)
- Block insertion “/” menu or + “Insert”
- Selection semantics

**Right panel:**
- Block properties
- Smart field binding
- Table properties
- AI assist panel
- Validation panel (errors/warnings)

#### Blueprint vs Smart fields: required microcopy

To prevent confusion, include one-line descriptions in UI:

- Blueprint: “Document structure and reusable sections.”
- Smart fields: “Data fields that auto-fill and keep documents consistent.”

#### Blocks specification (Phase‑1A required)

Blocks:
- Heading (H1/H2/H3)
- Paragraph
- Bulleted list / numbered list
- Divider
- Callout/note
- Table (Phase‑1A minimal: static rows; Phase‑1C: computed columns)
- Signature placeholder block (display only, for signing placement)
- Date field (smart)
- Reference number field (smart)
- Address block (smart)
- Company header block (smart: name, GSTIN, CIN)

**Acceptance criteria**
- Block insertion works via toolbar and keyboard
- Copy/paste preserves block semantics
- Export uses the on-canvas layout

#### Smart fields system (Phase‑1A required; expanded Phase‑1B/C)

**Field types**
- Text, number, date, dropdown, currency, GSTIN, CIN, PAN, email, phone
- Table cell bindings (Phase‑1C)

**Field sources**
- Company profile (issuer)
- Project/client record (optional)
- Manual input
- Integration sources (later)

**Validation rules**
- Field-level: required, format checks (GSTIN length/pattern; date not in future, etc.)
- Cross-field:
  - For GST invoices: place-of-supply logic and reverse charge indicator presence when applicable.
  - Invoice serial uniqueness per financial year consistent with Rule 46 bill series concept. citeturn2search0turn2search4

#### Autosave, locking, and collaboration (Phase‑1 realistic)

**Autosave policy**
- Save every 3–5 seconds after user stops typing, plus manual Save button.
- Visible “Saved at 12:31 PM” indicator.

**Locking approach**
- Phase‑1A: optimistic concurrency with “last write wins” plus block-level conflict detection:
  - If a conflict occurs: show “This section was updated by <User>. Review changes and choose what to keep.”
- Phase‑1B: soft locks per section:
  - “<User> is editing Company Header” (read-only until released)

**Collaborative cursors**
- Phase‑1: presence dots + “Active editors” list; full cursor streaming is optional.

#### AI assist (safe-by-design)

**Allowed actions**
- Draft text suggestions
- Rewrite selected paragraph
- Summarize content
- Suggest clause options (for legal templates) as “inserted suggestions,” not auto-replacements

**Disallowed actions**
- Auto-issuing documents
- Auto-changing numeric totals without explicit confirmation
- Auto-removing mandatory fields for GST invoice templates

**Microcopy**
- “AI suggestions are drafts. Review before issuing.”

### Publish/Issue (Doclate issuance)

Doclate must define a clear “finalization” step. Naming should be consistent with your “spine”:

- Draft (editable)
- In review (editable with comments; approval states)
- Issued (immutable snapshot; signing ready)

**Why issuance matters legally**
IT Act’s retention principles emphasize accessibility and accurate retention of records in original/accurate format and metadata for identification; issuance defines the record snapshot to retain. citeturn4search0turn7search0

#### Screen: Issue modal

**Inputs**
- Title / doc name (default from template)
- Document number (invoice number / reference number)
- Category
- Project (optional)
- Issue note (optional)

**Validation**
- If GST invoice: require invoice number + date + GSTIN + required particulars.
- If SS‑1/SS‑2 template: require meeting date, attendees, resolution IDs (template-defined).

**Microcopy**
- “Issuing locks this version. If you need changes later, create a new version.”

**States**
- Warning: “3 fields are missing. Issue anyway?” (policy-controlled)
- Error: “Cannot issue due to missing mandatory fields.”

### Document detail page (single source of truth)

Tabs:
- Overview
- Versions
- Approvals
- Exports
- Links (Signing & SignIDed)
- Audit log

#### Overview tab

Show:
- Current status + version
- Issuer metadata (who issued, when)
- Hash fingerprint (SHA‑256 display) and copy button
- Linked project/tasks

#### Versions tab

Versioning policy:
- Draft changes do not create new version unless user explicitly “Create version”
- Issuing always creates a locked version record
- New version from issued doc = clone to draft, increment vN

**States**
- “Compare versions” (Phase‑1B optional)
- “Restore version” (admin-only)

#### Exports tab

Export types:
- PDF (default)
- DOCX (optional)
- JSON evidence (optional for API buyers)

Controls:
- Watermark draft exports (default on)
- “Include audit trail page” (policy-controlled)

**Error states**
- Export failed: “We couldn’t generate an export. Retry.” + incident ID
- Rate limit error (if abused): “Too many exports. Try again later.” (protect cost; OWASP API4 warns about resource consumption). citeturn4search3

#### Links tab (Signing & SignIDed connection)

Show:
- Signing status (not sent / awaiting / partial / completed)
- “Send for signing” CTA (deep link into Signing create request)
- If signed: show UVC + QR + “Verify on SignIDed” link (read-only)
- If SignIDed enabled at issuance: show “Verification enabled” toggle (admin policy-controlled)

SignIDed public verify SEO posture should remain independent (handled on SignIDed side), but Doclate must generate stable verification links.

## Governance, RBAC, and template trust metadata

### Project vs workspace roles (Doclate artifacts)

Doclate artifacts belong to a Tenant/Workspace, and optionally link to a Project for grouping. Access should be computed as:

- Workspace role grants baseline access:
  - Owner/Admin: all docs/templates
  - Editor: docs they create + docs in projects they belong to
  - Viewer: read-only for allowed docs
  - Guest: project-scoped read-only (no export by default)
- Project membership can restrict or expand access for docs tied to a project.

### Doclate permissions matrix (minimum)

| Action | Owner | Admin | Editor | Viewer | Guest |
|---|---:|---:|---:|---:|---:|
| Create doc from template | ✅ | ✅ | ✅ | ❌ | ❌ |
| Edit draft | ✅ | ✅ | ✅ (own / project) | ❌ | ❌ |
| Send to review / request approval | ✅ | ✅ | ✅ | ❌ | ❌ |
| Approve | ✅ | ✅ | ✅ (if assigned) | ❌ | ❌ |
| Issue | ✅ | ✅ | ✅ (own / policy) | ❌ | ❌ |
| Export PDF | ✅ | ✅ | ✅ | ✅ (if policy) | ❌ (default) |
| Create template | ✅ | ✅ | ✅ (if enabled) | ❌ | ❌ |
| Approve template | ✅ | ✅ | ❌ | ❌ | ❌ |
| Send to Signing | ✅ | ✅ | ✅ | ❌ | ❌ |

### Template governance (Phase‑1A/1B)

**Template entities**
- Template
- Template version
- Template approval record
- Template pack

**Template lifecycle**
- Draft → In review → Approved → Published
- Only approved templates show “trust badges”

**Template packs**
- “GST Pack”
- “HR Pack”
- “Secretarial Standards Pack”
- “SEBI LODR Pack” (later)

**Trust badge rules**
- GST-ready: Rule 46 fields and validations exist. citeturn2search0turn2search4  
- SS‑1/SS‑2 aligned: based on ICSI revised standards effective 1 April 2024. citeturn2search1turn2search5  
- SEBI LODR: “supports disclosure formats aligned to LODR” (avoid “certified”). LODR published/updated by SEBI. citeturn2search2  

## Data model, APIs/webhooks, evidence formats, and hashing rules

### Canonicalization and hashing (SHA‑256)

Doclate must compute a canonical fingerprint for every Issued version:

1. Generate the Issued PDF snapshot as bytes.
2. Compute SHA‑256 over the exact bytes.
3. Store `sha256_full` (64 hex chars) and a display fingerprint.
4. Include the fingerprint in:
   - Document detail page
   - Export metadata (audit pack)
   - Signing request input (Signing signs the snapshot)
   - SignIDed verification record

SHA‑256 is standardized by NIST FIPS 180‑4 (Secure Hash Standard). citeturn1search2

### PDF generation rules (Phase‑1 notes)

- Use consistent PDF generator settings to reduce incidental diffs between exports.
- Embed fonts required for accurate rendering.
- Avoid re-writing signed PDFs; issuance snapshot should remain stable.

PDF 2.0 is standardized as ISO 32000‑2; PDF Association maintains resources and references for implementers. citeturn1search1turn1search5

### PAdES/LTV readiness and OCSP/CRL strategy

Doclate itself does not sign; Signing does. But Doclate must remain compatible with PAdES signatures and long-term validation approach:

- ETSI EN 319 142‑1 profiles PAdES baseline signatures; design your issuance snapshot pipeline so it won’t invalidate future PAdES signatures (no post-sign modifications). citeturn1search0
- Evidence storage should be built so Signing can later store OCSP responses and CRLs for LTV readiness:
  - OCSP is standardized in RFC 6960. citeturn1search3
  - X.509 certificate/CRL profile is described in RFC 5280. citeturn1search3turn1search3  

Practical Doclate requirement: store pointers in Doclate’s doc record to signing evidence bundles (so a doc can show “signed with evidence pack v2,” etc.).

### Mermaid ERD (Doclate-centric)

```mermaid
erDiagram
  TENANT ||--o{ USER_MEMBERSHIP : has
  USER ||--o{ USER_MEMBERSHIP : joins

  TENANT ||--o{ PROJECT : owns
  TENANT ||--o{ TEMPLATE : owns
  TEMPLATE ||--o{ TEMPLATE_VERSION : versions
  TEMPLATE_VERSION ||--o{ TEMPLATE_APPROVAL : approvals
  TENANT ||--o{ DOCUMENT : owns
  DOCUMENT ||--o{ DOC_VERSION : versions
  DOC_VERSION ||--o{ DOC_APPROVAL : approvals
  DOC_VERSION ||--o{ DOC_EXPORT : exports
  DOC_VERSION ||--o{ DOC_AUDIT_EVENT : logs
  PROJECT ||--o{ DOCUMENT : organizes

  DOC_VERSION ||--o{ SIGNING_REQUEST_LINK : links

  TENANT {
    uuid tenant_id PK
    string name
    string plan
    datetime created_at
  }
  TEMPLATE {
    uuid template_id PK
    uuid tenant_id FK
    string name
    string category
    string pack
    datetime created_at
  }
  TEMPLATE_VERSION {
    uuid template_version_id PK
    uuid template_id FK
    int version_no
    string status  // draft, in_review, approved, published
    json blueprint_schema
    json smartfield_schema
    datetime updated_at
  }
  DOCUMENT {
    uuid doc_id PK
    uuid tenant_id FK
    uuid project_id FK
    uuid template_id FK
    string title
    string category
    string status // draft,in_review,issued,signed,archived
    datetime updated_at
  }
  DOC_VERSION {
    uuid version_id PK
    uuid doc_id FK
    int version_no
    string status  // draft,in_review,issued
    string pdf_object_key
    string sha256
    json smartfield_values
    datetime issued_at
  }
  DOC_EXPORT {
    uuid export_id PK
    uuid version_id FK
    string format // pdf,docx,json
    string object_key
    bool watermarked
    datetime created_at
  }
  DOC_AUDIT_EVENT {
    uuid event_id PK
    uuid version_id FK
    string type
    uuid actor_user_id
    datetime at
    string ip_masked
  }
```

### APIs and webhooks (Doclate)

**Core endpoints**
- `POST /v1/documents` (create from template, or blank)
- `GET /v1/documents` (list/filter)
- `GET /v1/documents/{docId}` (detail)
- `POST /v1/documents/{docId}/versions` (create new version)
- `POST /v1/documents/{docId}/issue` (issue/publish)
- `POST /v1/documents/{docId}/export` (pdf/docx/json)
- `POST /v1/templates` (create template)
- `POST /v1/templates/{templateId}/versions` (version)
- `POST /v1/templates/{templateId}/submit` (submit for approval)
- `POST /v1/templates/{templateId}/approve` (admin)

**Webhook events**
- `document.created`
- `document.saved`
- `document.submitted_for_review`
- `document.approved`
- `document.issued`
- `document.versioned`
- `document.exported`
- `template.created`
- `template.versioned`
- `template.approved`

Payload rules:
- Never include sensitive personal data; include IDs, timestamps, and policy-safe metadata.

### Evidence and audit pack for Doclate (aligned to Evidence Act concepts)

Doclate should offer an “Audit Pack” export for Issued docs. It is not itself a “65B certificate,” but it should include details commonly needed to support admissibility and dispute resolution (computer output details, timestamps, provenance). Evidence Act §65B focuses on admissibility of electronic record “computer output” under conditions; §85B covers presumptions only for “secure” records/signatures. citeturn0search5turn3search0

**Audit Pack v1 (PDF) fields**
- Document ID, version, status
- Issued at (IST + UTC)
- Issuer identity (workspace org)
- SHA‑256 fingerprint (full + display)
- Key events timeline (created, edited, reviewed, approved, issued, exported)
- Export details: format, timestamp, actor
- Reference ID for support

**Audit Pack v1 (JSON) fields**
- Same as PDF plus:
  - `smartfield_schema_version`
  - `smartfield_values` (policy-controlled; allow redaction)
  - `origin_destination_metadata` (for IT Act retention references)

Doclate retention notes should reflect IT Act retention principles: keep records accessible, retain in original or accurate format, preserve metadata for identification of origin/destination and time. citeturn4search0turn7search0

## Security, privacy, admin policies, telemetry, and operations

### Security and privacy controls Doclate must implement

**Transport & session security**
- TLS everywhere; secure cookies and session management best practices (OWASP Session Management guidance). citeturn4search2

**Encryption at rest and keys**
- Encrypt databases and object storage at rest using KMS-managed keys; enable key rotation (policy).
- Doclate should not manage signing private keys; legal-grade signing uses licensed eSign/DSC providers (Signing module), and CCA notes eSign signs the document hash for privacy and uses provider backend signing services. citeturn7search2turn7search0

**Abuse and cost controls**
- Rate limits and caps for heavy operations:
  - Import DOCX/PDF size cap
  - Export requests cap per user per minute
  - Template version publishes per hour
OWASP API4 highlights “unrestricted resource consumption” risks on endpoints that trigger compute/storage/paid integrations. citeturn4search3

**CERT‑In readiness**
- Log retention and incident processes must align with CERT‑In directions which specify cybersecurity practices and reporting expectations. citeturn0search3turn0search11

**DPDP alignment**
- Data minimization: collect only what’s needed for workflow (e.g., signer contact stored in Signing; Doclate stores content and business identity)
- Purpose-limited notices
- Retention and deletion controls
- Breach response readiness per DPDP obligations posture (rules may evolve, but Act is the baseline). citeturn0search2turn2search7

### Admin settings and policies (Doclate)

Admin panel: “Doclate Policies”

**Template governance**
- Require approval before publish (toggle)
- Template approval roles (Owner/Admin)
- Template pack enable/disable
- Trust badge enablement rules by pack

**Document lifecycle**
- Allowed categories and mandatory fields by category
- Required approvals before issuing (e.g., Legal docs require approval)
- Watermark draft exports (default on)
- Restrict export by role (Viewer export allowed? toggle)
- Allow external sharing links (toggle)
- Link expiry for share links (default 7 days)

**Signing configuration linkage**
- Allowed signing methods per category (OTP vs eSign vs DSC) is set here and enforced when “Send to Signing” is triggered (ties into Signing module). IT Act recognizes electronic signatures when applied per prescribed technique; CCA eSign is via licensed services. citeturn7search0turn7search2

### Operational runbooks

**Incident response**
- Index critical events: export failures, issuance failures, template compromise
- CERT‑In readiness: log preservation, internal PoC, 6-hour reporting workflow per directions. citeturn0search3turn0search11

**Data deletion runbook**
- DPDP requires deletion/retention behavior; implement deletion requests workflow:
  - user account deletion
  - workspace deletion (owner only)
  - document retention overrides (legal hold policy for enterprise)

**Template compromise runbook**
- If a template is found wrong (e.g., GST fields), admin must:
  - deprecate template version
  - publish corrected version
  - label impacted docs “Issued using template vX (deprecated)” and notify owners

### Telemetry and monitoring alerts

**Doclate KPIs**
- Time-to-first-issued-doc (activation)
- Issued docs per workspace per week
- % docs created from templates vs blank
- Issue success rate
- Export success rate
- Validation error rate (per template)
- Average time in review (approval bottleneck)
- “Template coverage” (unique templates used vs available)

**Operational alerts**
- Export p95 latency thresholds breached
- PDF generator errors spike
- Import failures spike
- Unusual export volume per user (possible abuse)
- Storage growth anomalies

## Acceptance criteria, QA checklist, estimates, pricing, Figma handoff, and build plan

### Acceptance criteria (high-value essentials)

**Templates and creation**
- Users can create document from template in <= 3 steps
- Form-fill enforces mandatory fields for GST-ready templates per Rule 46 when badge is shown citeturn2search0turn2search4
- Users can open a template in editor and see blueprint + smart fields clearly

**Editor and autosave**
- Autosave preserves user edits; conflicts produce user-visible resolution UI
- Required validations block Issue when configured; warnings shown otherwise

**Issue and hash**
- Issuing generates immutable doc version, stores SHA‑256 fingerprint per NIST hash standard citeturn1search2
- Issued version exports match the stored snapshot hash

**Exports**
- Watermark applies to drafts; issued exports contain no draft watermark
- Export logs appear in audit timeline

**Links to Signing**
- “Send to Signing” only allows Issued snapshot versions (default policy)
- Doc detail shows signing status and, if signed, shows UVC/verify link metadata

### QA checklist (Doclate)

Functional:
- Template filtering/search
- Form-fill: required fields, optional fields, section edits
- Editor: block insertion, smart field binding, validation messages
- Versioning: create new version, issue, protect issued version from edits
- Export: PDF/DOCX/JSON (if enabled), retry logic
- Permissions: role-based access, export restrictions, template approval restrictions

Security:
- S3/object storage access signing
- Links expire and are revocable
- Rate limits for export/import
- Sensitive data redaction in JSON audit pack (policy-controlled)

Accessibility:
- Keyboard navigation through editor toolbars where feasible
- Screen reader labels for validation errors
- Contrast passes WCAG contrast minimum citeturn0search3turn3search3

Legal/Compliance:
- Trust badges appear only when configured and validated
- No UI text claims “secure electronic signature presumption”; Evidence Act §85B warnings respected citeturn3search0turn0search5
- Retention policy supports IT Act retention principles citeturn4search0turn7search0

### Implementation estimates (person-weeks for a 5-person team)

| Epic | Person-weeks | Notes |
|---|---:|---|
| Files list + filters + doc detail skeleton | 6–9 | Includes RBAC gating |
| Template library + metadata + packs | 6–10 | Badge logic + governance minimal |
| Form-fill engine (template-driven) | 10–14 | Field schema, stepper, preview |
| Editor core (blocks + smart fields) | 14–20 | Includes autosave and validations |
| Issue pipeline + hashing + immutable snapshots | 6–10 | SHA-256 + storage + audit |
| Export pipeline (PDF/DOCX/JSON) | 8–12 | Rate-limits + retries |
| Audit pack v1 (PDF + JSON) | 6–10 | Evidence-friendly layout |
| Integrations hooks to Signing/SignIDed | 3–6 | Links, status display |
| Security baseline + monitoring/alerts | 8–14 | Rate limits + logging + dashboards |

### Pricing and credit model lines for product pages (Doclate)

Use simple, forecastable wording aligned to cost drivers:

- “Includes **X Issued Documents / month**.”
- “Additional issued documents: **₹__ per document**.”
- “Template Packs (GST / HR / Secretarial): **₹__ per pack per month** (includes updates).”
- “Audit Pack exports: included in Trust tier; additional exports billed as credits.”

Justification: issuance and exports are measurable cost/value units; templates packs map to maintenance and compliance update effort.

### Figma handoff checklist (usable today)

This follows Figma’s developer handoff best practices (file organization, early dev involvement, clear components/tokens). citeturn4search1

**Figma file structure**
- Pages:
  - Foundations (tokens, typography, colors)
  - Components (buttons, inputs, chips, tables, steppers, modals)
  - Doclate – Files
  - Doclate – Templates
  - Doclate – Form Fill
  - Doclate – Editor
  - Doclate – Issue & Versioning
  - Doclate – Exports & Audit Pack
- Each screen component has:
  - “States” frame (loading, empty, error, success)
  - Interaction notes (hover, focus, keyboard)
  - Copy decks (microcopy strings)

**Developer notes**
- Use consistent naming for components and variants
- Use tokens for spacing, type scale, status colors
- Mark “Ready for dev” frames and avoid mixing with exploratory frames

### 12-week build timeline (Doclate)

```mermaid
gantt
  title Doclate Phase-1 Build Plan (12 weeks)
  dateFormat  YYYY-MM-DD
  section Foundations
  RBAC + audit event framework                :a1, 2026-03-03, 10d
  Storage model + hashing utilities (SHA-256) :a2, 2026-03-05, 10d
  section Doclate Core
  Files list + doc detail skeleton            :b1, 2026-03-10, 14d
  Template library + packs + metadata         :b2, 2026-03-12, 18d
  Form-fill engine + preview                  :b3, 2026-03-18, 24d
  Editor v1 (blocks + smart fields + autosave):b4, 2026-03-24, 35d
  section Issuance + Exports
  Issue pipeline + immutable snapshots        :c1, 2026-04-10, 18d
  Export service (PDF/DOCX/JSON)              :c2, 2026-04-15, 24d
  Audit pack PDF/JSON v1                      :c3, 2026-04-25, 18d
  section Hardening
  Validation rules (GST/SS templates)         :d1, 2026-05-05, 14d
  Monitoring + rate limits + QA               :d2, 2026-05-10, 14d
```

### Final note: “linking to Signing/SignIDed” (required behavior)

Doclate must treat **Issued PDF versions** as the canonical source for signing and verification:

- “Send to Signing” always references `docVersionId` and `sha256`.
- After a Signing completion, Doclate document detail shows:
  - Signing status (Completed)
  - UVC/QR metadata
  - Verify link (SignIDed)
- Doclate must never alter the signed PDF; signatures are PAdES-compatible and future LTV enhancements depend on preserving signed bytes. citeturn1search0turn1search1