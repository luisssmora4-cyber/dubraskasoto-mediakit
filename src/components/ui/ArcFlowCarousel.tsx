import React, { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/utils";

interface ArcFlowCarouselProps {
  photos: string[];
  active?: boolean;
  onSelectPhoto: (src: string, idx: number) => void;
}

/**
 * Arc Flow Carousel (inspirado en 21st.dev · hyperiux/arc-flow-carousel):
 * - Las 15 fotografías inéditas viajan sobre una rueda en arco (fiel a Página 5 del PDF),
 *   sin texto ni marcos adicionales.
 * - Se mueve automáticamente desde que llega a la página, se puede arrastrar libremente con el
 *   cursor (PC) o dedo (teléfono) con inercia fluida, y al presionar una foto la agranda un poco
 *   o abre completa al volver a tocar / clic limpio.
 */
export function ArcFlowCarousel({ photos, active = true, onSelectPhoto }: ArcFlowCarouselProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [stageWidth, setStageWidth] = useState(1280);
  const [angle, setAngle] = useState(0);
  const [focusedIdx, setFocusedIdx] = useState<number | null>(null);

  const angleRef = useRef(0);
  const velocityRef = useRef(0);
  const draggingRef = useRef(false);
  const hoveringRef = useRef(false);
  const dragDistRef = useRef(0);
  const lastXRef = useRef(0);
  const inViewRef = useRef(false);

  // Responsivo al ancho real del contenedor (PC 1440+ y Teléfono 390)
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      if (entry.contentRect.width > 0) setStageWidth(entry.contentRect.width);
    });
    ro.observe(el);
    const io = new IntersectionObserver(
      ([entry]) => {
        inViewRef.current = entry.isIntersecting;
      },
      { threshold: 0.08 },
    );
    io.observe(el);
    return () => {
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  // Bucle suave de rotación automática + inercia de arrastre
  useEffect(() => {
    if (!active) return;
    let raf = 0;
    let lastTs = 0;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const tick = (ts: number) => {
      const dt = lastTs ? Math.min(0.05, (ts - lastTs) / 1000) : 0.016;
      lastTs = ts;

      if (inViewRef.current) {
        if (!draggingRef.current) {
          // Inercia tras soltar arrastre
          if (Math.abs(velocityRef.current) > 0.0005) {
            angleRef.current += velocityRef.current * dt * 60;
            velocityRef.current *= Math.pow(0.93, dt * 60);
          } else {
            velocityRef.current = 0;
          }
          // Auto-rotación continua suave si no está arrastrando ni enfocando
          if (!prefersReduced && !hoveringRef.current && focusedIdx === null) {
            angleRef.current -= 0.072 * dt;
          }
        }
        setAngle(angleRef.current);
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, focusedIdx]);

  const onPointerDown = (e: React.PointerEvent) => {
    draggingRef.current = true;
    dragDistRef.current = 0;
    velocityRef.current = 0;
    lastXRef.current = e.clientX;
    (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!draggingRef.current) return;
    const dx = e.clientX - lastXRef.current;
    lastXRef.current = e.clientX;
    dragDistRef.current += Math.abs(dx);
    const deltaAngle = dx / Math.max(460, stageWidth * 0.72);
    angleRef.current += deltaAngle;
    velocityRef.current = deltaAngle * 0.85;
  };

  const onPointerUp = (e: React.PointerEvent) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    try {
      (e.currentTarget as HTMLDivElement).releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
  };

  // Geometría del arco calibrada fiel a Página 5 (centro protagonista + tarjetas rotadas a los lados)
  const isMobile = stageWidth < 640;
  const cardW = isMobile ? Math.round(stageWidth * 0.56) : Math.min(340, Math.round(stageWidth * 0.245));
  const cardH = Math.round(cardW * 1.32);
  const radius = isMobile ? Math.round(stageWidth * 0.92) : Math.round(Math.max(760, stageWidth * 0.74));
  const stepAngle = (Math.PI * 2) / photos.length;
  const containerH = isMobile ? Math.round(cardH + 92) : Math.round(cardH + 128);

  return (
    <div
      ref={containerRef}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onMouseEnter={() => {
        hoveringRef.current = true;
      }}
      onMouseLeave={() => {
        hoveringRef.current = false;
        setFocusedIdx(null);
      }}
      className="relative w-full cursor-grab touch-pan-y select-none overflow-hidden active:cursor-grabbing"
      style={{ height: `${containerH}px` }}
    >
      {photos.map((src, idx) => {
        // Normalizar ángulo a [-PI, PI]
        let theta = (idx * stepAngle + angle) % (Math.PI * 2);
        if (theta > Math.PI) theta -= Math.PI * 2;
        if (theta < -Math.PI) theta += Math.PI * 2;

        // Solo renderizar las tarjetas visibles en el arco frontal
        const visibleSpan = isMobile ? 1.05 : 1.18;
        if (Math.abs(theta) > visibleSpan) return null;

        const x = Math.sin(theta) * radius;
        const y = (1 - Math.cos(theta)) * radius * 0.88;
        const rotDeg = (theta * 180) / Math.PI * 0.92;
        const isFocused = focusedIdx === idx;
        const centerProximity = Math.max(0, 1 - Math.abs(theta) / visibleSpan);
        const baseScale = 0.88 + centerProximity * 0.14;
        const finalScale = isFocused ? baseScale * 1.1 : baseScale;
        const zIndex = isFocused ? 50 : Math.round(20 + centerProximity * 25);

        return (
          <button
            key={src}
            type="button"
            aria-label={`Fotografía editorial ${idx + 1}`}
            onClick={(e) => {
              e.stopPropagation();
              if (dragDistRef.current > 8) return;
              // Primer toque agranda la foto sobre el arco; segundo clic la abre completa pura
              if (focusedIdx === idx) {
                onSelectPhoto(src, idx);
                setFocusedIdx(null);
              } else {
                setFocusedIdx(idx);
              }
            }}
            className="absolute left-1/2 top-8 cursor-pointer overflow-hidden rounded-[22px] border-0 bg-[#EFE9E3] p-0 shadow-[0_22px_52px_rgba(15,23,42,0.16)] focus:outline-none"
            style={{
              width: `${cardW}px`,
              height: `${cardH}px`,
              transform: `translate3d(calc(-50% + ${x.toFixed(1)}px), ${y.toFixed(1)}px, 0) rotate(${rotDeg.toFixed(2)}deg) scale(${finalScale.toFixed(3)})`,
              zIndex,
              transition: draggingRef.current
                ? "none"
                : "transform 280ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 260ms ease",
              boxShadow: isFocused
                ? "0 30px 72px rgba(10,13,18,0.28)"
                : "0 20px 48px rgba(10,13,18,0.14)",
            }}
          >
            {/* Imagen 100% limpia: sin texto ni marcos adicionales */}
            <img
              src={asset(src)}
              alt={`Dubraska Soto editorial ${idx + 1}`}
              loading={idx < 6 ? "eager" : "lazy"}
              draggable={false}
              className="block h-full w-full object-cover object-top"
            />
          </button>
        );
      })}
    </div>
  );
}
