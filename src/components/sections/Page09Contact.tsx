import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, Instagram, Link2, Mail, MessageCircle } from "lucide-react";
import { CONTACT, CONTACT_CARDS, type Lang } from "@/data/mediaKitData";
import { AnimatedWeightText } from "@/components/ui/AnimatedWeightText";
import { TypewriterText } from "@/components/ui/TypewriterText";
import { SheenPillButton } from "@/components/ui/SheenPillButton";
import { useInView } from "@/hooks/useInView";
import { asset } from "@/lib/utils";

interface Page09ContactProps {
  lang: Lang;
  onOpenPhoto: (src: string, alt?: string) => void;
}

function TikTokIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
    </svg>
  );
}

/**
 * Página 9 — Contáctame (fiel a page_09.png):
 * - Izquierda: 4 tarjetas de fotos CUADRADAS en reposo; al pasar el cursor en PC o presionar
 *   en teléfono, la tarjeta se abre verticalmente mostrando su título + frase + flecha (como
 *   "Profesionalismo" en page_09.png) y al sacar el cursor (o volver a tocar) se cierra a cuadrado.
 * - Derecha: tarjeta Apple gris claro (#F3F4F6) con título peso variable, frase Typewriter,
 *   botones interactivos BLANCOS estilo SheenPillButton ("Mail me" con correo predeterminado +
 *   "Promo WhatsApp" con ícono link para pedir promo por WhatsApp) y dock inferior con Gmail,
 *   Instagram, WhatsApp y TikTok.
 */
