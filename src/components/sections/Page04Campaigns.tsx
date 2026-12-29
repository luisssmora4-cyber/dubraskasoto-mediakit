import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, ChevronRight, Instagram } from "lucide-react";
import {
  CAMPAIGN_CATEGORIES,
  CAMPAIGN_SHOOTS,
  type CampaignCategoryId,
  type Lang,
} from "@/data/mediaKitData";
import { AnimatedWeightText } from "@/components/ui/AnimatedWeightText";
import { SheenPillButton } from "@/components/ui/SheenPillButton";
import { useInView } from "@/hooks/useInView";
import { asset } from "@/lib/utils";

interface Page04CampaignsProps {
  lang: Lang;
  onOpenPhoto: (src: string, alt?: string) => void;
}

/**
 * Página 4 — Contenido Creativo de Marcas (fiel a page_04.png):
 * - Izquierda (degradado azul cielo -> blanco):
 *   · Filtros interactivos reales arriba (Campañas, UGC & Reels, Belleza, Eventos & TV).
 *   · Título "Contenido Creativo De marcas" con efecto de peso variable (como ¿Quién soy?).
 *   · Lista rotativa inferior (foto pequeña + frase + flecha): al tocar la foto o flecha
 *     se abre en grande a la derecha; al avanzar la lista, la primera pasa al último lugar.
 * - Derecha:
 *   · Fotografía grande seleccionada (clic abre foto completa pura).
 *   · Miniaturas abajo de fotos de la MISMA sesión: muestra 2 abajo; si hay más de 2 aparece
 *     "ver más" para desplegarlas/alternarlas; si solo hay 2 se queda sin "ver más".
 *   · Botón de Instagram abajo a la derecha SOLO si la producción está en su Instagram.
 */
