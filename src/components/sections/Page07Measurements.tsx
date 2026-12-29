import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import {
  MEASUREMENTS_LEFT,
  MEASUREMENTS_RIGHT,
  type Lang,
  type MeasurementItem,
} from "@/data/mediaKitData";
import { InteractiveBackdropWord } from "@/components/ui/InteractiveBackdropWord";
import { useInView } from "@/hooks/useInView";
import { asset } from "@/lib/utils";

interface Page07MeasurementsProps {
  lang: Lang;
  onOpenPhoto: (src: string, alt?: string) => void;
}

interface AnimatedStatRowProps {
  item: MeasurementItem;
  lang: Lang;
  seen: boolean;
  delay: number;
}

/**
 * Fila de medida animada por fases exactas:
 * 1) Primero aparece el título pequeño (ej. "Busto:"),
 * 2) Luego la flecha circular corre hacia la derecha,
 * 3) Revelando suavemente el valor real en negrita entre el título y la flecha.
 */
function AnimatedStatItem({ item, lang, seen, delay }: AnimatedStatRowProps) {
  const label = lang === "es" ? item.labelEs : item.labelEn;
  const value = lang === "es" ? item.valueEs : item.valueEn;

  return (
    <div className="flex items-center justify-start py-2">
      <div className="flex items-center gap-2 overflow-visible pr-2">
        {/* 1) Título pequeño aparece primero */}
        <motion.span
          initial={{ opacity: 0, x: -10 }}
          animate={seen ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
          transition={{ duration: 0.42, delay, ease: [0.22, 1, 0.36, 1] }}
          className="shrink-0 text-[15px] font-medium tracking-[-0.015em] text-[#0A0D12]/90 sm:text-[18px]"
        >
          {label}
        </motion.span>

        {/* 3) Dato real se revela progresivamente mientras la flecha corre a la derecha */}
        <motion.span
          initial={{ opacity: 0, maxWidth: 0 }}
          animate={seen ? { opacity: 1, maxWidth: 110 } : { opacity: 0, maxWidth: 0 }}
          transition={{ duration: 0.58, delay: delay + 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="inline-block overflow-hidden whitespace-nowrap text-[16px] font-bold tracking-[-0.02em] text-[#0A0D12] sm:text-[19px]"
        >
          {value}
        </motion.span>

        {/* 2) Flecha circular completa (sin recortes) que aparece junto al título y se desliza a la derecha */}
        <motion.span
          initial={{ opacity: 0, x: -18, scale: 0.82 }}
          animate={seen ? { opacity: 1, x: 2, scale: 1 } : { opacity: 0, x: -18, scale: 0.82 }}
          transition={{ duration: 0.62, delay: delay + 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="grid size-6 shrink-0 place-items-center rounded-full border-[1.5px] border-[#0A0D12]/70 text-[#0A0D12] sm:size-7"
        >
          <ChevronRight className="size-3.5 sm:size-4" strokeWidth={2} />
        </motion.span>
      </div>
    </div>
  );
}

/**
 * Página 7 — Mis medidas (fiel a page_07.png):
 * - Fondo cielo degradado (#B2DDFF -> #DAEBEF) con tipografía SF Pro Regular gigante MEDI / DAS
 *   exacta al PDF detrás de la silueta, con efecto globo al pasar cursor / tocar.
 * - Silueta 4K en silla superpuesta (clic abre foto completa pura).
 * - Esquina superior derecha: las 2 mismas fotos del diseño PDF que se abren puras al tocarlas.
 * - Abajo izquierda y derecha: las 7 medidas reales con animación por fases disparada justo al
 *   entrar la barra en pantalla (título pequeño -> flecha corre a la derecha -> aparece valor).
 */
export function Page07Measurements({ lang, onOpenPhoto }: Page07MeasurementsProps) {
  const [sectionRef, sectionSeen] = useInView<HTMLElement>(0.12);
  const [statsRef, statsSeen] = useInView<HTMLDivElement>(0.35);

  return (
    <section
      ref={sectionRef}
      id="medidas"
      aria-label={lang === "es" ? "Mis medidas" : "My measurements"}
      className="relative flex min-h-[min(96svh,850px)] w-full flex-col justify-between overflow-hidden px-4 pb-8 pt-14 sm:px-8 sm:pb-9 sm:pt-10 lg:px-12"
      style={{
        background: "linear-gradient(180deg, #B2DDFF 0%, #CBE7FB 52%, #DCECEE 100%)",
      }}
    >
      {/* Letras gigantes blancas SF Pro Regular detrás: MEDI / DAS exactas a page_07.png */}
      <div className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-between px-1 py-2 sm:px-3 sm:py-0">
        <div className="w-[82%] sm:w-[78%]">
          <InteractiveBackdropWord
            letters={["M", "E", "D", "I"]}
            color="rgba(255,255,255,0.95)"
            align="start"
            className="leading-[0.8] tracking-[-0.06em]"
            letterClassName="text-[28vw] sm:text-[min(33vw,50svh)] font-normal"
          />
        </div>

        <div className="ml-auto w-[72%] sm:w-[68%]">
          <InteractiveBackdropWord
            letters={["D", "A", "S"]}
            color="rgba(255,255,255,0.95)"
            align="end"
            className="leading-[0.8] tracking-[-0.06em]"
            letterClassName="text-[28vw] sm:text-[min(33vw,50svh)] font-normal"
          />
        </div>
      </div>

      {/* Esquina superior derecha: las 2 mismas fotos de medidas del PDF (al tocar abren foto pura) */}
      <div className="relative z-30 flex justify-end">
        <motion.div
          initial={{ opacity: 0, y: -14, scale: 0.94 }}
          animate={sectionSeen ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center gap-1.5 rounded-[24px] bg-white/45 p-1.5 shadow-[0_14px_34px_rgba(15,23,42,0.12)] backdrop-blur-md"
        >
          <button
            type="button"
            onClick={() => onOpenPhoto("assets/hero/medidas_thumb_1.jpg", "Dubraska Soto — Medidas 1")}
            aria-label="Abrir fotografía de medidas 1"
            className="group relative h-[104px] w-[82px] cursor-pointer overflow-hidden rounded-[18px] border-0 bg-white/80 p-0 focus:outline-none sm:h-[138px] sm:w-[106px]"
          >
            <img
              src={asset("assets/hero/medidas_thumb_1.jpg")}
              alt="Dubraska Soto — Editorial medidas 1"
              loading="lazy"
              draggable={false}
              className="block h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-108"
            />
          </button>

          <button
            type="button"
            onClick={() => onOpenPhoto("assets/hero/medidas_thumb_2.jpg", "Dubraska Soto — Medidas 2")}
            aria-label="Abrir fotografía de medidas 2"
            className="group relative h-[104px] w-[82px] cursor-pointer overflow-hidden rounded-[18px] border-0 bg-white/80 p-0 focus:outline-none sm:h-[138px] sm:w-[106px]"
          >
            <img
              src={asset("assets/hero/medidas_thumb_2.jpg")}
              alt="Dubraska Soto — Editorial medidas 2"
              loading="lazy"
              draggable={false}
              className="block h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-108"
            />
          </button>
        </motion.div>
      </div>

      {/* Silueta central 4K de Dubraska en la silla (fiel a page_07.png) */}
      <motion.div
        initial={{ opacity: 0, x: 26, scale: 0.97 }}
        animate={sectionSeen ? { opacity: 1, x: 0, scale: 1 } : {}}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none relative z-20 mx-auto -my-4 flex w-full max-w-[1320px] items-center justify-center sm:-my-16"
      >
        <button
          type="button"
          onClick={() => onOpenPhoto("assets/hero/chair_full.jpg", "Dubraska Soto — Editorial")}
          aria-label="Ver fotografía completa"
          className="pointer-events-auto block w-full cursor-pointer border-0 bg-transparent p-0 focus:outline-none"
        >
          <img
            src={asset("assets/hero/chair_cutout.webp")}
            alt="Dubraska Soto — Medidas oficiales"
            loading="lazy"
            draggable={false}
            className="mx-auto block max-h-[520px] w-full max-w-[1140px] object-contain drop-shadow-[0_24px_48px_rgba(15,23,42,0.14)] sm:max-h-[600px]"
          />
        </button>
      </motion.div>

      {/* Bloques inferiores de medidas reales con observer dedicado para ver toda la animación en vivo */}
      <div
        ref={statsRef}
        className="relative z-30 mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-6 pt-4 md:grid-cols-2 md:items-end md:justify-between md:gap-12"
      >
        {/* Bloque inferior izquierdo: Busto 84 / Cintura 60 · Altura 1,70 / Cadera 90 */}
        <div className="w-full max-w-[460px]">
          <div className="grid grid-cols-2 gap-x-6 border-b border-[#0A0D12]/35 pb-1">
            <AnimatedStatItem item={MEASUREMENTS_LEFT[0]} lang={lang} seen={statsSeen} delay={0.08} />
            <AnimatedStatItem item={MEASUREMENTS_LEFT[1]} lang={lang} seen={statsSeen} delay={0.24} />
          </div>
          <div className="grid grid-cols-2 gap-x-6 border-b border-[#0A0D12]/35 py-1">
            <AnimatedStatItem item={MEASUREMENTS_LEFT[2]} lang={lang} seen={statsSeen} delay={0.4} />
            <AnimatedStatItem item={MEASUREMENTS_LEFT[3]} lang={lang} seen={statsSeen} delay={0.56} />
          </div>
        </div>

        {/* Bloque inferior derecho: Camisa S / Jean Talla 3 · Zapatos 37 */}
        <div className="w-full max-w-[460px] pr-16 md:ml-auto md:pr-24">
          <div className="grid grid-cols-2 gap-x-6 border-b border-[#0A0D12]/35 pb-1">
            <AnimatedStatItem item={MEASUREMENTS_RIGHT[0]} lang={lang} seen={statsSeen} delay={0.68} />
            <AnimatedStatItem item={MEASUREMENTS_RIGHT[1]} lang={lang} seen={statsSeen} delay={0.82} />
          </div>
          <div className="grid grid-cols-2 gap-x-6 border-b border-[#0A0D12]/35 py-1">
            <AnimatedStatItem item={MEASUREMENTS_RIGHT[2]} lang={lang} seen={statsSeen} delay={0.96} />
          </div>
        </div>
      </div>
    </section>
  );
}
