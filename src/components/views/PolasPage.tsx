import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { POLAS_PHOTOS, type Lang } from "@/data/mediaKitData";
import { AnimatedWeightText } from "@/components/ui/AnimatedWeightText";
import { SheenPillButton } from "@/components/ui/SheenPillButton";
import { PurePhotoLightbox } from "@/components/ui/PurePhotoLightbox";
import { asset } from "@/lib/utils";

interface PolasPageProps {
  lang: Lang;
  onBack: () => void;
  onToggleLang: () => void;
}

/**
 * Página dedicada Collage de Polas (`#/polas`):
 * - Muestra únicamente las 17 fotografías Polas puras sin marco ni texto encima.
 * - Al volver regresa exactamente al lugar donde estaba el usuario en el Media Kit.
 */
export function PolasPage({ lang, onBack, onToggleLang }: PolasPageProps) {
  const [lbIdx, setLbIdx] = useState<number | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, []);

  return (
    <div
      className="min-h-[100svh] w-full pb-20 pt-6 sm:pt-8"
      style={{
        background: "linear-gradient(180deg, #F5F6F8 0%, #EAF4FF 28%, #FFFFFF 70%, #FFF8F2 100%)",
      }}
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        {/* Cabecera fija */}
        <div className="flex items-center justify-between gap-3">
          <SheenPillButton variant="dark" size="sm" onClick={onBack}>
            <ArrowLeft className="size-4" />
            <span>{lang === "es" ? "Volver donde estaba" : "Back where I was"}</span>
          </SheenPillButton>

          <button
            type="button"
            onClick={onToggleLang}
            className="apple-glass cursor-pointer rounded-full px-3.5 py-2 text-[11.5px] font-bold text-[#0A0D12]"
          >
            {lang === "es" ? "EN" : "ES"}
          </button>
        </div>

        {/* Título limpio */}
        <div className="mt-8 text-center sm:mt-10">
          <AnimatedWeightText
            lines={[lang === "es" ? "Mis Polas" : "My Polas"]}
            start
            baseWeight={700}
            thinWeight={160}
            className="text-[44px] tracking-[-0.045em] text-[#0A0D12] sm:text-[62px]"
          />
          <p className="mt-2 text-[14px] font-light text-[#0A0D12]/62 sm:text-[16px]">
            {lang === "es"
              ? "Digitals en luz natural · Toca cualquier fotografía para verla en calidad completa"
              : "Natural light digitals · Tap any photo to view full resolution"}
          </p>
        </div>

        {/* Collage balanceado 5×3 en PC y 3×5 en móvil (15 Polas puras sin espacios en blanco ni marcos) */}
        <div className="mt-10 grid grid-cols-3 gap-2.5 sm:gap-4 lg:grid-cols-5">
          {POLAS_PHOTOS.map((src, idx) => (
            <motion.button
              key={src}
              type="button"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: Math.min(idx * 0.028, 0.4) }}
              onClick={() => setLbIdx(idx)}
              aria-label={`Pola ${idx + 1}`}
              className="group block aspect-[2/3] w-full cursor-pointer overflow-hidden rounded-[18px] border-0 bg-transparent p-0 focus:outline-none sm:rounded-[20px]"
            >
              <img
                src={asset(src)}
                alt={`Dubraska Soto Pola ${idx + 1}`}
                loading={idx < 5 ? "eager" : "lazy"}
                draggable={false}
                className="block h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </motion.button>
          ))}
        </div>
      </div>

      <PurePhotoLightbox
        src={lbIdx !== null ? POLAS_PHOTOS[lbIdx] : null}
        alt={lbIdx !== null ? `Dubraska Soto Pola ${lbIdx + 1}` : "Dubraska Soto"}
        onClose={() => setLbIdx(null)}
        onPrev={lbIdx !== null ? () => setLbIdx((lbIdx - 1 + POLAS_PHOTOS.length) % POLAS_PHOTOS.length) : undefined}
        onNext={lbIdx !== null ? () => setLbIdx((lbIdx + 1) % POLAS_PHOTOS.length) : undefined}
      />
    </div>
  );
}
