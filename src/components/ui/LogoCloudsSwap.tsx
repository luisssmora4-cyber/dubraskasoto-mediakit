import { useState } from "react";
import { BRAND_LOGOS, type BrandLogo } from "@/data/mediaKitData";
import { asset } from "@/lib/utils";

interface LogoCloudsSwapProps {
  active?: boolean;
}

/**
 * Nube de logos continua con efecto Blur Cromático (inspirado en support_596fe4b8/logo-clouds):
 * - 2 filas lentas continuas moviéndose de DERECHA A IZQUIERDA (17 marcas arriba + 17 marcas abajo
 *   = misma cantidad arriba y abajo recorriendo los 34 logos reales en color original o negro).
 * - CERO cuadrados ni cajas visibles alrededor de los logos: cada logo flota limpio sobre el blanco.
 * - Al pasar el cursor (PC) o tocar un logo (teléfono), la fila se pausa con suavidad, el logo
 *   destaca nítido con un halo radial orgánico (sin bordes cortados) del color real de la marca,
 *   mientras los logos vecinos toman un sutil desenfoque tipo spotlight (logo-clouds blur).
 */
export function LogoCloudsSwap({ active = true }: LogoCloudsSwapProps) {
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);

  const topRow = BRAND_LOGOS.slice(0, 17);
  const bottomRow = BRAND_LOGOS.slice(17, 34);

  const renderRow = (row: BrandLogo[], rowId: string, durationSec: number) => {
    const rowHasHover = hoveredKey !== null && hoveredKey.startsWith(`${rowId}-`);

    return (
      <div className="relative w-full overflow-x-clip py-5">
        {/* Bordes con desvanecimiento blur suave izquierda y derecha */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 z-20 w-16 bg-gradient-to-r from-white via-white/85 to-transparent sm:w-28"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 z-20 w-16 bg-gradient-to-l from-white via-white/85 to-transparent sm:w-28"
        />

        <div
          className="flex w-max items-center"
          style={{
            animation: active ? `marquee-rtl ${durationSec}s linear infinite` : "none",
            animationPlayState: rowHasHover ? "paused" : "running",
            willChange: "transform",
          }}
        >
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0 items-center gap-12 pr-12 sm:gap-16 sm:pr-16">
              {row.map((brand) => {
                const key = `${rowId}-${dup}-${brand.slug}`;
                const isSelf = hoveredKey === key;
                const isDimmed = hoveredKey !== null && !isSelf;

                return (
                  <button
                    key={key}
                    type="button"
                    aria-label={brand.name}
                    onMouseEnter={() => {
                      if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
                        setHoveredKey(key);
                      }
                    }}
                    onMouseLeave={() => {
                      if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
                        setHoveredKey((cur) => (cur === key ? null : cur));
                      }
                    }}
                    onClick={() => setHoveredKey((cur) => (cur === key ? null : key))}
                    className="relative flex h-[64px] w-[112px] shrink-0 cursor-pointer items-center justify-center border-0 bg-transparent p-0 focus:outline-none sm:h-[72px] sm:w-[132px]"
                    style={{
                      transform: isSelf ? "scale(1.16)" : "scale(1)",
                      opacity: isDimmed ? 0.36 : 1,
                      filter: isDimmed ? "blur(3.2px)" : "blur(0px)",
                      transition:
                        "transform 320ms cubic-bezier(0.22, 1, 0.36, 1), opacity 320ms ease, filter 320ms ease",
                    }}
                  >
                    {/* Halo radial circular 100% orgánico (cero cuadrado!) con el color real de la marca */}
                    <span
                      aria-hidden
                      className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[120px] w-[150px] -translate-x-1/2 -translate-y-1/2 rounded-full"
                      style={{
                        background: `radial-gradient(circle, ${brand.glowColor}55 0%, ${brand.glowColor}1E 42%, transparent 72%)`,
                        opacity: isSelf ? 1 : 0,
                        transform: `translate(-50%, -50%) scale(${isSelf ? 1.15 : 0.7})`,
                        transition: "opacity 320ms ease, transform 380ms cubic-bezier(0.22, 1, 0.36, 1)",
                      }}
                    />

                    <img
                      src={asset(`assets/logos/${brand.file}`)}
                      alt={brand.name}
                      draggable={false}
                      className="relative z-10 max-h-[42px] max-w-full object-contain sm:max-h-[48px]"
                      style={{
                        height: brand.file.endsWith(".svg") ? "36px" : "auto",
                        filter: isSelf
                          ? `drop-shadow(0 8px 18px ${brand.glowColor}66)`
                          : "none",
                        transition: "filter 300ms ease",
                      }}
                    />
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="w-full space-y-2 sm:space-y-4">
      {renderRow(topRow, "top", 56)}
      {renderRow(bottomRow, "bot", 62)}
    </div>
  );
}
