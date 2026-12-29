import { ChevronRight, MessageCircle } from "lucide-react";
import { ARC_GALLERY_PHOTOS, CONTACT, type Lang } from "@/data/mediaKitData";
import { AnimatedWeightText } from "@/components/ui/AnimatedWeightText";
import { SheenPillButton } from "@/components/ui/SheenPillButton";
import { ArcFlowCarousel } from "@/components/ui/ArcFlowCarousel";
import { useInView } from "@/hooks/useInView";

interface Page05ArcGalleryProps {
  lang: Lang;
  active?: boolean;
  onOpenPhoto: (src: string, alt?: string) => void;
}

/**
 * Página 5 — Mi contenido 2 (fiel a page_05.png):
 * - Título con el mismo efecto interactivo de peso variable (AnimatedWeightText) que las demás páginas.
 * - Botón SheenPillButton negro "Contáctame" + WhatsApp verde.
 * - ArcFlowCarousel fluido sin temblor con 10 sesiones 100% distintas, cuadros más grandes y cercanos.
 */
export function Page05ArcGallery({ lang, active = true, onOpenPhoto }: Page05ArcGalleryProps) {
  const [ref, seen] = useInView<HTMLElement>(0.12);

  const waHref = CONTACT.whatsappUrl(
    lang === "es"
      ? "¡Hola Dubraska! ✨ Acabo de ver tu Media Kit 2027 y me encantó tu estilo y dirección visual. Vamos a trabajar juntos en nuestra próxima campaña, ¿podemos conversar disponibilidad y detalles?"
      : "Hi Dubraska! ✨ I just reviewed your 2027 Media Kit and loved your editorial vision. Let's work together on our upcoming campaign—could we discuss your availability and details?",
  );

  return (
    <section
      ref={ref}
      id="galeria-arco"
      aria-label={lang === "es" ? "Galería editorial" : "Editorial gallery"}
      className="relative w-full overflow-hidden pt-16 sm:pt-24"
      style={{
        background: "linear-gradient(180deg, #FFF4E9 0%, #FFF8F2 55%, #FFF5EC 100%)",
      }}
    >
      {/* Cabecera: título con el mismo efecto variable que las demás páginas + botón Contáctame */}
      <div className="mx-auto max-w-[960px] px-5 text-center">
        <AnimatedWeightText
          lines={
            lang === "es"
              ? ["Cada imagen cuenta una historia.", "Hagamos que sea la tuya."]
              : ["Every image tells a story.", "Let's make it yours."]
          }
          start={seen}
          baseWeight={640}
          thinWeight={160}
          className="text-center text-[30px] tracking-[-0.038em] text-[#0A0D12] sm:text-[46px] lg:text-[54px]"
        />

        <div className="mt-6 flex items-center justify-center gap-2 sm:mt-8">
          <SheenPillButton variant="dark" size="md" href={waHref} target="_blank" rel="noopener noreferrer">
            <span>{lang === "es" ? "Contáctame" : "Contact me"}</span>
            <ChevronRight className="size-4" strokeWidth={2.2} />
          </SheenPillButton>

          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp Dubraska Soto"
            className="grid size-10 place-items-center rounded-[14px] bg-[#25D366] text-white shadow-[0_8px_20px_rgba(37,211,102,0.34)] transition hover:scale-106 active:scale-94"
          >
            <MessageCircle className="size-5 fill-white/15" strokeWidth={2.1} />
          </a>
        </div>
      </div>

      {/* Carrusel Arc Flow ultra fluido sin temblor con 10 sesiones distintas (fiel a page_05.png) */}
      <div className="mt-6 w-full sm:mt-8">
        <ArcFlowCarousel
          photos={ARC_GALLERY_PHOTOS}
          active={active}
          onSelectPhoto={(src, idx) => onOpenPhoto(src, `Dubraska Soto ${idx + 1}`)}
        />
      </div>
    </section>
  );
}
