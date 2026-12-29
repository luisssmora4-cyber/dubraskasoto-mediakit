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
 * Página 1 — Portada (fiel a page_01.png de MEDIA KIT DU.pdf):
 * - Degradado blanco humo (#F5F6F8) -> azul cielo luminoso (#B2DDFF).
 * - Tipografía gigante MEDIA / KIT 27 detrás de Dubraska con efecto globo al pasar el cursor (PC)
 *   o presionar cada letra (teléfono).
 * - Fotografía 4K recortada sin marco ni texto encima, con aparición suave editorial.
 * - Créditos minimalistas en esquinas inferiores.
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
      {/* Letras gigantes interactivas de fondo: MEDIA (arriba) y KIT 27 (abajo) */}
      <div className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-start px-3 pt-[104px] sm:justify-center sm:px-6 sm:pt-8 md:px-10">
        <InteractiveBackdropWord
          letters={["M", "E", "D", "I", "A"]}
          color="#C9E4FE"
          className="leading-[0.82] tracking-[-0.045em]"
          letterClassName="text-[24vw] sm:text-[20vw] lg:text-[18.5vw] font-normal"
        />

        <div className="mt-1 flex w-full items-center justify-between sm:mt-2">
          <div className="w-[46%] sm:w-[44%]">
            <InteractiveBackdropWord
              letters={["K", "I", "T"]}
              color="#ECEFF3"
              className="leading-[0.82] tracking-[-0.045em]"
              letterClassName="text-[24vw] sm:text-[20vw] lg:text-[18.5vw] font-normal"
            />
          </div>
          <div className="w-[38%]">
            <InteractiveBackdropWord
              letters={["2", "7"]}
              color="#ECEFF3"
              className="leading-[0.82] tracking-[-0.045em]"
              letterClassName="text-[24vw] sm:text-[20vw] lg:text-[18.5vw] font-normal"
            />
          </div>
        </div>
      </div>

      {/* Fotografía central de Dubraska con aparición editorial suave */}
      <motion.div
        initial={{ opacity: 0, y: 36, scale: 0.96, filter: "blur(10px)" }}
        animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
        transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none relative z-20 mx-auto mt-auto flex w-full max-w-[1160px] items-end justify-center pt-28 sm:pt-14"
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
            className="block h-[66svh] max-h-[900px] w-auto object-contain object-bottom transition-transform duration-700 hover:scale-[1.018] sm:h-[86svh] md:h-[92svh]"
          />
        </button>
      </motion.div>

      {/* Sutil velo inferior solo en móvil para lectura impecable sobre el top oscuro */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 z-25 h-24 bg-gradient-to-t from-[#B2DDFF]/92 via-[#B2DDFF]/45 to-transparent sm:hidden"
      />

      {/* Créditos editoriales inferiores (fieles a page_01.png) */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 flex items-end justify-between gap-3 px-4 pb-5 sm:px-8 sm:pb-7">
        <div className="max-w-[52%] text-left text-[9.5px] font-semibold uppercase leading-[1.35] tracking-[0.03em] text-[#0A0D12] sm:text-[12.5px]">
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

        <div className="max-w-[46%] pr-[74px] text-right text-[9.5px] font-semibold uppercase leading-[1.35] tracking-[0.04em] text-[#0A0D12] sm:pr-24 sm:text-[12.5px]">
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
