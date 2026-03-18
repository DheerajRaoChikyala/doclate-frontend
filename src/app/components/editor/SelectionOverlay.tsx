/**
 * SelectionOverlay — renders a positioned ring around the currently selected block.
 *
 * Rules:
 * - Position is ALWAYS measured from the DOM using getBoundingClientRect().
 * - Never uses hardcoded top/left/width/height values.
 * - Re-measures whenever: selectedBlockId changes, page container resizes,
 *   zoom changes, or any layout shift occurs (inspector toggles, etc.).
 * - Rendered as a child of the page container (data-page-container) so that
 *   relative positioning is correct regardless of scroll position.
 */

import { useEffect, useState, useRef, useCallback } from "react";

interface OverlayRect {
  top: number;
  left: number;
  width: number;
  height: number;
}

interface SelectionOverlayProps {
  /** Canonical block ID currently selected, e.g. "billing.invoice-no" */
  selectedBlockId: string | null;
  /** The page container element (data-page-container) */
  pageContainerRef: React.RefObject<HTMLElement>;
  /** Current zoom level (percentage) — triggers remeasure when changed */
  zoomLevel: number;
  /** Additional className for the ring (optional override) */
  className?: string;
}

export function SelectionOverlay({
  selectedBlockId,
  pageContainerRef,
  zoomLevel,
  className = "",
}: SelectionOverlayProps) {
  const [rect, setRect] = useState<OverlayRect | null>(null);
  const rafRef = useRef<number | null>(null);

  const measure = useCallback(() => {
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      if (!selectedBlockId || !pageContainerRef.current) {
        setRect(null);
        return;
      }

      const pageEl = pageContainerRef.current;
      const blockEl = pageEl.querySelector(`[data-block-id="${CSS.escape(selectedBlockId)}"]`);

      if (!blockEl) {
        setRect(null);
        return;
      }

      const blockRect = blockEl.getBoundingClientRect();
      const pageRect = pageEl.getBoundingClientRect();

      setRect({
        top: blockRect.top - pageRect.top,
        left: blockRect.left - pageRect.left,
        width: blockRect.width,
        height: blockRect.height,
      });
    });
  }, [selectedBlockId, pageContainerRef]);

  // Remeasure when selection or zoom changes
  useEffect(() => {
    measure();
  }, [measure, zoomLevel]);

  // Remeasure when page container resizes (handles zoom, window resize, inspector toggles)
  useEffect(() => {
    const pageEl = pageContainerRef.current;
    if (!pageEl) return;

    const observer = new ResizeObserver(() => measure());
    observer.observe(pageEl);

    // Also observe the block element itself (may resize e.g. when spreadsheet expands)
    if (selectedBlockId) {
      const blockEl = pageEl.querySelector(`[data-block-id="${CSS.escape(selectedBlockId)}"]`);
      if (blockEl) observer.observe(blockEl);
    }

    return () => {
      observer.disconnect();
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [selectedBlockId, pageContainerRef, measure]);

  if (!rect || !selectedBlockId) return null;

  return (
    <div
      aria-hidden="true"
      className={`absolute pointer-events-none z-20 rounded-sm transition-all duration-100 ring-2 ring-indigo-400/50 ${className}`}
      style={{
        top: rect.top,
        left: rect.left,
        width: rect.width,
        height: rect.height,
      }}
    />
  );
}
