import React, { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/utils";

interface ArcFlowCarouselProps {
  photos: string[];
  active?: boolean;
  onSelectPhoto: (src: string, idx: number) => void;
}

/**
 * Arc Flow Carousel ultra fluido (inspirado en 21st.dev · hyperiux/arc-flow-carousel):
 * - CERO temblor: la transformación del arco se calcula en rAF a 60 fps SIN CSS transition
 *   sobre `transform` en el contenedor del arco (el zoom suave al presionar vive en un hijo interno).
 * - Tarjetas más grandes y cercanas fieles a page_05.png, 10 sesiones distintas sin repeticiones.
 * - Gira solo desde que llega a la página, arrastrable con cursor (PC) o dedo (teléfono) con inercia.
 */
export function ArcFlowCarousel({ photos, active = true, onSelectPhoto }: ArcFlowCarouselProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [stageWidth, setStageWidth] = useState(1400);
  const [angle, setAngle] = useState(0);
  const [focusedIdx, setFocusedIdx] = useState<number | null>(null);

  const angleRef = useRef(0);
  const velocityRef = useRef(0);
  const draggingRef = useRef(false);
  const hoveringRef = useRef(false);
  const dragDistRef = useRef(0);
  const lastXRef = useRef(0);
  const inViewRef = useRef(false);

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
      { threshold: 0.05 },
    );
    io.observe(el);
    return () => {
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!active) return;
    let raf = 0;
    let lastTs = 0;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const tick = (ts: number) => {
      const dt = lastTs ? Math.min(0.033, (ts - lastTs) / 1000) : 0.016;
      lastTs = ts;

      if (inViewRef.current) {
        if (!draggingRef.current) {
          if (Math.abs(velocityRef.current) > 0.00025) {
            angleRef.current += velocityRef.current * (dt * 60);
            velocityRef.current *= Math.pow(0.935, dt * 60);
          } else {
            velocityRef.current = 0;
          }
          if (!prefersReduced && !hoveringRef.current && focusedIdx === null) {
            angleRef.current -= 0.085 * dt;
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
    const deltaAngle = dx / Math.max(520, stageWidth * 0.72);
    angleRef.current += deltaAngle;
    velocityRef.current = deltaAngle * 0.78;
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

  // Tarjetas más grandes y cercanas fieles a page_05.png (5 tarjetas juntas abrazando el arco)
  const isMobile = stageWidth < 640;
  const cardW = isMobile ? Math.round(stageWidth * 0.62) : Math.min(410, Math.round(stageWidth * 0.275));
  const cardH = Math.round(cardW * 1.28);
  const radius = isMobile ? Math.round(stageWidth * 0.88) : Math.round(Math.max(760, stageWidth * 0.62));
  const stepAngle = (Math.PI * 2) / photos.length;
  const containerH = isMobile ? Math.round(cardH + 84) : Math.round(cardH + 110);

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
        let theta = (idx * stepAngle + angle) % (Math.PI * 2);
        if (theta > Math.PI) theta -= Math.PI * 2;
        if (theta < -Math.PI) theta += Math.PI * 2;

        const visibleSpan = isMobile ? 1.25 : 1.48;
        if (Math.abs(theta) > visibleSpan) return null;

        // Comprimir ligeramente el ángulo visual para que las tarjetas queden más cercanas como en page_05.png
        const visualTheta = theta * 0.78;
        const x = Math.sin(visualTheta) * radius;
        const y = (1 - Math.cos(visualTheta)) * radius * 0.82;
        const rotDeg = ((visualTheta * 180) / Math.PI) * 0.92;
        const isFocused = focusedIdx === idx;
        const centerProximity = Math.max(0, 1 - Math.abs(theta) / visibleSpan);
        const zIndex = isFocused ? 50 : Math.round(20 + centerProximity * 25);

        return (
          <div
            key={src}
            className="absolute left-1/2 top-6 will-change-transform"
            style={{
              width: `${cardW}px`,
              height: `${cardH}px`,
              transform: `translate3d(calc(-50% + ${x.toFixed(2)}px), ${y.toFixed(2)}px, 0) rotate(${rotDeg.toFixed(2)}deg)`,
              zIndex,
            }}
          >
            {/* Hijo interno con zoom suave (nunca compite con el rAF -> CERO temblor!) */}
            <button
              type="button"
              aria-label={`Fotografía editorial ${idx + 1}`}
              onClick={(e) => {
                e.stopPropagation();
                if (dragDistRef.current > 8) return;
                if (focusedIdx === idx) {
                  onSelectPhoto(src, idx);
                  setFocusedIdx(null);
                } else {
                  setFocusedIdx(idx);
                }
              }}
              className="block h-full w-full cursor-pointer overflow-hidden rounded-[22px] border-0 bg-[#EFE9E3] p-0 focus:outline-none"
              style={{
                transform: `scale(${isFocused ? 1.09 : 1})`,
                boxShadow: isFocused
                  ? "0 30px 70px rgba(10,13,18,0.28)"
                  : "0 20px 46px rgba(10,13,18,0.14)",
                transition: "transform 280ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 260ms ease",
              }}
            >
              <img
                src={asset(src)}
                alt={`Dubraska Soto editorial ${idx + 1}`}
                loading={idx < 5 ? "eager" : "lazy"}
                draggable={false}
                className="block h-full w-full object-cover object-top"
              />
            </button>
          </div>
        );
      })}
    </div>
  );
}
