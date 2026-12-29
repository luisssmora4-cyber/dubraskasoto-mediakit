import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft } from "lucide-react";
import { PILLAR_CARDS, type Lang } from "@/data/mediaKitData";
import { TypewriterText } from "@/components/ui/TypewriterText";
import { useInView } from "@/hooks/useInView";
import { asset } from "@/lib/utils";

interface Page03PillarsProps {
  lang: Lang;
  onOpenPhoto: (src: string, alt?: string) => void;
}

/**
 * Página 3 — Quién soy 2 (3 pilares editoriales fieles a page_03.png):
 * - Las 3 fotos entran con efecto blur suave que se limpia para mostrar la foto original 4K.
 * - Al pasar el cursor por la parte inferior (PC) o presionar (teléfono) despliega la información
 *   y la flecha gira hacia ARRIBA.
 * - Regla #3: la info se escribe con efecto Typewriter la PRIMERA vez que se abre esa foto;
 *   si ya se abrió antes, aparece ya escrita de inmediato.
 */
export function Page03Pillars({ lang, onOpenPhoto }: Page03PillarsProps) {
  const [ref, seen] = useInView<HTMLElement>(0.12);
  const [openId, setOpenId] = useState<string | null>(null);
  const [alreadyTyped, setAlreadyTyped] = useState<Record<string, boolean>>({});

  return (
    <section
      ref={ref}
      id="quien-soy-mas"
      aria-label={lang === "es" ? "Más sobre Dubraska Soto" : "More about Dubraska Soto"}
      className="relative w-full bg-white px-4 py-10 sm:px-8 sm:py-14 lg:px-10 lg:py-16"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-4 sm:gap-5 md:grid-cols-3">
        {PILLAR_CARDS.map((card, idx) => {
          const isOpen = openId === card.id;
          const eyebrow = lang === "es" ? card.eyebrowEs : card.eyebrowEn;
          const title = lang === "es" ? card.titleEs : card.titleEn;
          const body = lang === "es" ? card.bodyEs : card.bodyEn;
          const typedKey = `${card.id}-${lang}`;
          const wasTyped = Boolean(alreadyTyped[typedKey]);

          return (
            <motion.article
              key={card.id}
              initial={{ opacity: 0, filter: "blur(20px)", scale: 1.04 }}
              animate={seen ? { opacity: 1, filter: "blur(0px)", scale: 1 } : {}}
              transition={{ duration: 0.9, delay: idx * 0.12, ease: [0.22, 1, 0.36, 1] }}
              onMouseLeave={() => {
                if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
                  setOpenId((cur) => (cur === card.id ? null : cur));
                }
              }}
              className="group relative aspect-[3/4.05] w-full overflow-hidden rounded-[26px] bg-[#16181D] shadow-[0_18px_46px_rgba(15,23,42,0.1)]"
            >
              {/* Fotografía 4K limpia sin marco */}
              <img
                src={asset(card.photo)}
                alt={title}
                loading="lazy"
                draggable={false}
                onClick={() => onOpenPhoto(card.photo, title)}
                className="block h-full w-full cursor-pointer object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                style={{ objectPosition: card.objectPos ?? "50% 20%" }}
              />

              {/* Gradiente oscuro elegante inferior */}
              <div
                aria-hidden
                className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
                  isOpen
                    ? "bg-gradient-to-t from-black/88 via-black/58 to-black/10"
                    : "bg-gradient-to-t from-black/72 via-black/16 to-transparent"
                }`}
              />

              {/* Zona interactiva inferior: PC hover abajo / teléfono tap */}
              <div
                onMouseEnter={() => {
                  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
                    setOpenId(card.id);
                  }
                }}
                onClick={() => setOpenId((cur) => (cur === card.id ? null : card.id))}
                role="button"
                tabIndex={0}
                aria-expanded={isOpen}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setOpenId((cur) => (cur === card.id ? null : card.id));
                  }
                }}
                className="absolute inset-x-0 bottom-0 z-20 flex min-h-[42%] cursor-pointer flex-col justify-end p-5 text-white focus:outline-none sm:p-7"
              >
                <div className="flex items-end justify-between gap-3">
                  <div>
                    <p className="m-0 text-[12px] font-light tracking-[0.01em] text-white/80 sm:text-[13px]">
                      {eyebrow}
                    </p>
                    <h3 className="mt-0.5 m-0 text-[24px] font-bold leading-tight tracking-[-0.025em] text-white sm:text-[28px]">
                      {title}
                    </h3>
                  </div>

                  {/* Flecha circular mirando hacia ARRIBA cuando se muestra la info */}
                  <span
                    className="grid size-10 shrink-0 place-items-center rounded-full border border-white/75 bg-black/25 text-white backdrop-blur-md transition-transform duration-300 ease-out"
                    style={{
                      transform: isOpen ? "rotate(90deg)" : "rotate(0deg)",
                    }}
                  >
                    <ChevronLeft className="size-5" strokeWidth={2} />
                  </span>
                </div>

                {/* Párrafo desplegable: escribe la 1.ª vez, luego ya aparece escrito */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="drawer-body"
                      initial={{ height: 0, opacity: 0, marginTop: 0 }}
                      animate={{ height: "auto", opacity: 1, marginTop: 14 }}
                      exit={{ height: 0, opacity: 0, marginTop: 0 }}
                      transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="rounded-2xl border border-white/18 bg-white/10 p-3.5 text-[12.5px] leading-[1.48] text-white/92 backdrop-blur-md sm:text-[13.5px]">
                        {wasTyped ? (
                          <span>{body}</span>
                        ) : (
                          <TypewriterText
                            key={typedKey}
                            start
                            speed={3.6}
                            delayMs={40}
                            showCaret={false}
                            segments={[{ text: body }]}
                            onDone={() =>
                              setAlreadyTyped((prev) => ({ ...prev, [typedKey]: true }))
                            }
                          />
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
