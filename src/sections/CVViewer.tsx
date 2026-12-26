import { useEffect, useRef, useState } from "react";
import * as pdfjsLib from "pdfjs-dist";

import type { PDFDocumentProxy, RenderTask } from "pdfjs-dist";

import {
  ArrowDownToLine,
  ArrowLeft,
  ArrowRight,
  FileText,
  LoaderCircle,
  Minus,
  Plus,
  RefreshCw,
} from "lucide-react";

pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url,
).toString();

const cvPath = `${import.meta.env.BASE_URL}cv/Dulan-Dhanush-CV.pdf`;
const portfolioPath = `${import.meta.env.BASE_URL}`;

function CVViewer() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [pdf, setPdf] = useState<PDFDocumentProxy | null>(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [scale, setScale] = useState(1.1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Load the PDF document
  useEffect(() => {
    let active = true;

    const loadingTask = pdfjsLib.getDocument({
      url: new URL(cvPath, window.location.origin).href,
    });

    loadingTask.promise
      .then((document) => {
        if (!active) return;

        setPdf(document);
        setTotalPages(document.numPages);
        setLoading(false);
      })
      .catch((err: unknown) => {
        if (!active) return;

        console.error("PDF loading error:", err);
        setError("Unable to load your CV. Please try again.");
        setLoading(false);
      });

    return () => {
      active = false;
      void loadingTask.destroy();
    };
  }, []);

  // Render the selected page
  useEffect(() => {
    if (!pdf || !canvasRef.current) return;

    let cancelled = false;
    let renderTask: RenderTask | null = null;

    const renderPage = async () => {
      try {
        const page = await pdf.getPage(pageNumber);

        if (cancelled || !canvasRef.current) return;

        const viewport = page.getViewport({ scale });
        const canvas = canvasRef.current;
        const context = canvas.getContext("2d");

        if (!context) {
          throw new Error("Unable to create canvas context.");
        }

        const pixelRatio = window.devicePixelRatio || 1;

        canvas.width = Math.floor(viewport.width * pixelRatio);
        canvas.height = Math.floor(viewport.height * pixelRatio);

        canvas.style.width = `${viewport.width}px`;
        canvas.style.height = `${viewport.height}px`;

        renderTask = page.render({
          canvas,
          canvasContext: context,
          viewport,
          transform:
            pixelRatio !== 1 ? [pixelRatio, 0, 0, pixelRatio, 0, 0] : undefined,
        });

        await renderTask.promise;
      } catch (err) {
        if (!cancelled) {
          console.error("PDF rendering error:", err);
        }
      }
    };

    void renderPage();

    return () => {
      cancelled = true;
      renderTask?.cancel();
    };
  }, [pdf, pageNumber, scale]);

  const previousPage = () => {
    setPageNumber((current) => Math.max(1, current - 1));
  };

  const nextPage = () => {
    setPageNumber((current) => Math.min(totalPages, current + 1));
  };

  const zoomIn = () => {
    setScale((current) => Math.min(2, current + 0.15));
  };

  const zoomOut = () => {
    setScale((current) => Math.max(0.6, current - 0.15));
  };

  const resetZoom = () => {
    setScale(1.1);
  };

  return (
    <main className="min-h-screen bg-background px-4 py-8 sm:px-8 lg:px-12">
      {/* Header */}
      <header className="mx-auto mb-8 flex max-w-7xl flex-wrap items-center justify-between gap-4">
        <a
          href={portfolioPath}
          className="inline-flex items-center gap-2 text-sm font-medium text-text-muted transition hover:text-primary-light"
        >
          <ArrowLeft size={18} />
          Back to Portfolio
        </a>

        <a
          href={cvPath}
          download="Dulan-Dhanush-CV.pdf"
          className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-600"
        >
          <ArrowDownToLine size={17} />
          Download CV
        </a>
      </header>

      {/* Title */}
      <section className="mx-auto mb-8 max-w-7xl">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-primary/10 p-3 text-primary-light">
            <FileText size={25} />
          </div>

          <div>
            <h1 className="text-2xl font-bold text-text-main sm:text-3xl">
              Curriculum Vitae
            </h1>

            <p className="mt-1 text-sm text-text-muted">
              Dulan Dhanush · Professional Profile
            </p>
          </div>
        </div>
      </section>

      {/* Viewer */}
      <section className="mx-auto max-w-7xl overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl">
        {/* Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border px-4 py-4 sm:px-6">
          <div className="flex items-center gap-2">
            <button
              onClick={previousPage}
              disabled={pageNumber <= 1 || loading}
              aria-label="Previous page"
              className="rounded-lg border border-border p-2 text-text-muted transition hover:border-primary hover:text-primary-light disabled:opacity-40"
            >
              <ArrowLeft size={17} />
            </button>

            <span className="min-w-20 text-center text-sm text-text-muted">
              {pageNumber} / {totalPages || "--"}
            </span>

            <button
              onClick={nextPage}
              disabled={pageNumber >= totalPages || loading}
              aria-label="Next page"
              className="rounded-lg border border-border p-2 text-text-muted transition hover:border-primary hover:text-primary-light disabled:opacity-40"
            >
              <ArrowRight size={17} />
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={zoomOut}
              disabled={scale <= 0.6 || loading}
              aria-label="Zoom out"
              className="rounded-lg border border-border p-2 text-text-muted transition hover:border-primary hover:text-primary-light disabled:opacity-40"
            >
              <Minus size={17} />
            </button>

            <span className="min-w-14 text-center text-sm text-text-muted">
              {Math.round(scale * 100)}%
            </span>

            <button
              onClick={zoomIn}
              disabled={scale >= 2 || loading}
              aria-label="Zoom in"
              className="rounded-lg border border-border p-2 text-text-muted transition hover:border-primary hover:text-primary-light disabled:opacity-40"
            >
              <Plus size={17} />
            </button>

            <button
              onClick={resetZoom}
              aria-label="Reset zoom"
              className="rounded-lg border border-border p-2 text-text-muted transition hover:border-primary hover:text-primary-light"
            >
              <RefreshCw size={17} />
            </button>
          </div>
        </div>

        {/* PDF content */}
        <div className="min-h-[600px] overflow-auto bg-[#1E293B] p-3 sm:p-8">
          <div className="flex min-h-[550px] justify-center">
            {loading && (
              <div className="flex flex-col items-center justify-center gap-4 text-text-muted">
                <LoaderCircle
                  size={38}
                  className="animate-spin text-primary-light"
                />
                <p className="text-sm">Loading your CV...</p>
              </div>
            )}

            {error && (
              <div className="flex flex-col items-center justify-center gap-4 text-center">
                <FileText size={40} className="text-red-400" />
                <p className="text-sm text-red-300">{error}</p>

                <a
                  href={cvPath}
                  download="Dulan-Dhanush-CV.pdf"
                  className="text-sm font-medium text-primary-light underline"
                >
                  Download CV instead
                </a>
              </div>
            )}

            {!loading && !error && (
              <canvas
                ref={canvasRef}
                className="h-auto max-w-full self-start bg-white shadow-2xl"
              />
            )}
          </div>
        </div>

        {/* Bottom information */}
        <div className="border-t border-border px-4 py-4 text-center text-xs text-text-muted sm:px-6">
          Use the navigation and zoom controls to explore my CV.
        </div>
      </section>

      {/* Footer */}
      <footer className="mx-auto mt-8 max-w-7xl text-center text-xs text-text-muted">
        © {new Date().getFullYear()} Dulan Dhanush. All rights reserved.
      </footer>
    </main>
  );
}

export default CVViewer;
