import { useEffect, useState } from "react";

interface AnimatedWeightTextProps {
  lines: string[];
  start?: boolean;
  className?: string;
  baseWeight?: number;
  thinWeight?: number;
}

/**
 * Título interactivo de peso variable (inspirado en 21st.dev · designali-in/animated-text):
 * 1) Al entrar en pantalla inicia con tipografía fina (`thinWeight = 160`) y engrosa suavemente
 *    hasta llegar a su peso editorial grueso (`baseWeight = 760`).
 * 2) Una vez grueso:
 *    - En PC: al pasar el cursor sobre cualquier letra, ESA letra (y suavemente sus vecinas)
 *      se afina justo donde está el cursor.
 *    - En teléfono: al tocar o arrastrar el dedo sobre una letra, se afina en ese punto.
 */
export function AnimatedWeightText({
  lines,
  start = true,
  className = "",
  baseWeight = 740,
  thinWeight = 180,
}: AnimatedWeightTextProps) {
  const [settled, setSettled] = useState(false);
  const [activeKey, setActiveKey] = useState<{ line: number; idx: number } | null>(null);

  useEffect(() => {
    if (!start) return;
    const t = window.setTimeout(() => setSettled(true), 120);
    return () => window.clearTimeout(t);
  }, [start]);

  return (
    <div
      className={`select-none ${className}`}
      onMouseLeave={() => setActiveKey(null)}
    >
      {lines.map((line, lineIdx) => (
        <div key={lineIdx} className="leading-[0.98]">
          {Array.from(line).map((ch, idx) => {
            if (ch === " ") {
              return (
                <span key={idx} className="inline-block w-[0.26em]">
                  &nbsp;
                </span>
              );
            }

            let weight = settled ? baseWeight : thinWeight;
            let scaleY = 1;
            if (settled && activeKey && activeKey.line === lineIdx) {
              const dist = Math.abs(activeKey.idx - idx);
              if (dist === 0) {
                weight = 200;
                scaleY = 1.03;
              } else if (dist === 1) {
                weight = 420;
              } else if (dist === 2) {
                weight = 600;
              }
            }

            return (
              <span
                key={idx}
                onMouseEnter={() => setActiveKey({ line: lineIdx, idx })}
                onClick={() =>
                  setActiveKey((prev) =>
                    prev && prev.line === lineIdx && prev.idx === idx ? null : { line: lineIdx, idx },
                  )
                }
                className="inline-block cursor-default will-change-transform"
                style={{
                  fontVariationSettings: `"wght" ${weight}`,
                  fontWeight: weight,
                  transform: `scaleY(${scaleY})`,
                  transition: settled
                    ? "font-variation-settings 220ms cubic-bezier(0.22, 1, 0.36, 1), font-weight 220ms ease, transform 220ms ease"
                    : `font-variation-settings 900ms cubic-bezier(0.22, 1, 0.36, 1) ${Math.min((lineIdx * 8 + idx) * 24, 520)}ms, font-weight 900ms ease`,
                }}
              >
                {ch}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
}
