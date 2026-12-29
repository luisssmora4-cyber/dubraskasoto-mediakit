import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronRight, Image as ImageIcon } from "lucide-react";
import { BRAND_LOGOS, type Lang } from "@/data/mediaKitData";
import { AnimatedWeightText } from "@/components/ui/AnimatedWeightText";
import { TypewriterText } from "@/components/ui/TypewriterText";
import { SheenPillButton } from "@/components/ui/SheenPillButton";
import { useInView } from "@/hooks/useInView";
import { asset } from "@/lib/utils";

interface Page02AboutProps {
  lang: Lang;
  onOpenPolas: () => void;
}

/**
 * Página 2 — ¿Quién soy? (fiel a page_02.png de MEDIA KIT DU.pdf):
 * - Fondo cálido crema editorial (#FFF3E7 -> #FFF8F1).
 * - Título "¿Quién soy?" con efecto peso variable: entra fino -> se pone grueso -> se afina
 *   en las letras donde pasa el cursor (PC) o tocan (teléfono).
 * - Comillas animadas + biografía real escrita con efecto Typewriter rápido.
 * - Botón SheenPillButton negro "Mis Polas" + ícono galería azul cielo -> abre collage de Polas.
 * - Cinta derecha -> izquierda de logos reales en blanco y negro que se detiene y agranda el logo
 *   al pasar el cursor (PC) o presionar (teléfono).
 */
