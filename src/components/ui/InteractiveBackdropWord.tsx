import { useState } from "react";

interface InteractiveBackdropWordProps {
  letters: string[];
  className?: string;
  letterClassName?: string;
  color: string;
  align?: "between" | "start" | "end";
}

/**
 * Tipografía gigante de fondo (MEDIA / KIT 27 en Portada y MEDI / DAS en Medidas):
 * - Al pasar el cursor en PC (o presionar una letra en teléfono), esa letra se agranda suavemente
 *   como un efecto globo editorial sin mover el layout.
 */
export function InteractiveBackdropWord({
  letters,
  className = "",
  letterClassName = "",
  color,
  align = "between",
}: InteractiveBackdropWordProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const justifyClass =
    align === "start" ? "justify-start" : align === "end" ? "justify-end" : "justify-between";

  return (
    <div
      className={`flex w-full items-center ${justifyClass} select-none ${className}`}
      onMouseLeave={() => setHoveredIdx(null)}
    >
      {letters.map((ch, idx) => {
        const isHovered = hoveredIdx === idx;
        const isNeighbor = hoveredIdx !== null && Math.abs(hoveredIdx - idx) === 1;
        const scale = isHovered ? 1.11 : isNeighbor ? 1.035 : 1;

        return (
          <span
            key={`${ch}-${idx}`}
            onMouseEnter={() => setHoveredIdx(idx)}
            onTouchStart={() => setHoveredIdx(idx)}
            onTouchEnd={() => window.setTimeout(() => setHoveredIdx(null), 550)}
            className={`pointer-events-auto inline-block cursor-default will-change-transform ${letterClassName}`}
            style={{
              color,
              transform: `scale(${scale})`,
              transition: "transform 280ms cubic-bezier(0.34, 1.56, 0.64, 1)",
            }}
          >
            {ch}
          </span>
        );
      })}
    </div>
  );
}
