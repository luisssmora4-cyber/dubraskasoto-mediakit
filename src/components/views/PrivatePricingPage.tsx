import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, Check, Lock, MessageCircle, ShieldAlert, Sparkles } from "lucide-react";
import { CONTACT, PRICING_ITEMS, type Lang } from "@/data/mediaKitData";
import { PricingPlanTilt } from "@/components/ui/PricingPlanTilt";
import { SheenPillButton } from "@/components/ui/SheenPillButton";
import { asset } from "@/lib/utils";

interface PrivatePricingPageProps {
  lang: Lang;
  unlocked: boolean;
  onBack: () => void;
  onToggleLang: () => void;
}

/**
 * Página privada de Tarifas (`#/tarifas`):
 * - Desbloqueada únicamente con código `2027`.
 * - Fotografía editorial de Dubraska en el fondo con efecto blur para legibilidad impecable.
 * - Tarjetas 3D Tilt (vovalopuh13/pricing-plan-tilt) con acabado Apple Cristal / Glassmorphism.
 * - 10 tarifas reales del brief con botones SheenPillButton negros y mensaje único de WhatsApp por servicio.
 * - Al volver regresa exactamente a Página 8 (Mis precios).
 */
export function PrivatePricingPage({ lang, unlocked, onBack, onToggleLang }: PrivatePricingPageProps) {
  const [privacyShield, setPrivacyShield] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, []);

  useEffect(() => {
    if (!unlocked) return;
    const flash = () => {
      setPrivacyShield(true);
      window.setTimeout(() => setPrivacyShield(false), 1600);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      if (
        e.key === "PrintScreen" ||
        ((e.metaKey || e.ctrlKey) &&
          (k === "p" || k === "s" || k === "c" || (e.shiftKey && ["3", "4", "5", "s"].includes(k))))
      ) {
        e.preventDefault();
        flash();
      }
    };
    const onVis = () => {
      if (document.hidden) setPrivacyShield(true);
      else window.setTimeout(() => setPrivacyShield(false), 280);
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [unlocked]);

  if (!unlocked) {
    return (
      <div className="flex min-h-[100svh] w-full flex-col items-center justify-center bg-[#08131E] px-6 text-center text-white">
        <div className="grid size-16 place-items-center rounded-full border border-white/25 bg-white/10 backdrop-blur-xl">
          <Lock className="size-7 text-[#7DD3FC]" />
        </div>
        <h1 className="mt-5 text-2xl font-bold">
          {lang === "es" ? "Tarifario Privado Protegido" : "Private Protected Rate Card"}
        </h1>
        <p className="mt-2 max-w-[360px] text-sm text-white/70">
          {lang === "es"
            ? "Ingresa tu código de 4 dígitos en la sección de Precios para acceder a las tarifas oficiales."
            : "Enter your 4-digit access code in the Rates section to unlock official pricing."}
        </p>
        <div className="mt-6">
          <SheenPillButton variant="light" size="md" onClick={onBack}>
            <ArrowLeft className="size-4" />
            <span>{lang === "es" ? "Volver al Media Kit" : "Back to Media Kit"}</span>
          </SheenPillButton>
        </div>
      </div>
    );
  }

  return (
    <div
      onContextMenu={(e) => e.preventDefault()}
      onDragStart={(e) => e.preventDefault()}
      className="private-pricing-root no-capture relative min-h-[100svh] w-full overflow-x-clip bg-[#07131E] pb-24 pt-6 text-white sm:pt-8"
    >
      {/* Fondo: foto editorial de Dubraska con efecto blur para lectura cristalina */}
      <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <img
          src={asset("assets/hero/precios_bg.jpg")}
          alt=""
          className="h-full w-full scale-110 object-cover object-center blur-[20px] brightness-[0.42] saturate-[1.08]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(6,18,30,0.58) 0%, rgba(10,24,38,0.44) 48%, rgba(5,14,24,0.72) 100%)",
          }}
        />
      </div>

      {/* Marca de agua discreta */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-10 flex flex-col justify-around overflow-hidden opacity-[0.05] select-none"
      >
        {[0, 1, 2, 3].map((row) => (
          <div
            key={row}
            className="-rotate-12 whitespace-nowrap text-center text-[16px] font-black tracking-[0.38em] text-white"
          >
            CONFIDENCIAL · DUBRASKA SOTO 2027 · CONFIDENCIAL
          </div>
        ))}
      </div>

      <div className="relative z-20 mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-12">
        {/* Barra superior */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <SheenPillButton variant="dark" size="sm" onClick={onBack}>
            <ArrowLeft className="size-4" />
            <span>{lang === "es" ? "Volver donde estaba" : "Back where I was"}</span>
          </SheenPillButton>

          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/12 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#BAE6FD] backdrop-blur-xl">
              <ShieldAlert className="size-3.5 text-[#7DD3FC]" />
              <span>{lang === "es" ? "Acceso Privado" : "Private Access"}</span>
            </span>

            <button
              type="button"
              onClick={onToggleLang}
              className="cursor-pointer rounded-full border border-white/25 bg-white/12 px-3 py-1.5 text-[11px] font-bold text-white backdrop-blur-xl transition hover:bg-white/20"
            >
              {lang === "es" ? "EN" : "ES"}
            </button>
          </div>
        </div>

        {/* Encabezado */}
        <div className="mt-8 text-center sm:mt-10">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/28 bg-white/12 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E0F2FE] backdrop-blur-xl">
            <Sparkles className="size-3.5 text-[#7DD3FC]" />
            <span>Dubraska Soto · 2027</span>
          </span>
          <h1 className="mt-3 m-0 text-[34px] font-bold tracking-[-0.035em] text-white sm:text-[48px]">
            {lang === "es" ? "Tarifario Oficial" : "Official Rate Card"}
          </h1>
          <p className="mx-auto mt-2 max-w-[560px] text-[14px] font-light text-white/80 sm:text-[16px]">
            {lang === "es"
              ? "Inversión real para campañas, producciones, contenido UGC, eventos y alianzas de marca."
              : "Official rates for campaigns, video production, UGC content, events, and brand partnerships."}
          </p>
        </div>

        {/* Grid Apple Cristal con PricingPlanTilt */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {PRICING_ITEMS.map((item, idx) => {
            const copy = item[lang];
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: Math.min(idx * 0.045, 0.45) }}
                className="h-full"
              >
                <PricingPlanTilt featured={item.featured} className="h-full">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] ${
                          item.featured
                            ? "bg-white text-[#0A0D12]"
                            : "border border-white/30 bg-white/12 text-white"
                        }`}
                      >
                        {item.featured && <Sparkles className="size-2.5 text-[#0284C7]" />}
                        <span>{copy.badge}</span>
                      </span>
                      <span className="text-[11px] font-medium text-white/65">(bss€)</span>
                    </div>

                    <h2 className="mt-4 m-0 text-[20px] font-bold leading-snug tracking-[-0.02em] text-white">
                      {copy.title}
                    </h2>

                    <div className="mt-3 flex flex-wrap items-baseline gap-2">
                      {item.priceNum !== undefined ? (
                        <>
                          <span className="text-[36px] font-extrabold leading-none tracking-[-0.03em] text-white">
                            {item.priceNum}
                            {item.priceSuffix ?? "$"}
                          </span>
                          {item.secondaryPriceNum !== undefined && (
                            <span className="text-[20px] font-bold text-[#BAE6FD]">
                              / {item.secondaryPriceNum}
                              {item.priceSuffix ?? "$"}
                            </span>
                          )}
                        </>
                      ) : (
                        <span className="text-[24px] font-bold text-[#BAE6FD]">{copy.priceNote}</span>
                      )}
                    </div>

                    <p className="mt-1.5 m-0 text-[12px] font-medium text-white/75">{copy.priceNote}</p>

                    <ul className="mt-4 mb-0 list-none space-y-2 p-0 text-[13px] text-white/88">
                      {copy.details.map((line) => (
                        <li key={line} className="flex items-start gap-2.5">
                          <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-white/20 text-white">
                            <Check className="size-2.5" strokeWidth={3} />
                          </span>
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Botón SheenPillButton negro con mensaje único de WhatsApp por servicio */}
                  <div className="mt-6 pt-2">
                    <SheenPillButton
                      variant="dark"
                      size="md"
                      className="w-full"
                      href={CONTACT.whatsappUrl(copy.whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle className="size-4" />
                      <span>{copy.ctaLabel}</span>
                      <ArrowUpRight className="size-4" />
                    </SheenPillButton>
                  </div>
                </PricingPlanTilt>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Escudo temporal anti-captura */}
      {privacyShield && (
        <div className="fixed inset-0 z-[130] flex flex-col items-center justify-center bg-[#06121E]/95 px-6 text-center backdrop-blur-2xl">
          <Lock className="size-10 text-[#7DD3FC]" />
          <p className="mt-3 text-base font-bold text-white">
            {lang === "es" ? "Tarifario Confidencial · Dubraska Soto" : "Confidential Rate Card · Dubraska Soto"}
          </p>
        </div>
      )}
    </div>
  );
}
