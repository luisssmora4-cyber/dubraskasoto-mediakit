import { useEffect } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { asset } from "@/lib/utils";

export interface PurePhotoLightboxProps {
  src: string | null;
  alt?: string;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
}

/**
 * Visor global de fotografía pura:
 * - Sin marco, sin texto, sin información adicional; solo la fotografía completa en alta calidad
 *   con `×` siempre accesible en la esquina superior derecha.
 * - Al cerrarse regresa al punto exacto donde estaba el usuario.
 */
export function PurePhotoLightbox({
  src,
  alt = "Dubraska Soto",
  onClose,
  onPrev,
  onNext,
}: PurePhotoLightboxProps) {
  useEffect(() => {
    if (!src) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft" && onPrev) onPrev();
      else if (e.key === "ArrowRight" && onNext) onNext();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [src, onClose, onPrev, onNext]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {src && (
        <motion.div
          key="pure-lightbox"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          role="dialog"
          aria-modal="true"
          aria-label={alt}
          onClick={onClose}
          className="fixed inset-0 z-[140] flex items-center justify-center bg-black/94 p-3 backdrop-blur-md"
        >
          <button
            type="button"
            aria-label="Cerrar"
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            className="fixed right-5 top-5 z-[150] grid size-11 cursor-pointer place-items-center rounded-full border border-white/25 bg-black/55 text-white backdrop-blur-md transition hover:bg-white/25 active:scale-92"
          >
            <X className="size-5" strokeWidth={2.2} />
          </button>

          {onPrev && (
            <button
              type="button"
              aria-label="Anterior"
              onClick={(e) => {
                e.stopPropagation();
                onPrev();
              }}
              className="fixed left-4 top-1/2 z-[150] grid size-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white/12 text-white backdrop-blur-sm transition hover:bg-white/25"
            >
              <ChevronLeft className="size-6" />
            </button>
          )}

          <motion.img
            key={src}
            src={src.startsWith("http") || src.startsWith("./") || src.startsWith("/") ? src : asset(src)}
            alt={alt}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            draggable={false}
            className="max-h-[92svh] max-w-[94vw] select-none object-contain"
          />

          {onNext && (
            <button
              type="button"
              aria-label="Siguiente"
              onClick={(e) => {
                e.stopPropagation();
                onNext();
              }}
              className="fixed right-4 top-1/2 z-[150] grid size-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white/12 text-white backdrop-blur-sm transition hover:bg-white/25"
            >
              <ChevronRight className="size-6" />
            </button>
          )}
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
