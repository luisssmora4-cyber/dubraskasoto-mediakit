import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BRAND_LOGOS, type BrandLogo } from "@/data/mediaKitData";
import { asset } from "@/lib/utils";

interface LogoCloudsSwapProps {
  active?: boolean;
}

const SLOTS_PER_ROW = 8; // Igual cantidad arriba y abajo (fiel a Página 6 del PDF: 8 arriba + 8 abajo)
const TOTAL_SLOTS = SLOTS_PER_ROW * 2;

/**
 * Logo Clouds Swap con Blur Cromático (inspirado en 21st.dev · support_596fe4b8/logo-clouds):
 * - Mantiene exactamente la misma cantidad de logos arriba y abajo (8 arriba + 8 abajo en PC,
 *   4+4 en teléfono) recorriendo los 34 logotipos oficiales reales en color original (o negro).
 * - Cada transición de entrada/salida (y el foco del cursor/toque) aplica un efecto blur luminoso
 *   que adopta automáticamente el color dominante real de la marca por la que pasa.
 */
export function LogoCloudsSwap({ active = true }: LogoCloudsSwapProps) {
  const [slotIndices, setSlotIndices] = useState<number[]>(() =>
    Array.from({ length: TOTAL_SLOTS }, (_, i) => i % BRAND_LOGOS.length),
  );
  const [swappingSlot, setSwappingSlot] = useState<number | null>(null);
  const [activeSlot, setActiveSlot] = useState<number | null>(null);

  // Intercambio suave escalonado (estilo NexusUI LogoCloudSwap) rotando los 34 logos reales
  useEffect(() => {
    if (!active) return;
    let cursorSlot = 5; // Empieza con onda visual elegante
    let nextLogoPool = TOTAL_SLOTS;

    const id = window.setInterval(() => {
      const slotToSwap = cursorSlot % TOTAL_SLOTS;
      const incomingIdx = nextLogoPool % BRAND_LOGOS.length;
      setSwappingSlot(slotToSwap);

      setSlotIndices((prev) => {
        const next = [...prev];
        // Evitar duplicado visible simultáneo
        let candidate = incomingIdx;
        for (let tries = 0; tries < BRAND_LOGOS.length; tries++) {
          if (!next.includes(candidate)) break;
          candidate = (candidate + 1) % BRAND_LOGOS.length;
        }
        next[slotToSwap] = candidate;
        return next;
      });

      cursorSlot = (cursorSlot + 3) % TOTAL_SLOTS;
      nextLogoPool = (nextLogoPool + 1) % BRAND_LOGOS.length;
    }, 1450);

    return () => window.clearInterval(id);
  }, [active]);

  const renderSlot = (slotIdx: number) => {
    const brand: BrandLogo = BRAND_LOGOS[slotIndices[slotIdx] % BRAND_LOGOS.length];
    const isHighlighted = activeSlot === slotIdx || swappingSlot === slotIdx;

    return (
      <div
        key={slotIdx}
        onMouseEnter={() => setActiveSlot(slotIdx)}
        onMouseLeave={() => setActiveSlot((cur) => (cur === slotIdx ? null : cur))}
        onClick={() => setActiveSlot((cur) => (cur === slotIdx ? null : slotIdx))}
        className="group relative flex h-[86px] cursor-pointer flex-col items-center justify-center rounded-2xl px-2 py-2 transition-transform duration-300 hover:scale-[1.06] sm:h-[104px]"
      >
        {/* Halo blur dinámico que adopta el color real de la marca por la que pasa */}
        <motion.div
          aria-hidden
          animate={{
            opacity: isHighlighted ? 0.34 : 0,
            scale: isHighlighted ? 1.18 : 0.72,
          }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute inset-2 rounded-full blur-[22px]"
          style={{ background: brand.glowColor }}
        />

        <AnimatePresence mode="wait">
          <motion.div
            key={`${slotIdx}-${brand.slug}`}
            initial={{ opacity: 0, filter: "blur(10px)", scale: 0.86, y: 6 }}
            animate={{ opacity: 1, filter: "blur(0px)", scale: 1, y: 0 }}
            exit={{ opacity: 0, filter: "blur(10px)", scale: 0.88, y: -6 }}
            transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex w-full flex-col items-center justify-center gap-1.5"
          >
            <div className="flex h-[36px] w-full max-w-[108px] items-center justify-center sm:h-[42px] sm:max-w-[122px]">
              <img
                src={asset(`assets/logos/${brand.file}`)}
                alt={brand.name}
                draggable={false}
                className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-110"
                style={{
                  height: brand.file.endsWith(".svg") ? "32px" : "auto",
                  filter: isHighlighted
                    ? `drop-shadow(0 6px 14px ${brand.glowColor}55)`
                    : "drop-shadow(0 2px 6px rgba(10,13,18,0.06))",
                }}
              />
            </div>
            <span className="max-w-full truncate text-[10.5px] font-medium tracking-[-0.01em] text-[#0A0D12]/52 transition-colors group-hover:text-[#0A0D12]/88">
              {brand.name}
            </span>
          </motion.div>
        </AnimatePresence>
      </div>
    );
  };

  return (
    <div className="w-full space-y-3 sm:space-y-5">
      {/* Fila superior (8 logos en PC · 4×2 equilibrado en teléfono) */}
      <div className="grid grid-cols-4 gap-2 sm:gap-4 lg:grid-cols-8">
        {Array.from({ length: SLOTS_PER_ROW }, (_, i) => renderSlot(i))}
      </div>

      {/* Fila inferior (misma cantidad exacta: 8 logos en PC · 4×2 en teléfono) */}
      <div className="grid grid-cols-4 gap-2 sm:gap-4 lg:grid-cols-8">
        {Array.from({ length: SLOTS_PER_ROW }, (_, i) => renderSlot(SLOTS_PER_ROW + i))}
      </div>
    </div>
  );
}
