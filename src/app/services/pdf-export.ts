/**
 * pdf-export.ts — Client-side PDF export + SHA-256 fingerprinting.
 *
 * Phase 1: Uses window.print() with a print-specific CSS class applied to
 * the page container. No server round-trip needed.
 *
 * Phase 2 (upgrade path): Replace generatePDF() body with html2canvas + jsPDF:
 *   import html2canvas from "html2canvas";
 *   import jsPDF from "jspdf";
 *   const canvas = await html2canvas(element, { scale: 2, useCORS: true });
 *   const pdf = new jsPDF({ unit: "px", format: [canvas.width, canvas.height] });
 *   pdf.addImage(canvas.toDataURL("image/png"), "PNG", 0, 0, canvas.width, canvas.height);
 *   return new Uint8Array(pdf.output("arraybuffer"));
 *
 * SHA-256 fingerprint uses the Web Crypto API — no external dependency.
 */

// ─────────────────────────────────────────────────────────────────────────────
// SHA-256 via Web Crypto API
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Compute a SHA-256 hex digest of arbitrary bytes.
 * Uses the built-in Web Crypto API — works in all modern browsers.
 */
export async function sha256Hex(data: Uint8Array | string): Promise<string> {
  const bytes =
    typeof data === "string"
      ? new TextEncoder().encode(data)
      : data;

  const hashBuffer = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

// ─────────────────────────────────────────────────────────────────────────────
// Document content fingerprint
// ─────────────────────────────────────────────────────────────────────────────

export interface DocumentFingerprint {
  /** SHA-256 of the serialised document content */
  sha256: string;
  /** ISO-8601 timestamp of when the fingerprint was generated */
  generatedAt: string;
  /** Serialised content that was hashed (for audit) */
  contentSnippet: string;
}

/**
 * Generate a SHA-256 fingerprint from document metadata.
 * This is a content hash — not a hash of the rendered PDF bytes.
 * For full PDF-byte fingerprinting, integrate html2canvas+jsPDF in Phase 2.
 */
export async function fingerprintDocument(params: {
  docId: string;
  title: string;
  docType: string;
  invoiceNo?: string;
  issueDate?: string;
  totalAmount?: string;
}): Promise<DocumentFingerprint> {
  const generatedAt = new Date().toISOString();
  const content = JSON.stringify({ ...params, generatedAt });
  const sha256 = await sha256Hex(content);
  return {
    sha256,
    generatedAt,
    contentSnippet: content.slice(0, 120),
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// PDF export
// ─────────────────────────────────────────────────────────────────────────────

export interface PDFExportOptions {
  /** The element containing the A4 page (data-page-container) */
  pageElement: HTMLElement;
  /** Document title used for the downloaded file name */
  title: string;
}

export interface PDFExportResult {
  success: boolean;
  method: "print" | "blob";
  /** SHA-256 of the exported content (content fingerprint in Phase 1) */
  fingerprint?: DocumentFingerprint;
  error?: string;
}

/**
 * Export the document as PDF.
 *
 * Phase 1: Triggers window.print() with the page element isolated.
 * The browser's native print dialog is used — no library needed.
 */
export async function exportAsPDF(options: PDFExportOptions): Promise<PDFExportResult> {
  const { pageElement, title } = options;

  try {
    // Add a print-isolation class so only the page renders in print view
    const PRINT_CLASS = "doclate-print-target";
    pageElement.classList.add(PRINT_CLASS);

    // Inject minimal print CSS if not already present
    const PRINT_STYLE_ID = "doclate-print-style";
    if (!document.getElementById(PRINT_STYLE_ID)) {
      const style = document.createElement("style");
      style.id = PRINT_STYLE_ID;
      style.textContent = `
        @media print {
          body > *:not(.doclate-print-root) { display: none !important; }
          .doclate-print-target {
            display: block !important;
            position: static !important;
            box-shadow: none !important;
            border: none !important;
          }
          /* Hide all editing chrome */
          [aria-hidden="true"], .pointer-events-none { display: none !important; }
        }
      `;
      document.head.appendChild(style);
    }

    // Set document title for the print dialog filename
    const previousTitle = document.title;
    document.title = title;

    window.print();

    // Restore title after print
    requestAnimationFrame(() => {
      document.title = previousTitle;
      pageElement.classList.remove(PRINT_CLASS);
    });

    return { success: true, method: "print" };
  } catch (err) {
    return {
      success: false,
      method: "print",
      error: err instanceof Error ? err.message : String(err),
    };
  }
}
