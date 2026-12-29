import { motion } from "framer-motion";
import { type Lang } from "@/data/mediaKitData";
import { InteractiveBackdropWord } from "@/components/ui/InteractiveBackdropWord";
import { TypewriterText } from "@/components/ui/TypewriterText";
import { asset } from "@/lib/utils";

interface Page01CoverProps {
  lang: Lang;
  onOpenPhoto: (src: string, alt?: string) => void;
}

/**
 * Página 1 — Portada (100% fiel a page_01.png de MEDIA KIT DU.pdf):
 * - Tipografía SF Pro Regular gigante del fondo exacta al PDF (MEDIA arriba en #CBE5FF y
 *   KIT 27 abajo en #ECEFF3 llenando de arriba a abajo detrás de Dubraska).
 * - Cada letra se agranda sutilmente al pasar el cursor (PC) o tocarla (teléfono).
 * - Fotografía 4K recortada con aparición suave editorial; créditos limpios en esquinas inferiores.
 */
export function Page01Cover({ lang, onOpenPhoto }: Page01CoverProps) {
  return (
    <section
      id="portada"
      aria-label="Portada Media Kit Dubraska Soto 2027"
      className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #F5F6F8 0%, #E9F3FE 48%, #CBE6FF 76%, #B2DDFF 100%)",
      }}
    >
      {/* Letras gigantes SF Pro Regular exactas al PDF: llenan toda la altura detrás de Dubraska */}
      <div className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-start px-1 pt-[88px] sm:justify-between sm:px-2 sm:py-0">
        <InteractiveBackdropWord
          letters={["M", "E", "D", "I", "A"]}
          color="#C9E4FE"
          align="between"
          className="leading-[0.8] tracking-[-0.06em]"
          letterClassName="text-[28vw] sm:text-[min(33vw,52svh)] font-normal"
        />

        <div className="-mt-1 flex w-full items-center justify-between sm:mt-0">
          <div className="w-[50%]">
            <InteractiveBackdropWord
              letters={["K", "I", "T"]}
              color="#ECEFF3"
              align="start"
              className="leading-[0.8] tracking-[-0.06em]"
              letterClassName="text-[28vw] sm:text-[min(33vw,52svh)] font-normal"
            />
          </div>
          <div className="w-[46%]">
            <InteractiveBackdropWord
              letters={["2", "7"]}
              color="#ECEFF3"
              align="end"
              className="leading-[0.8] tracking-[-0.06em]"
              letterClassName="text-[28vw] sm:text-[min(33vw,52svh)] font-normal"
            />
          </div>
        </div>
      </div>

      {/* Fotografía central de Dubraska con aparición editorial suave */}
      <motion.div
        initial={{ opacity: 0, y: 34, scale: 0.96, filter: "blur(10px)" }}
        animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
        transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none relative z-20 mx-auto mt-auto flex w-full max-w-[1180px] items-end justify-center pt-28 sm:pt-8"
      >
        <button
          type="button"
          onClick={() => onOpenPhoto("assets/hero/cover_full.jpg", "Dubraska Soto")}
          aria-label="Ver fotografía de portada completa"
          className="pointer-events-auto block cursor-pointer border-0 bg-transparent p-0 focus:outline-none"
        >
          <img
            src={asset("assets/hero/cover_cutout.webp")}
            alt="Dubraska Soto — Media Kit 2027"
            draggable={false}
            className="block h-[66svh] max-h-[940px] w-auto object-contain object-bottom transition-transform duration-700 hover:scale-[1.018] sm:h-[90svh] md:h-[96svh]"
          />
        </button>
      </motion.div>

      {/* Velo inferior sutil en móvil para lectura limpia */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 z-25 h-24 bg-gradient-to-t from-[#B2DDFF]/92 via-[#B2DDFF]/45 to-transparent sm:hidden"
      />

      {/* Créditos editoriales inferiores (Du ahora vive más arriba como en page_01.png) */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 flex items-end justify-between gap-3 px-4 pb-5 sm:px-8 sm:pb-6">
        <div className="max-w-[54%] text-left text-[9.5px] font-semibold uppercase leading-[1.35] tracking-[0.03em] text-[#0A0D12] sm:text-[12.5px]">
          <TypewriterText
            key={`cov-left-${lang}`}
            start
            speed={12}
            delayMs={350}
            showCaret={false}
            segments={[
              { text: "DUBRASKA SOTO\n", className: "font-bold" },
              {
                text: lang === "es" ? "DISEÑADORA DE MODA, MODELO Y MÁS..." : "FASHION DESIGNER, MODEL & MORE...",
                className: "font-medium text-[#0A0D12]/82",
              },
            ]}
          />
        </div>

        <div className="max-w-[44%] text-right text-[9.5px] font-semibold uppercase leading-[1.35] tracking-[0.04em] text-[#0A0D12] sm:text-[12.5px]">
          <TypewriterText
            key={`cov-right-${lang}`}
            start
            speed={12}
            delayMs={480}
            showCaret={false}
            segments={[
              { text: lang === "es" ? "BELLEZA · MODA · LIFESTYLE\n" : "BEAUTY · FASHION · LIFESTYLE\n", className: "font-bold" },
              { text: "MEDIA KIT 2027", className: "font-medium text-[#0A0D12]/82" },
            ]}
          />
        </div>
      </div>
    </section>
  );
}