export function Page02About({ lang, onOpenPolas }: Page02AboutProps) {
  const [ref, seen] = useInView<HTMLElement>(0.15);
  const [pausedIdx, setPausedIdx] = useState<string | null>(null);

  const bioSegments =
    lang === "es"
      ? [
          {
            text: "Soy Dubraska Soto, diseñadora de moda, modelo, creadora de contenido, imagen de marca y actriz; actualmente vivo en Caracas, pero soy nacida en La Guaira. Mi trabajo vive en el punto exacto donde la estética editorial se encuentra con la estrategia comercial: ",
            className: "font-medium text-[#0A0D12]",
          },
          {
            text: "porque hoy en día una marca necesita mucho más que una buena presencia frente a la cámara; necesita criterio, fondo, voz y capacidad de ejecución. Yo entiendo el diseño, el guion y el propósito real detrás de cada marca.",
            className: "font-light text-[#0A0D12]/62",
          },
        ]
      : [
          {
            text: "I'm Dubraska Soto—fashion designer, model, content creator, brand face, and actress based in Caracas and born in La Guaira. My work lives right where editorial aesthetics meet commercial strategy: ",
            className: "font-medium text-[#0A0D12]",
          },
          {
            text: "because today a brand needs far more than presence on camera; it needs taste, substance, voice, and execution. I understand the design, the script, and the real purpose behind every brand.",
            className: "font-light text-[#0A0D12]/62",
          },
        ];

  const bwBrands = BRAND_LOGOS.slice(0, 18);

  return (
    <section
      ref={ref}
      id="quien-soy"
      aria-label={lang === "es" ? "Quién soy" : "Who am I"}
      className="relative w-full overflow-hidden py-16 sm:py-24 lg:py-28"
      style={{
        background: "linear-gradient(180deg, #FFF3E8 0%, #FFF8F1 55%, #FFF4EA 100%)",
      }}
    >
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Izquierda: Título variable "¿Quién soy?" + Botón Mis Polas */}
          <div className="flex flex-col items-start lg:col-span-4 lg:items-center">
            <AnimatedWeightText
              lines={lang === "es" ? ["¿Quién", "soy?"] : ["Who", "am I?"]}
              start={seen}
              baseWeight={760}
              thinWeight={140}
              className="text-left text-[58px] tracking-[-0.045em] text-[#0A0D12] sm:text-[74px] lg:text-center lg:text-[88px]"
            />

            {/* Botón SheenPill negro + pastilla azul cielo de galería (fiel a page_02.png) */}
            <div className="mt-7 flex items-center gap-2">
              <SheenPillButton variant="dark" size="md" onClick={onOpenPolas}>
                <span>{lang === "es" ? "Mis Polas" : "My Polas"}</span>
                <ChevronRight className="size-4" strokeWidth={2.2} />
              </SheenPillButton>

              <button
                type="button"
                onClick={onOpenPolas}
                aria-label={lang === "es" ? "Abrir galería de Polas" : "Open Polas gallery"}
                className="grid size-10 cursor-pointer place-items-center rounded-[14px] border border-white/80 bg-[#B8DEFF] text-[#0A0D12] shadow-[0_6px_16px_rgba(14,165,233,0.22)] transition hover:scale-106 hover:bg-[#9FD3FF] active:scale-94"
              >
                <ImageIcon className="size-4.5" strokeWidth={1.9} />
              </button>
            </div>
          </div>

          {/* Derecha: Comillas animadas + biografía escrita rápido con Typewriter */}
          <div className="relative lg:col-span-8">
            <div className="relative pl-6 pr-2 sm:pl-10">
              {/* Comilla inicial */}
              <motion.span
                aria-hidden
                initial={{ opacity: 0, y: -14, scale: 0.7 }}
                animate={seen ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none absolute -left-1 -top-4 select-none text-[54px] font-black leading-none text-[#0A0D12]/80 sm:left-0 sm:text-[66px]"
              >
                “
              </motion.span>

              <div className="text-[17px] leading-[1.48] tracking-[-0.015em] sm:text-[21px] lg:text-[23px]">
                <TypewriterText
                  key={`bio-${lang}`}
                  start={seen}
                  speed={4.4}
                  delayMs={140}
                  segments={bioSegments}
                />
              </div>

              {/* Comilla final */}
              <motion.span
                aria-hidden
                initial={{ opacity: 0, y: 12, scale: 0.7 }}
                animate={seen ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{ duration: 0.55, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="mt-1 inline-block select-none text-[48px] font-black leading-none text-[#0A0D12]/80 sm:text-[56px]"
              >
                ”
              </motion.span>
            </div>
          </div>
        </div>
      </div>

      {/* Cinta de logos reales en Blanco & Negro (derecha -> izquierda, se detiene y agranda al hover/tap) */}
      <div className="relative mt-14 w-full overflow-hidden py-4 sm:mt-20">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#FFF5EC] to-transparent sm:w-32"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#FFF5EC] to-transparent sm:w-32"
        />

        <div
          className="marquee-bw-track items-center gap-10 px-4 sm:gap-14"
          data-paused={pausedIdx !== null ? "true" : "false"}
        >
          {[0, 1].map((dup) =>
            bwBrands.map((b) => {
              const key = `${dup}-${b.slug}`;
              const isHot = pausedIdx === key;
              return (
                <button
                  key={key}
                  type="button"
                  aria-label={b.name}
                  onMouseEnter={() => setPausedIdx(key)}
                  onMouseLeave={() => setPausedIdx(null)}
                  onClick={() => setPausedIdx((cur) => (cur === key ? null : key))}
                  className="flex h-11 shrink-0 cursor-pointer items-center justify-center border-0 bg-transparent px-2 transition-transform duration-300 ease-out focus:outline-none"
                  style={{
                    transform: isHot ? "scale(1.26)" : "scale(1)",
                  }}
                >
                  <img
                    src={asset(`assets/logos/${b.file}`)}
                    alt={b.name}
                    draggable={false}
                    className="max-h-[28px] w-auto max-w-[116px] object-contain transition-opacity duration-200 sm:max-h-[32px]"
                    style={{
                      height: b.file.endsWith(".svg") ? "26px" : "auto",
                      filter: "grayscale(100%) contrast(1.25)",
                      opacity: isHot ? 0.96 : 0.56,
                    }}
                  />
                </button>
              );
            }),
          )}
        </div>
      </div>
    </section>
  );
}
