import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Download,
  LoaderCircle,
  Minus,
  Plus,
  X,
} from "lucide-react";
import { GlobalWorkerOptions, getDocument } from "pdfjs-dist";
import pdfWorkerUrl from "pdfjs-dist/build/pdf.worker.min.mjs?url";
import reglamentoPdf from "../../assets/reglamento general LID EURO.pdf";

GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

const MIN_ZOOM = 0.75;
const MAX_ZOOM = 1.5;
const ZOOM_STEP = 0.15;

export default function ReglamentoSection() {
  const navigate = useNavigate();
  const canvasRef = useRef(null);
  const viewerRef = useRef(null);
  const [pdf, setPdf] = useState(null);
  const [pageCount, setPageCount] = useState(0);
  const [pageNumber, setPageNumber] = useState(1);
  const [zoom, setZoom] = useState(() =>
    window.matchMedia("(max-width: 639px)").matches ? 1.2 : 1,
  );
  const [viewerWidth, setViewerWidth] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isRendering, setIsRendering] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isActive = true;
    const loadingTask = getDocument({ url: reglamentoPdf });

    loadingTask.promise
      .then((loadedPdf) => {
        if (!isActive) return;
        setPdf(loadedPdf);
        setPageCount(loadedPdf.numPages);
        setIsLoading(false);
      })
      .catch((loadError) => {
        if (!isActive) return;
        console.error("No se pudo cargar el reglamento.", loadError);
        setError("No se pudo cargar el reglamento. Intenta recargar la página.");
        setIsLoading(false);
      });

    return () => {
      isActive = false;
      void loadingTask.destroy();
    };
  }, []);

  useEffect(() => {
    const viewer = viewerRef.current;
    if (!viewer) return undefined;

    const resizeObserver = new ResizeObserver(([entry]) => {
      setViewerWidth(entry.contentRect.width);
    });
    resizeObserver.observe(viewer);

    return () => resizeObserver.disconnect();
  }, []);

  useEffect(() => {
    if (!pdf || !viewerWidth || !canvasRef.current) return undefined;

    let isActive = true;
    let renderTask;

    pdf
      .getPage(pageNumber)
      .then((page) => {
        if (!isActive) return undefined;

        const baseViewport = page.getViewport({ scale: 1 });
        const fitScale = Math.min((viewerWidth - 40) / baseViewport.width, 1.25);
        const viewport = page.getViewport({ scale: fitScale * zoom });
        const outputScale = window.devicePixelRatio || 1;
        const canvas = canvasRef.current;

        canvas.width = Math.floor(viewport.width * outputScale);
        canvas.height = Math.floor(viewport.height * outputScale);
        canvas.style.width = `${Math.floor(viewport.width)}px`;
        canvas.style.height = `${Math.floor(viewport.height)}px`;

        renderTask = page.render({
          canvas,
          viewport,
          transform:
            outputScale === 1
              ? null
              : [outputScale, 0, 0, outputScale, 0, 0],
        });

        return renderTask.promise;
      })
      .then(() => {
        if (isActive) setIsRendering(false);
      })
      .catch((renderError) => {
        if (!isActive || renderError.name === "RenderingCancelledException") {
          return;
        }
        console.error("No se pudo mostrar esta página del reglamento.", renderError);
        setError("No se pudo mostrar el documento. Intenta recargar la página.");
        setIsRendering(false);
      });

    return () => {
      isActive = false;
      renderTask?.cancel();
    };
  }, [pdf, pageNumber, viewerWidth, zoom]);

  const changePage = (nextPage) => {
    setPageNumber(Math.min(Math.max(nextPage, 1), pageCount));
    setIsRendering(true);
    setError("");
  };

  const changeZoom = (nextZoom) => {
    setZoom(Math.min(Math.max(nextZoom, MIN_ZOOM), MAX_ZOOM));
    setIsRendering(true);
    setError("");
  };

  return (
    <section className="animate-fade-in min-h-[60vh] bg-gradient-to-br from-slate-100 via-slate-50 to-blue-50 px-3 pb-10 pt-40 sm:px-8 sm:pt-44 lg:pb-14">
      <div className="mx-auto max-w-6xl">
        <div className="mb-7 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#9a6b1f]">
              Euro Centro de Estudios Superiores
            </p>
            <h1 className="text-2xl font-bold text-[#070a26] sm:text-4xl">
              Reglamento escolar
            </h1>
            <p className="mt-1 text-xs text-slate-600 sm:mt-2 sm:text-base">
              Documento oficial · Licenciatura en Idiomas
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <a
              href={reglamentoPdf}
              download="Reglamento-Euro-Centro.pdf"
              className="inline-flex w-fit items-center gap-1.5 rounded-lg bg-[#070a26] px-3 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#11184a] focus:outline-none focus:ring-2 focus:ring-[#c8963e] focus:ring-offset-2 sm:gap-2 sm:rounded-xl sm:px-4 sm:py-2.5 sm:text-sm"
            >
              <Download className="h-3.5 w-3.5 shrink-0 text-[#e6c15c] sm:h-4 sm:w-4" />
              <span className="sm:hidden">Descargar PDF</span>
              <span className="hidden sm:inline">Descargar reglamento en PDF</span>
            </a>
            <button
              type="button"
              onClick={() => navigate("/")}
              className="inline-flex w-fit items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow-sm transition hover:border-[#c8963e] hover:text-[#070a26] focus:outline-none focus:ring-2 focus:ring-[#c8963e] focus:ring-offset-2 sm:gap-2 sm:rounded-xl sm:px-4 sm:py-2.5 sm:text-sm"
              aria-label="Cerrar el reglamento y volver al inicio"
            >
              <X className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              Cerrar
            </button>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_12px_30px_-20px_rgba(7,10,38,0.22)]">
          <div className="flex flex-col gap-3 bg-[#070a26] px-3 py-3 text-white sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-6 sm:py-4">
            <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#c8963e]/15 text-[#e6c15c] sm:h-10 sm:w-10 sm:rounded-xl">
                <BookOpen className="h-4 w-4 sm:h-5 sm:w-5" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold sm:text-sm">
                  Reglamento escolar
                </p>
                <p className="text-[11px] text-slate-300 sm:text-xs">
                  {isLoading ? "Preparando documento..." : `${pageCount} páginas`}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              <div className="flex items-center rounded-lg border border-white/15 bg-white/5 p-1">
                <button
                  type="button"
                  onClick={() => changePage(pageNumber - 1)}
                  disabled={pageNumber <= 1 || isLoading}
                  className="rounded-md p-1 text-slate-200 transition hover:bg-white/10 hover:text-white disabled:cursor-not-allowed disabled:opacity-40 sm:p-2"
                  aria-label="Página anterior"
                >
                  <ChevronLeft className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                </button>
                <span className="min-w-14 px-1 text-center text-[11px] tabular-nums text-slate-200 sm:min-w-20 sm:px-2 sm:text-xs">
                  {isLoading ? "— / —" : `${pageNumber} / ${pageCount}`}
                </span>
                <button
                  type="button"
                  onClick={() => changePage(pageNumber + 1)}
                  disabled={pageNumber >= pageCount || isLoading}
                  className="rounded-md p-1 text-slate-200 transition hover:bg-white/10 hover:text-white disabled:cursor-not-allowed disabled:opacity-40 sm:p-2"
                  aria-label="Página siguiente"
                >
                  <ChevronRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                </button>
              </div>

              <div className="flex items-center rounded-lg border border-white/15 bg-white/5 p-1">
                <button
                  type="button"
                  onClick={() => changeZoom(zoom - ZOOM_STEP)}
                  disabled={zoom <= MIN_ZOOM}
                  className="rounded-md p-1 text-slate-200 transition hover:bg-white/10 hover:text-white disabled:cursor-not-allowed disabled:opacity-40 sm:p-2"
                  aria-label="Reducir tamaño"
                >
                  <Minus className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                </button>
                <span className="min-w-10 text-center text-[11px] tabular-nums text-slate-200 sm:min-w-12 sm:text-xs">
                  {Math.round(zoom * 100)}%
                </span>
                <button
                  type="button"
                  onClick={() => changeZoom(zoom + ZOOM_STEP)}
                  disabled={zoom >= MAX_ZOOM}
                  className="rounded-md p-1 text-slate-200 transition hover:bg-white/10 hover:text-white disabled:cursor-not-allowed disabled:opacity-40 sm:p-2"
                  aria-label="Aumentar tamaño"
                >
                  <Plus className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                </button>
              </div>
            </div>
          </div>

          <div
            ref={viewerRef}
            className="relative min-h-[50vh] overflow-auto bg-slate-100 p-2 sm:min-h-[70vh] sm:p-8"
          >
            {isLoading && (
              <div
                className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-slate-100 text-slate-600"
                role="status"
              >
                <LoaderCircle className="h-8 w-8 animate-spin text-[#c8963e]" />
                <span className="text-sm font-medium">Cargando reglamento...</span>
              </div>
            )}

            {error ? (
              <div
                className="flex min-h-[50vh] flex-col items-center justify-center gap-3 text-center"
                role="alert"
              >
                <BookOpen className="h-8 w-8 text-slate-400" />
                <p className="max-w-md text-sm text-slate-600">{error}</p>
              </div>
            ) : (
              <div className="relative mx-auto w-fit">
                <canvas
                  ref={canvasRef}
                  className={`block bg-white shadow-[0_4px_12px_-8px_rgba(15,23,42,0.15)] transition-opacity ${
                    isRendering ? "opacity-50" : "opacity-100"
                  }`}
                  aria-label={`Página ${pageNumber} del reglamento escolar`}
                  role="img"
                />
                {isRendering && !isLoading && (
                  <div
                    className="absolute inset-0 flex items-center justify-center"
                    aria-live="polite"
                  >
                    <span className="rounded-full bg-white/95 p-3 text-[#9a6b1f] shadow-md">
                      <LoaderCircle className="h-5 w-5 animate-spin" />
                    </span>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="hidden flex-col gap-1 border-t border-slate-100 px-5 py-3 text-center text-xs text-slate-500 sm:flex sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:text-left">
            <span>Documento oficial de Euro Centro de Estudios Superiores</span>
            <span>Utiliza los controles para cambiar de página o acercar</span>
          </div>
        </div>
      </div>
    </section>
  );
}
