import { type Lang } from "@/data/mediaKitData";
import { AnimatedWeightText } from "@/components/ui/AnimatedWeightText";
import { TypewriterText } from "@/components/ui/TypewriterText";
import { LogoCloudsSwap } from "@/components/ui/LogoCloudsSwap";
import { useInView } from "@/hooks/useInView";

interface Page06BrandsProps {
  lang: Lang;
  active?: boolean;
}

/**
 * Página 6 — Marcas (fiel a page_06.png):
 * - Izquierda: título "Marcas que confían en mi mirada." con peso variable (como ¿Quién soy?).
 * - Derecha: texto descriptivo escrito rápido con Typewriter.
 * - Abajo: 2 filas de igual cantidad (8 arriba + 8 abajo en PC) con los 34 logos reales en color
 *   (o negro si son monocromos) y efecto blur que adopta dinámicamente el color real de cada marca.
 */
export function Page06Brands({ lang, active = true }: Page06BrandsProps) {
  const [ref, seen] = useInView<HTMLElement>(0.14);

  return (
    <section
      ref={ref}
      id="marcas"
      aria-label={lang === "es" ? "Marcas que confían en mi mirada" : "Brands that trust my vision"}
      className="relative w-full overflow-hidden bg-white py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16">
        {/* Cabecera 2 columnas fiel a page_06.png */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <AnimatedWeightText
              lines={
                lang === "es"
                  ? ["Marcas que", "confían en mi", "mirada."]
                  : ["Brands that", "trust my", "vision."]
              }
              start={seen}
              baseWeight={620}
              thinWeight={160}
              className="text-[44px] tracking-[-0.045em] text-[#0A0D12] sm:text-[60px] lg:text-[70px]"
            />
          </div>

          <div className="lg:col-span-5 lg:pl-8 lg:text-right">
            <p className="m-0 text-[16px] font-light leading-[1.5] tracking-[-0.015em] text-[#0A0D12]/80 sm:text-[19px]">
              <TypewriterText
                key={`brands-desc-${lang}`}
                start={seen}
                speed={7}
                delayMs={120}
                segments={[
                  {
                    text:
                      lang === "es"
                        ? "He trabajado junto a marcas de moda, belleza, medios y estilo de vida, aportando presencia, criterio editorial y estrategia comercial."
                        : "I have partnered with fashion, beauty, media, and lifestyle brands, bringing presence, editorial judgment, and commercial strategy.",
                  },
                ]}
              />
            </p>
          </div>
        </div>

        {/* Nube de logos en 2 filas iguales con blur cromático por marca */}
        <div className="mt-14 sm:mt-20">
          <LogoCloudsSwap active={active && seen} />
        </div>
      </div>
    </section>
  );
}
