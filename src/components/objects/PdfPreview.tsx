import { useEffect, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Loader2,
  Maximize2,
  Minimize2,
  MoveHorizontal,
  Scan,
  ZoomIn,
  ZoomOut
} from "lucide-react";
import {
  GlobalWorkerOptions,
  getDocument,
  type PDFDocumentProxy,
  type RenderTask
} from "pdfjs-dist";
import workerSrc from "pdfjs-dist/build/pdf.worker.min.mjs?url";

GlobalWorkerOptions.workerSrc = workerSrc;

interface PdfPreviewProps {
  src: string;
}

type FitMode = "page" | "width" | "custom";

const MIN_SCALE = 0.4;
const MAX_SCALE = 2.6;
const ZOOM_STEP = 0.2;

function destroyPdfTarget(target: unknown) {
  const destroy = (target as { destroy?: () => Promise<void> } | null)?.destroy;
  if (typeof destroy === "function") {
    void destroy.call(target).catch(() => {});
  }
}

export function PdfPreview({ src }: PdfPreviewProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const renderTaskRef = useRef<RenderTask | null>(null);
  const renderSeqRef = useRef(0);

  const [pdfDoc, setPdfDoc] = useState<PDFDocumentProxy | null>(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [numPages, setNumPages] = useState(0);

  // Intrinsic PDF page dimensions at scale=1 (in CSS pixels)
  const [pageSize, setPageSize] = useState<{ width: number; height: number } | null>(null);
  const [stageSize, setStageSize] = useState<{ width: number; height: number }>({
    width: 600,
    height: 460
  });

  const [fitMode, setFitMode] = useState<FitMode>("page");
  const [customScale, setCustomScale] = useState(1);
  const [expanded, setExpanded] = useState(false);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Measure the real scrollable stage dimensions (excluding scrollbars)
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const measure = () => {
      if (el.clientWidth > 0 && el.clientHeight > 0) {
        setStageSize({ width: el.clientWidth, height: el.clientHeight });
      }
    };

    measure();
    if (typeof ResizeObserver === "undefined") return;

    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [expanded]);

  // Fetch PDF bytes directly and verify %PDF- header (never uses <iframe>)
  useEffect(() => {
    let active = true;
    const controller = new AbortController();
    let docInstance: PDFDocumentProxy | null = null;
    let taskInstance: ReturnType<typeof getDocument> | null = null;

    const load = async () => {
      setLoading(true);
      setError(null);
      setPdfDoc(null);
      setPageSize(null);
      setPageNumber(1);
      setNumPages(0);

      try {
        const res = await fetch(src, { signal: controller.signal });
        if (!res.ok) throw new Error(`Could not load resume (HTTP ${res.status}).`);

        const bytes = new Uint8Array(await res.arrayBuffer());
        const header = new TextDecoder().decode(bytes.subarray(0, 5));
        if (header !== "%PDF-") {
          throw new Error("Resume PDF not found at public/assets/RojitKhadgiResume.pdf.");
        }

        const task = getDocument({ data: bytes });
        taskInstance = task;
        const doc = await task.promise;

        if (!active) {
          try {
            destroyPdfTarget(doc);
          } catch {
            // Safe ignore
          }
          return;
        }

        docInstance = doc;
        taskInstance = null;
        setPdfDoc(doc);
        setNumPages(doc.numPages);
      } catch (err) {
        if (!active || (err as { name?: string })?.name === "AbortError") return;
        setError(err instanceof Error ? err.message : "Could not render PDF.");
      } finally {
        if (active) setLoading(false);
      }
    };

    void load();

    return () => {
      active = false;
      controller.abort();

      // Cancel active canvas draw before tearing down PDF document
      try {
        renderTaskRef.current?.cancel();
        renderTaskRef.current = null;
      } catch {
        // Safe ignore
      }

      try {
        destroyPdfTarget(docInstance ?? taskInstance);
      } catch {
        // Prevent pdf.js unmount exception from bubbling
      }
    };
  }, [src]);

  // Compute true visual scale from stage size & intrinsic page size (36px accounts for padding + safety margin)
  const availW = Math.max(stageSize.width - 36, 200);
  const availH = Math.max(stageSize.height - 36, 200);

  const fitWidthScale = pageSize ? availW / pageSize.width : 1;
  const fitPageScale = pageSize
    ? Math.min(availW / pageSize.width, availH / pageSize.height)
    : 1;

  const effectiveScale =
    fitMode === "page"
      ? fitPageScale
      : fitMode === "width"
        ? fitWidthScale
        : customScale;

  // Percentage displayed relative to 100% = Fit Width for intuitive reading feedback
  const displayPercent = Math.max(
    10,
    Math.round((effectiveScale / Math.max(fitWidthScale, 0.01)) * 100)
  );

  // Render active page cleanly onto canvas (awaits cancellation of prior draw to prevent PDF.js collisions)
  useEffect(() => {
    if (!pdfDoc || !canvasRef.current) return;

    const mySeq = ++renderSeqRef.current;

    const draw = async () => {
      // Wait for any previous render task on this canvas to settle before starting a new one
      if (renderTaskRef.current) {
        const prev = renderTaskRef.current;
        renderTaskRef.current = null;
        try {
          prev.cancel();
          await prev.promise;
        } catch {
          // Expected RenderingCancelledException
        }
      }

      if (renderSeqRef.current !== mySeq || !canvasRef.current) return;

      try {
        const page = await pdfDoc.getPage(pageNumber);
        if (renderSeqRef.current !== mySeq || !canvasRef.current) return;

        const base = page.getViewport({ scale: 1 });
        if (
          !pageSize ||
          Math.abs(pageSize.width - base.width) > 0.5 ||
          Math.abs(pageSize.height - base.height) > 0.5
        ) {
          // Save intrinsic dimensions and let next pass render with exact fit math
          setPageSize({ width: base.width, height: base.height });
          return;
        }

        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const cssViewport = page.getViewport({ scale: effectiveScale });
        const renderViewport = page.getViewport({ scale: effectiveScale * dpr });

        canvas.width = Math.floor(renderViewport.width);
        canvas.height = Math.floor(renderViewport.height);
        canvas.style.width = `${Math.floor(cssViewport.width)}px`;
        canvas.style.height = `${Math.floor(cssViewport.height)}px`;

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        const task = page.render({
          canvas,
          canvasContext: ctx,
          viewport: renderViewport
        });
        renderTaskRef.current = task;
        await task.promise;

        if (renderTaskRef.current === task) {
          renderTaskRef.current = null;
        }
      } catch (err) {
        if (
          renderSeqRef.current !== mySeq ||
          (err as { name?: string })?.name === "RenderingCancelledException"
        ) {
          return;
        }
        setError("Could not render this page.");
      }
    };

    void draw();

    return () => {
      if (renderTaskRef.current) {
        try {
          renderTaskRef.current.cancel();
        } catch {
          // Safe ignore
        }
      }
    };
  }, [pdfDoc, pageNumber, effectiveScale, pageSize]);

  const handleFitPage = () => {
    setFitMode("page");
    stageRef.current?.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  };

  const handleFitWidth = () => {
    setFitMode("width");
    stageRef.current?.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  };

  const handleZoomBy = (delta: number) => {
    const next = Math.min(
      MAX_SCALE,
      Math.max(MIN_SCALE, Number((effectiveScale + delta).toFixed(3)))
    );
    setCustomScale(next);
    setFitMode("custom");
  };

  const goToPage = (nextPage: number) => {
    setPageNumber(nextPage);
    stageRef.current?.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  };

  return (
    <div className="mt-3 overflow-hidden rounded-xl border border-black/12 bg-[#E8E1D4] shadow-inner dark:border-white/12 dark:bg-[#0F131E]">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/10 bg-white/90 px-3 py-2 text-xs dark:border-white/10 dark:bg-[#1B2132]">
        {/* Page Navigation */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={pageNumber <= 1 || loading}
            onClick={() => goToPage(Math.max(1, pageNumber - 1))}
            aria-label="Previous page"
            className="rounded border border-black/12 p-1 transition hover:bg-black/5 disabled:opacity-40 cursor-pointer dark:border-white/12 dark:hover:bg-white/10"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>
          <span className="font-mono-code min-w-[54px] text-center text-[11px]">
            {numPages > 0 ? `${pageNumber} / ${numPages}` : "-- / --"}
          </span>
          <button
            type="button"
            disabled={pageNumber >= numPages || loading}
            onClick={() => goToPage(Math.min(numPages, pageNumber + 1))}
            aria-label="Next page"
            className="rounded border border-black/12 p-1 transition hover:bg-black/5 disabled:opacity-40 cursor-pointer dark:border-white/12 dark:hover:bg-white/10"
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Fit & Zoom Controls */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            disabled={loading || !pageSize}
            onClick={handleFitPage}
            title="Fit entire page inside viewer (nothing cut off)"
            className={`inline-flex items-center gap-1 rounded border px-2 py-1 text-[11px] font-medium transition disabled:opacity-40 cursor-pointer ${
              fitMode === "page"
                ? "border-[#C86D44] bg-[#C86D44] text-white dark:border-[#E8B85C] dark:bg-[#E8B85C] dark:text-[#151822]"
                : "border-black/12 hover:bg-black/5 dark:border-white/12 dark:hover:bg-white/10"
            }`}
          >
            <Scan className="h-3 w-3" />
            Fit Page
          </button>

          <button
            type="button"
            disabled={loading || !pageSize}
            onClick={handleFitWidth}
            title="Fit page width for reading"
            className={`inline-flex items-center gap-1 rounded border px-2 py-1 text-[11px] font-medium transition disabled:opacity-40 cursor-pointer ${
              fitMode === "width"
                ? "border-[#C86D44] bg-[#C86D44] text-white dark:border-[#E8B85C] dark:bg-[#E8B85C] dark:text-[#151822]"
                : "border-black/12 hover:bg-black/5 dark:border-white/12 dark:hover:bg-white/10"
            }`}
          >
            <MoveHorizontal className="h-3 w-3" />
            Fit Width
          </button>

          <div className="mx-0.5 h-4 w-px bg-black/10 dark:bg-white/10" aria-hidden="true" />

          <button
            type="button"
            disabled={effectiveScale <= MIN_SCALE || loading}
            onClick={() => handleZoomBy(-ZOOM_STEP)}
            aria-label="Zoom out"
            className="rounded border border-black/12 p-1 transition hover:bg-black/5 disabled:opacity-40 cursor-pointer dark:border-white/12 dark:hover:bg-white/10"
          >
            <ZoomOut className="h-3.5 w-3.5" />
          </button>

          <span className="font-mono-code min-w-[44px] text-center text-[11px]">
            {displayPercent}%
          </span>

          <button
            type="button"
            disabled={effectiveScale >= MAX_SCALE || loading}
            onClick={() => handleZoomBy(ZOOM_STEP)}
            aria-label="Zoom in"
            className="rounded border border-black/12 p-1 transition hover:bg-black/5 disabled:opacity-40 cursor-pointer dark:border-white/12 dark:hover:bg-white/10"
          >
            <ZoomIn className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            disabled={loading}
            onClick={() => setExpanded((e) => !e)}
            title={expanded ? "Compact viewer height" : "Expand viewer height"}
            aria-label={expanded ? "Compact viewer height" : "Expand viewer height"}
            className="rounded border border-black/12 p-1 transition hover:bg-black/5 disabled:opacity-40 cursor-pointer dark:border-white/12 dark:hover:bg-white/10"
          >
            {expanded ? (
              <Minimize2 className="h-3.5 w-3.5" />
            ) : (
              <Maximize2 className="h-3.5 w-3.5" />
            )}
          </button>
        </div>
      </div>

      {/* Block Scroll Container: mx-auto centers when smaller, scrolls all 4 edges cleanly when larger */}
      <div
        ref={stageRef}
        className={`relative block w-full overflow-auto p-4 transition-[height] duration-200 ${
          expanded ? "h-[60vh] min-h-[440px]" : "h-[46vh] min-h-[340px]"
        }`}
      >
        {loading && (
          <div className="flex h-full items-center justify-center gap-2 text-xs text-[#5B6270] dark:text-[#9FA8BE]">
            <Loader2 className="h-4 w-4 animate-spin" />
            Rendering resume...
          </div>
        )}

        {error && !loading && (
          <div className="mx-auto mt-10 max-w-md rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-center text-xs text-red-600 dark:text-red-300">
            {error}
          </div>
        )}

        <canvas
          ref={canvasRef}
          className={`mx-auto block rounded bg-white shadow-lg ${
            loading || error ? "hidden" : ""
          }`}
        />
      </div>
    </div>
  );
}
