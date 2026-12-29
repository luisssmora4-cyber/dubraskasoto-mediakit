import { useEffect, useMemo, useState } from "react";

export interface TypeSegment {
  text: string;
  className?: string;
}

interface TypewriterTextProps {
  segments: TypeSegment[];
  start?: boolean;
  /** Milisegundos por carácter. Por defecto rápido para texto corto y aún más veloz para párrafos largos. */
  speed?: number;
  delayMs?: number;
  showCaret?: boolean;
  className?: string;
  onDone?: () => void;
}

/**
 * Efecto Typewriter rápido y limpio (inspirado en preetsuthar17/typewriter-text):
 * - Reserva la altura exacta de forma invisible (zero-reflow, sin saltos de layout).
 * - Adapta automáticamente la cadencia en textos largos para que se escriba rápido pero fluido y legible.
 */
export function TypewriterText({
  segments,
  start = true,
  speed,
  delayMs = 40,
  showCaret = true,
  className = "",
  onDone,
}: TypewriterTextProps) {
  const fullText = useMemo(() => segments.map((s) => s.text).join(""), [segments]);
  const totalLen = fullText.length;

  // Velocidad automática por longitud: más rápido cuando hay más texto sin verse corrido
  const effectiveSpeed = useMemo(() => {
    if (speed !== undefined) return speed;
    if (totalLen > 240) return 4.2;
    if (totalLen > 120) return 6.5;
    if (totalLen > 55) return 10;
    return 14;
  }, [speed, totalLen]);

  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!start) return;
    setCount(0);
    setDone(false);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(totalLen);
      setDone(true);
      onDone?.();
      return;
    }

    let raf = 0;
    let startTime = 0;

    const timer = window.setTimeout(() => {
      const tick = (now: number) => {
        if (!startTime) startTime = now;
        const elapsed = now - startTime;
        const nextCount = Math.min(totalLen, Math.floor(elapsed / effectiveSpeed));
        setCount(nextCount);
        if (nextCount < totalLen) {
          raf = requestAnimationFrame(tick);
        } else {
          setDone(true);
          onDone?.();
        }
      };
      raf = requestAnimationFrame(tick);
    }, delayMs);

    return () => {
      window.clearTimeout(timer);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [start, totalLen, effectiveSpeed, delayMs, fullText]);

  const renderSegments = (limit: number) => {
    let rem = limit;
    return segments.map((seg, idx) => {
      if (rem <= 0) return null;
      const slice = seg.text.slice(0, rem);
      rem -= slice.length;
      return (
        <span key={idx} className={seg.className}>
          {slice}
        </span>
      );
    });
  };

  return (
    <span className={`relative inline-block whitespace-pre-line ${className}`}>
      {/* Fantasma invisible para evitar cualquier salto vertical mientras escribe */}
      <span aria-hidden className="invisible select-none">
        {segments.map((seg, idx) => (
          <span key={idx} className={seg.className}>
            {seg.text}
          </span>
        ))}
      </span>

      {/* Texto real escribiéndose */}
      <span className="absolute inset-0">
        {renderSegments(count)}
        {showCaret && start && !done && <span className="caret" />}
      </span>
    </span>
  );
}