export function Page09Contact({ lang, onOpenPhoto }: Page09ContactProps) {
  const [ref, seen] = useInView<HTMLElement>(0.12);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const mailHref = CONTACT.mailtoUrl(
    lang === "es"
      ? "Propuesta de campaña — Media Kit Dubraska Soto 2027"
      : "Campaign Inquiry — Dubraska Soto 2027 Media Kit",
    lang === "es"
      ? "Hola Dubraska,\n\nVi tu Media Kit 2027 y me gustaría conversar contigo sobre una próxima campaña / producción para nuestra marca.\n\nDetalles del proyecto:\n- Marca:\n- Tipo de contenido:\n- Fecha tentativa:\n\n¡Quedo atento(a)!"
      : "Hi Dubraska,\n\nI just viewed your 2027 Media Kit and would love to discuss an upcoming campaign for our brand.\n\nProject details:\n- Brand:\n- Content type:\n- Target date:\n\nLooking forward to connecting!",
  );

  const promoWaHref = CONTACT.whatsappUrl(
    lang === "es"
      ? "¡Hola Dubraska! ✨ Vengo desde el botón de promoción de tu Media Kit 2027 y me gustaría consultar las promos vigentes para campañas y contenido con mi marca."
      : "Hi Dubraska! ✨ I'm reaching out from the promo link in your 2027 Media Kit and would love to hear about your current campaign promotions for our brand.",
  );

  const directWaHref = CONTACT.whatsappUrl(
    lang === "es"
      ? "Hola Dubraska, vi tu Media Kit 2027 y me gustaría conversar para trabajar juntos."
      : "Hi Dubraska, I saw your 2027 Media Kit and would love to work together.",
  );

  return (
    <section
      ref={ref}
      id="contacto"
      aria-label={lang === "es" ? "Contáctame" : "Contact me"}
      className="relative w-full overflow-hidden bg-white px-4 py-12 sm:px-8 sm:py-16 lg:px-10"
    >
      <div className="mx-auto grid max-w-[1460px] grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
        {/* LADO IZQUIERDO: 2 columnas verticales de altura fija (fiel a page_09.png).
            En reposo son 4 cuadros iguales (50%/50%); al expandir una tarjeta, su pareja vertical
            se comprime suavemente sin crear NINGÚN espacio en blanco ni agrandar la página. */}
        <div
          className="grid h-[470px] grid-cols-2 gap-3.5 sm:h-[640px] sm:gap-4 lg:col-span-7 lg:h-[740px]"
          onMouseLeave={() => {
            if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
              setExpandedId(null);
            }
          }}
        >
          {[
            [CONTACT_CARDS[0], CONTACT_CARDS[3]], // Columna 1: Profesionalismo (arriba) + Resultados Reales (abajo)
            [CONTACT_CARDS[1], CONTACT_CARDS[2]], // Columna 2: Criterio Estético (arriba) + Presencia Editorial (abajo)
          ].map((columnCards, colIdx) => (
            <div key={colIdx} className="flex h-full min-h-0 flex-col gap-3.5 sm:gap-4">
              {columnCards.map((card) => {
                const isExpanded = expandedId === card.id;
                const siblingExpanded = columnCards.some((c) => c.id !== card.id && c.id === expandedId);
                const title = lang === "es" ? card.titleEs : card.titleEn;
                const desc = lang === "es" ? card.descEs : card.descEn;

                return (
                  <div
                    key={card.id}
                    onMouseEnter={() => {
                      if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
                        setExpandedId(card.id);
                      }
                    }}
                    onMouseLeave={() => {
                      if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
                        setExpandedId((cur) => (cur === card.id ? null : cur));
                      }
                    }}
                    onClick={() => setExpandedId((cur) => (cur === card.id ? null : card.id))}
                    role="button"
                    tabIndex={0}
                    aria-expanded={isExpanded}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setExpandedId((cur) => (cur === card.id ? null : card.id));
                      }
                    }}
                    style={{
                      flexGrow: isExpanded ? 4.4 : 1,
                      flexBasis: 0,
                      transition: "flex-grow 520ms cubic-bezier(0.22, 1, 0.36, 1)",
                    }}
                    className="group relative min-h-0 w-full cursor-pointer overflow-hidden rounded-[26px] bg-[#16191F] shadow-[0_16px_40px_rgba(15,23,42,0.1)] focus:outline-none"
                  >
                    <img
                      src={asset(card.photo)}
                      alt={title}
                      loading="lazy"
                      draggable={false}
                      onDoubleClick={(e) => {
                        e.stopPropagation();
                        onOpenPhoto(card.photo, title);
                      }}
                      className={`block h-full w-full object-cover transition-transform duration-700 ease-out ${
                        siblingExpanded ? "scale-[1.02] brightness-95" : "group-hover:scale-[1.03]"
                      }`}
                      style={{ objectPosition: card.objectPos ?? "50% 18%" }}
                    />

                    {/* Info desplegable solo cuando está expandida (idéntica a "Profesionalismo" en page_09.png) */}
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          key="card-info"
                          initial={{ opacity: 0, y: 18 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 14 }}
                          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                          className="absolute inset-x-0 bottom-0 z-20 flex items-end justify-between gap-2 bg-gradient-to-t from-black/88 via-black/52 to-transparent p-4 pt-14 text-white sm:p-5"
                        >
                          <div className="min-w-0">
                            <h3 className="m-0 text-[18px] font-bold leading-tight tracking-[-0.02em] text-white sm:text-[22px]">
                              {title}
                            </h3>
                            <p className="mt-1 m-0 text-[11px] font-light leading-[1.35] text-white/85 sm:text-[12.5px]">
                              {desc}
                            </p>
                          </div>

                          <button
                            type="button"
                            aria-label={`Ver fotografía ${title}`}
                            onClick={(e) => {
                              e.stopPropagation();
                              onOpenPhoto(card.photo, title);
                            }}
                            className="grid size-8 shrink-0 cursor-pointer place-items-center rounded-full border border-white/75 bg-black/25 text-white backdrop-blur-md transition hover:bg-white hover:text-[#0A0D12] sm:size-9"
                          >
                            <ChevronLeft className="size-4" strokeWidth={2} />
                          </button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          ))}
        </div>

        {/* LADO DERECHO: Tarjeta Apple gris claro con título, botones blancos SheenPill y dock social */}
        <div className="flex flex-col items-center justify-center rounded-[28px] bg-[#F3F4F6] px-6 py-12 text-center sm:px-10 sm:py-16 lg:col-span-5">
          <AnimatedWeightText
            lines={
              lang === "es"
                ? ["Tu próxima", "campaña", "empieza aquí."]
                : ["Your next", "campaign", "starts here."]
            }
            start={seen}
            baseWeight={640}
            thinWeight={160}
            className="text-center text-[42px] tracking-[-0.045em] text-[#0A0D12] sm:text-[54px] xl:text-[60px]"
          />

          <p className="mt-5 max-w-[360px] text-[15.5px] font-light leading-[1.46] text-[#0A0D12]/78 sm:text-[18px]">
            <TypewriterText
              key={`contact-sub-${lang}`}
              start={seen}
              speed={8}
              delayMs={120}
              segments={[
                {
                  text:
                    lang === "es"
                      ? "Trabajemos juntos para crear contenido con intención y presencia."
                      : "Let's work together to create content with intention and presence.",
                },
              ]}
            />
          </p>

          {/* Dos botones interactivos BLANCOS estilo SheenPill (Email predeterminado + Promo WhatsApp) */}
          <div className="mt-10 grid w-full max-w-[430px] grid-cols-1 gap-3 sm:grid-cols-2">
            <SheenPillButton
              variant="light"
              size="md"
              href={mailHref}
              className="w-full !justify-start !px-3.5 !py-3 text-left"
            >
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#F1F5F9] text-[#0A0D12] shadow-inner">
                <Mail className="size-4" strokeWidth={2} />
              </span>
              <span className="min-w-0 leading-tight">
                <span className="block text-[12.5px] font-semibold text-[#0A0D12]">
                  {lang === "es" ? "Escríbeme" : "Mail me"}
                </span>
                <span className="block truncate text-[10.5px] font-normal text-[#0A0D12]/52">
                  {CONTACT.email}
                </span>
              </span>
            </SheenPillButton>

            <SheenPillButton
              variant="light"
              size="md"
              href={promoWaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full !justify-start !px-3.5 !py-3 text-left"
            >
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#F1F5F9] text-[#0A0D12] shadow-inner">
                <Link2 className="size-4" strokeWidth={2} />
              </span>
              <span className="min-w-0 leading-tight">
                <span className="block text-[12.5px] font-semibold text-[#0A0D12]">
                  {lang === "es" ? "Solicitar promo" : "Get a promo"}
                </span>
                <span className="block truncate text-[10.5px] font-normal text-[#0A0D12]/52">
                  {lang === "es" ? "WhatsApp directo" : "Direct WhatsApp"}
                </span>
              </span>
            </SheenPillButton>
          </div>

          {/* Dock blanco cristal inferior con las 4 redes: Gmail, Instagram, WhatsApp y TikTok */}
          <div className="du-sheen-pill-light mt-5 inline-flex items-center gap-3.5 rounded-full px-5 py-3 sm:gap-5 sm:px-7">
            <a
              href={mailHref}
              aria-label="Gmail Dubraska Soto"
              title="Gmail"
              className="grid size-12 place-items-center rounded-full bg-white text-[#EA4335] shadow-[0_6px_18px_rgba(234,67,53,0.18)] transition hover:-translate-y-1 hover:scale-110 active:scale-95"
            >
              <Mail className="size-5" strokeWidth={2.1} />
            </a>

            <a
              href={CONTACT.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram @dubraskaso"
              title="Instagram @dubraskaso"
              className="grid size-12 place-items-center rounded-full bg-white text-[#E1306C] shadow-[0_6px_18px_rgba(225,48,108,0.2)] transition hover:-translate-y-1 hover:scale-110 active:scale-95"
            >
              <Instagram className="size-5" strokeWidth={2.1} />
            </a>

            <a
              href={directWaHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp Dubraska Soto"
              title="WhatsApp +58 414-0178906"
              className="grid size-12 place-items-center rounded-full bg-white text-[#25D366] shadow-[0_6px_18px_rgba(37,211,102,0.22)] transition hover:-translate-y-1 hover:scale-110 active:scale-95"
            >
              <MessageCircle className="size-5" strokeWidth={2.1} />
            </a>

            <a
              href={CONTACT.tiktokUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok @dubraskaso"
              title="TikTok @dubraskaso"
              className="grid size-12 place-items-center rounded-full bg-white text-[#0A0D12] shadow-[0_6px_18px_rgba(10,13,18,0.16)] transition hover:-translate-y-1 hover:scale-110 active:scale-95"
            >
              <TikTokIcon className="size-5" />
            </a>
          </div>

          {/* Sello editorial discreto COEV Design */}
          <div className="mt-10 flex items-center justify-center gap-2 opacity-50">
            <img
              src={asset("assets/coev_dark.png")}
              alt="COEV Design"
              className="h-4 w-auto object-contain"
            />
            <span className="text-[10.5px] font-medium tracking-[0.14em] uppercase text-[#0A0D12]/70">
              MEDIA KIT 2027 · COEV DESIGN
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
