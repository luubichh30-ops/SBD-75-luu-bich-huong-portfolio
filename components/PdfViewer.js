"use client";

import { useEffect, useRef, useState } from "react";

const PDFJS_CDN = "https://cdn.jsdelivr.net/npm/pdfjs-dist@4.8.69/build/pdf.min.mjs";
const PDFJS_WORKER = "https://cdn.jsdelivr.net/npm/pdfjs-dist@4.8.69/build/pdf.worker.min.mjs";

export default function PdfViewer({ pdfUrl, slug, title, pdfFileName, pageCount }) {
  const inlineHref = pdfUrl?.startsWith("/pdfs/") && slug ? `/api/projects/${slug}/pdf?v=2` : pdfUrl;
  const downloadHref = pdfUrl?.startsWith("/pdfs/") && slug ? `/api/projects/${slug}/pdf?download=1&v=2` : pdfUrl;
  const [pdfDoc, setPdfDoc] = useState(null);
  const [numPages, setNumPages] = useState(pageCount || 0);
  const [currentPage, setCurrentPage] = useState(1);
  const [showAll, setShowAll] = useState(false);
  const [loading, setLoading] = useState(true);
  const [fallbackIframe, setFallbackIframe] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setFallbackIframe(false);
    setCurrentPage(1);

    async function loadPdf() {
      try {
        const pdfjsLib = await import(/* webpackIgnore: true */ PDFJS_CDN);
        if (cancelled) return;
        pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS_WORKER;
        const loadingTask = pdfjsLib.getDocument(pdfUrl);
        const doc = await loadingTask.promise;
        if (cancelled) return;
        setPdfDoc(doc);
        setNumPages(doc.numPages);
        setLoading(false);
      } catch {
        if (!cancelled) {
          setFallbackIframe(true);
          setLoading(false);
        }
      }
    }

    if (pdfUrl) loadPdf();
    return () => {
      cancelled = true;
    };
  }, [pdfUrl]);

  useEffect(() => {
    if (!pdfDoc || !containerRef.current) return;
    let cancelled = false;
    const container = containerRef.current;

    async function renderPages() {
      container.innerHTML = "";
      const pagesToRender = showAll
        ? Array.from({ length: pdfDoc.numPages }, (_, i) => i + 1)
        : [currentPage];

      const hostWidth = Math.max(280, container.clientWidth - 16);

      for (const pageNum of pagesToRender) {
        if (cancelled) return;
        const page = await pdfDoc.getPage(pageNum);
        if (cancelled) return;

        const baseViewport = page.getViewport({ scale: 1 });
        const fitScale = Math.min(2.0, hostWidth / baseViewport.width);
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const viewport = page.getViewport({ scale: fitScale * dpr });

        const wrap = document.createElement("div");
        wrap.className = "pdf-page-sheet";

        const badge = document.createElement("span");
        badge.className = "pdf-page-badge mono";
        badge.textContent = `Trang ${pageNum} / ${pdfDoc.numPages}`;

        const canvas = document.createElement("canvas");
        canvas.width = Math.floor(viewport.width);
        canvas.height = Math.floor(viewport.height);
        canvas.style.width = `${Math.floor(viewport.width / dpr)}px`;
        canvas.style.height = `${Math.floor(viewport.height / dpr)}px`;
        canvas.className = "pdf-page-canvas";

        wrap.appendChild(badge);
        wrap.appendChild(canvas);
        container.appendChild(wrap);

        const ctx = canvas.getContext("2d");
        await page.render({ canvasContext: ctx, viewport }).promise;
      }
    }

    renderPages();
    return () => {
      cancelled = true;
    };
  }, [pdfDoc, currentPage, showAll]);

  if (!pdfUrl) return null;

  return (
    <section className="project-pdf-section" aria-label="Xem trực tiếp tệp PDF bài tập" data-reveal="up">
      <div className="project-pdf-bar">
        <div>
          <p className="section-tag mono">Tệp bài làm gốc (nguyên bản PDF)</p>
          <h2 className="project-pdf-title">{pdfFileName || title}</h2>
        </div>
        <div className="project-pdf-bar-actions">
          <a
            href={inlineHref}
            target="_blank"
            rel="noopener noreferrer"
            className="work-inspect-btn mono"
          >
            Mở tab mới ↗
          </a>
          <a
            href={downloadHref}
            download={pdfFileName || true}
            className="pdf-download-btn mono"
          >
            Tải xuống PDF ({numPages || pageCount || ""} trang) ↓
          </a>
        </div>
      </div>

      {!fallbackIframe ? (
        <>
          <div className="pdf-toolbar">
            <div className="pdf-toolbar-nav">
              <button
                type="button"
                className="work-inspect-btn mono"
                disabled={showAll || currentPage <= 1}
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              >
                ← Trang trước
              </button>
              <span className="pdf-page-counter mono">
                {showAll ? `Tất cả ${numPages} trang` : `Trang ${currentPage} / ${numPages || "..."}`}
              </span>
              <button
                type="button"
                className="work-inspect-btn mono"
                disabled={showAll || currentPage >= numPages}
                onClick={() => setCurrentPage((p) => Math.min(numPages, p + 1))}
              >
                Trang sau →
              </button>
            </div>
            <button
              type="button"
              className={`filter-pill mono${showAll ? " is-active" : ""}`}
              onClick={() => setShowAll((v) => !v)}
            >
              {showAll ? "Xem từng trang" : `Xem tất cả ${numPages || ""} trang`}
            </button>
          </div>

          <div className="pdf-canvas-stage" ref={containerRef}>
            {loading ? (
              <p className="mono pdf-loading-msg">Đang tải và hiển thị trang PDF...</p>
            ) : null}
          </div>
        </>
      ) : (
        <iframe
          src={pdfUrl}
          title={`Xem trực tiếp ${title}`}
          className="project-pdf-frame"
        />
      )}
    </section>
  );
}