export function Page04Campaigns({ lang, onOpenPhoto }: Page04CampaignsProps) {
  const [ref, seen] = useInView<HTMLElement>(0.12);
  const [activeCategory, setActiveCategory] = useState<CampaignCategoryId | "all">("all");
  const [orderIds, setOrderIds] = useState<string[]>(() => CAMPAIGN_SHOOTS.map((s) => s.id));
  const [selectedId, setSelectedId] = useState<string>(CAMPAIGN_SHOOTS[0].id);
  const [activePhotoIdx, setActivePhotoIdx] = useState<number>(0);
  const [showAllThumbs, setShowAllThumbs] = useState<boolean>(false);

  const orderedShoots = useMemo(() => {
    const byId = new Map(CAMPAIGN_SHOOTS.map((s) => [s.id, s]));
    const full = orderIds.map((id) => byId.get(id)!).filter(Boolean);
    if (activeCategory === "all") return full;
    const filtered = full.filter((s) => s.category === activeCategory);
    return filtered.length > 0 ? filtered : full;
  }, [orderIds, activeCategory]);

  const currentShoot = useMemo(
    () => CAMPAIGN_SHOOTS.find((s) => s.id === selectedId) ?? orderedShoots[0],
    [selectedId, orderedShoots],
  );

  const handleSelectShoot = (id: string) => {
    setSelectedId(id);
    setActivePhotoIdx(0);
    setShowAllThumbs(false);
  };

  const handleSelectCategory = (catId: CampaignCategoryId) => {
    if (activeCategory === catId) {
      setActiveCategory("all");
      return;
    }
    setActiveCategory(catId);
    const firstMatch = CAMPAIGN_SHOOTS.find((s) => s.category === catId);
    if (firstMatch) {
      setSelectedId(firstMatch.id);
      setActivePhotoIdx(0);
      setShowAllThumbs(false);
    }
  };

  // Rotar lista hacia abajo: el primero pasa al último lugar y se selecciona el nuevo primero
  const handleRotateList = () => {
    setOrderIds((prev) => {
      if (prev.length <= 1) return prev;
      const [first, ...rest] = prev;
      const next = [...rest, first];
      const nextSelected =
        activeCategory === "all"
          ? next[0]
          : next.find((id) => CAMPAIGN_SHOOTS.find((s) => s.id === id)?.category === activeCategory) ?? next[0];
      setSelectedId(nextSelected);
      setActivePhotoIdx(0);
      setShowAllThumbs(false);
      return next;
    });
  };

  const visibleList = orderedShoots.slice(0, 3);
  const currentMainPhoto = currentShoot.photos[activePhotoIdx] ?? currentShoot.photos[0];
  const hasMoreThanTwo = currentShoot.photos.length > 2;
  const visibleThumbs = showAllThumbs ? currentShoot.photos : currentShoot.photos.slice(0, 2);

  return (
    <section
      ref={ref}
      id="contenido"
      aria-label={lang === "es" ? "Contenido Creativo de Marcas" : "Creative Brand Content"}
      className="relative w-full overflow-hidden bg-white"
    >
      <div className="mx-auto grid min-h-[min(92svh,880px)] max-w-[1600px] grid-cols-1 lg:grid-cols-12">
        {/* LADO IZQUIERDO: degradado azul cielo -> blanco + filtros + título + lista rotativa */}
        <div
          className="flex flex-col justify-between px-6 pb-10 pt-20 sm:px-10 sm:pb-12 sm:pt-24 lg:col-span-5 lg:px-12 lg:pb-14 lg:pt-24"
          style={{
            background: "linear-gradient(180deg, #B2DDFF 0%, #D9EEFF 52%, #FFFFFF 100%)",
          }}
        >
          {/* Botones interactivos superiores por categoría real */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
            {CAMPAIGN_CATEGORIES.map((cat) => {
              const isAct = activeCategory === cat.id || (activeCategory === "all" && currentShoot.category === cat.id);
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleSelectCategory(cat.id)}
                  className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-3.5 py-1.5 text-[12.5px] transition-all ${
                    isAct
                      ? "border border-white/90 bg-white/92 font-semibold text-[#0A0D12] shadow-[0_6px_18px_rgba(15,23,42,0.08)]"
                      : "border border-transparent bg-transparent font-light text-[#0A0D12]/62 hover:bg-white/45 hover:text-[#0A0D12]"
                  }`}
                >
                  <span>{lang === "es" ? cat.labelEs : cat.labelEn}</span>
                  {isAct && <ChevronDown className="size-3.5 opacity-70" />}
                </button>
              );
            })}
          </div>

          {/* Título principal con peso variable (igual a ¿Quién soy?) */}
          <div className="my-8 lg:my-10">
            <AnimatedWeightText
              lines={
                lang === "es"
                  ? ["Contenido", "Creativo", "De marcas"]
                  : ["Creative", "Content", "For brands"]
              }
              start={seen}
              baseWeight={620}
              thinWeight={160}
              className="text-[46px] tracking-[-0.045em] text-[#0A0D12] sm:text-[58px] xl:text-[68px]"
            />
          </div>

          {/* Lista inferior izquierda: foto pequeña + frase + flecha + rotación cíclica */}
          <div className="w-full">
            <div className="divide-y divide-[#0A0D12]/22 border-b border-[#0A0D12]/22">
              {visibleList.map((shoot) => {
                const isSelected = shoot.id === currentShoot.id;
                const prefix = lang === "es" ? shoot.prefixEs : shoot.prefixEn;
                const title = lang === "es" ? shoot.titleEs : shoot.titleEn;
                return (
                  <button
                    key={shoot.id}
                    type="button"
                    onClick={() => handleSelectShoot(shoot.id)}
                    className={`group flex w-full cursor-pointer items-center justify-between gap-3 py-3 text-left transition-colors ${
                      isSelected ? "opacity-100" : "opacity-70 hover:opacity-100"
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-3.5">
                      <div
                        className={`h-[48px] w-[72px] shrink-0 overflow-hidden rounded-[18px] transition-transform duration-300 group-hover:scale-105 ${
                          isSelected ? "ring-2 ring-[#0A0D12] ring-offset-2" : ""
                        }`}
                      >
                        <img
                          src={asset(shoot.photos[0])}
                          alt={title}
                          loading="lazy"
                          draggable={false}
                          className="block h-full w-full object-cover object-top"
                        />
                      </div>

                      <div className="truncate text-[14.5px] tracking-[-0.015em] text-[#0A0D12] sm:text-[16px]">
                        <span className="font-normal text-[#0A0D12]/80">{prefix} </span>
                        <strong className="font-bold">{title}</strong>
                      </div>
                    </div>

                    <span
                      className={`grid size-8 shrink-0 place-items-center rounded-full border transition-all duration-200 ${
                        isSelected
                          ? "border-[#0A0D12] bg-[#0A0D12] text-white"
                          : "border-[#0A0D12]/45 text-[#0A0D12] group-hover:border-[#0A0D12] group-hover:bg-[#0A0D12] group-hover:text-white"
                      }`}
                    >
                      <ChevronRight className="size-4" strokeWidth={2.2} />
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Control para rotar opciones (la primera pasa al último lugar) */}
            {orderedShoots.length > 3 && (
              <div className="mt-4 flex items-center justify-between">
                <span className="text-[11.5px] font-medium text-[#0A0D12]/48">
                  {orderedShoots.length} {lang === "es" ? "producciones disponibles" : "productions available"}
                </span>
                <SheenPillButton variant="dark" size="sm" onClick={handleRotateList}>
                  <span>{lang === "es" ? "Siguiente producción" : "Next production"}</span>
                  <ChevronDown className="size-3.5" />
                </SheenPillButton>
              </div>
            )}
          </div>
        </div>

        {/* LADO DERECHO: Fotografía grande seleccionada + miniaturas de la misma sesión + botón Instagram condicional */}
        <div className="relative min-h-[540px] bg-white lg:col-span-7 lg:min-h-full">
          <div className="relative h-full w-full overflow-hidden lg:rounded-l-[32px]">
            <AnimatePresence mode="wait">
              <motion.img
                key={currentMainPhoto}
                src={asset(currentMainPhoto)}
                alt={lang === "es" ? currentShoot.titleEs : currentShoot.titleEn}
                initial={{ opacity: 0.25, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.25 }}
                transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                onClick={() =>
                  onOpenPhoto(
                    currentMainPhoto,
                    lang === "es" ? currentShoot.titleEs : currentShoot.titleEn,
                  )
                }
                draggable={false}
                className="block h-[560px] w-full cursor-pointer object-cover object-top sm:h-[680px] lg:h-full lg:max-h-[900px]"
              />
            </AnimatePresence>

            {/* Controles inferiores sobre la foto: miniaturas de la misma carpeta + "ver más" + Instagram condicional */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex flex-wrap items-end justify-between gap-3 bg-gradient-to-t from-black/55 via-black/15 to-transparent p-5 sm:p-7">
              {/* Abajo izquierda: 2 miniaturas de la misma sesión + "ver más" si tiene más de 2 */}
              <div className="pointer-events-auto flex flex-wrap items-center gap-2.5">
                <div className="flex flex-wrap items-center gap-1.5 rounded-[22px] bg-black/35 p-1.5 backdrop-blur-md">
                  {visibleThumbs.map((photoSrc, idx) => {
                    const isAct = idx === activePhotoIdx;
                    return (
                      <button
                        key={photoSrc}
                        type="button"
                        onClick={() => setActivePhotoIdx(idx)}
                        aria-label={`Ver foto ${idx + 1} de la sesión`}
                        className={`relative h-[62px] w-[62px] cursor-pointer overflow-hidden rounded-[16px] border-0 p-0 transition-all duration-200 sm:h-[72px] sm:w-[72px] ${
                          isAct
                            ? "scale-104 ring-2 ring-white"
                            : "opacity-80 hover:scale-104 hover:opacity-100"
                        }`}
                      >
                        <img
                          src={asset(photoSrc)}
                          alt=""
                          loading="lazy"
                          draggable={false}
                          className="block h-full w-full object-cover object-top"
                        />
                      </button>
                    );
                  })}
                </div>

                {hasMoreThanTwo && (
                  <button
                    type="button"
                    onClick={() => setShowAllThumbs((v) => !v)}
                    className="cursor-pointer rounded-full border border-white/35 bg-black/45 px-3.5 py-2 text-[12px] font-semibold text-white backdrop-blur-md transition hover:bg-black/75 active:scale-95"
                  >
                    {showAllThumbs
                      ? lang === "es"
                        ? "ver menos"
                        : "show less"
                      : lang === "es"
                        ? "ver más"
                        : "see more"}
                  </button>
                )}
              </div>

              {/* Abajo derecha: botón de Instagram SOLO si esta producción está en su Instagram */}
              {currentShoot.instagramUrl && (
                <a
                  href={currentShoot.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={lang === "es" ? "Ver publicación en Instagram" : "View post on Instagram"}
                  className="pointer-events-auto mr-[74px] inline-flex items-center gap-1.5 rounded-full border border-white/55 bg-black/42 px-3 py-2 text-white backdrop-blur-md transition hover:scale-105 hover:bg-black/75 active:scale-95 sm:mr-24"
                >
                  <span className="grid size-6 place-items-center rounded-full border border-white/75">
                    <ChevronRight className="size-3.5" strokeWidth={2.3} />
                  </span>
                  <Instagram className="size-5" strokeWidth={1.9} />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
