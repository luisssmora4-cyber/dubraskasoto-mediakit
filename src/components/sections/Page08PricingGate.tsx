import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronRight, KeyRound, X } from "lucide-react";
import { ACCESS_CODE, CONTACT, type Lang } from "@/data/mediaKitData";
import { AnimatedWeightText } from "@/components/ui/AnimatedWeightText";
import { TypewriterText } from "@/components/ui/TypewriterText";
import { useInView } from "@/hooks/useInView";
import { asset } from "@/lib/utils";

interface Page08PricingGateProps {
  lang: Lang;
  onUnlockPricing: () => void;
  onOpenPhoto: (src: string, alt?: string) => void;
}

/**
 * Página 8 — Mis precios (fiel a page_08.png):
 * - Izquierda:
 *   · Título "El valor de mi trabajo, solo para ti. Consúltalo acá." (peso variable como ¿Quién soy?).
 *   · Subtítulo privacidad escrito con Typewriter.
 *   · Caja gris cristal con 4 cuadros blancos OTP seleccionables (código 2027 -> abre #/tarifas).
 *   · Barra deslizable "Desliza. Obtén tu código" -> arrastrando la flecha sin soltar hasta
 *     la llave tarda exactamente 2 s y lleva directo al WhatsApp solicitando el código.
 * - Derecha: fotografía floral limpia de Dubraska sin recortes en su rostro (clic abre foto pura).
 */
export function Page08PricingGate({ lang, onUnlockPricing, onOpenPhoto }: Page08PricingGateProps) {
  const [ref, seen] = useInView<HTMLElement>(0.14);

  // Estado OTP de 4 dígitos
  const [digits, setDigits] = useState<string[]>(["", "", "", ""]);
  const [focusedIdx, setFocusedIdx] = useState<number | null>(null);
  const [otpStatus, setOtpStatus] = useState<"idle" | "error" | "success">("idle");
  const [shakeKey, setShakeKey] = useState(0);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Estado barra deslizable "Desliza hasta la llave" (2s -> WhatsApp)
  const trackRef = useRef<HTMLDivElement>(null);
  const [dragRatio, setDragRatio] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [slidePhase, setSlidePhase] = useState<"idle" | "counting" | "sent">("idle");
  const dragStartRef = useRef({ startX: 0, maxTravel: 180 });
  const timerRef = useRef<number | null>(null);

  const waRequestUrl = CONTACT.whatsappUrl(
    lang === "es"
      ? "Hola Dubraska ✨ Acabo de ver tu Media Kit 2027 y me gustaría solicitar el código de acceso de 4 dígitos para consultar tu tarifario."
      : "Hi Dubraska ✨ I just saw your 2027 Media Kit and would love to request the 4-digit access code to view your rate card.",
  );

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const verifyOtp = (nextDigits: string[]) => {
    const code = nextDigits.join("");
    if (code.length < 4) {
      setOtpStatus("idle");
      return;
    }
    if (code === ACCESS_CODE) {
      setOtpStatus("success");
      window.setTimeout(() => {
        onUnlockPricing();
        window.setTimeout(() => {
          setDigits(["", "", "", ""]);
          setOtpStatus("idle");
        }, 200);
      }, 650);
    } else {
      setOtpStatus("error");
      setShakeKey((k) => k + 1);
      window.setTimeout(() => {
        setDigits(["", "", "", ""]);
        setOtpStatus("idle");
        inputRefs.current[0]?.focus();
      }, 880);
    }
  };

  const handleOtpChange = (idx: number, raw: string) => {
    if (otpStatus === "success") return;
    const cleaned = raw.replace(/\D/g, "");
    if (!cleaned) {
      const next = [...digits];
      next[idx] = "";
      setDigits(next);
      setOtpStatus("idle");
      return;
    }
    if (cleaned.length > 1) {
      const chars = cleaned.slice(0, 4).split("");
      const next = ["", "", "", ""];
      chars.forEach((c, i) => {
        next[i] = c;
      });
      setDigits(next);
      inputRefs.current[Math.min(3, chars.length)]?.focus();
      verifyOtp(next);
      return;
    }
    const next = [...digits];
    next[idx] = cleaned;
    setDigits(next);
    if (idx < 3) inputRefs.current[idx + 1]?.focus();
    verifyOtp(next);
  };

  const handleOtpKeyDown = (idx: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !digits[idx] && idx > 0) {
      const next = [...digits];
      next[idx - 1] = "";
      setDigits(next);
      inputRefs.current[idx - 1]?.focus();
    }
  };

  // Drag-to-Key (presionar la flecha y sin soltar arrastrar hasta la llave -> 2s -> WhatsApp)
  const triggerWhatsAppCountdown = () => {
    setDragRatio(1);
    setIsDragging(false);
    setSlidePhase("counting");
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setSlidePhase("sent");
      const opened = window.open(waRequestUrl, "_blank", "noopener,noreferrer");
      if (!opened) {
        window.location.href = waRequestUrl;
      }
      timerRef.current = window.setTimeout(() => {
        setSlidePhase("idle");
        setDragRatio(0);
      }, 2800);
    }, 2000);
  };

  const onThumbPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (slidePhase !== "idle") return;
    const track = trackRef.current;
    if (!track) return;
    const maxTravel = Math.max(110, track.clientWidth - 88);
    dragStartRef.current = { startX: e.clientX, maxTravel };
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onThumbPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || slidePhase !== "idle") return;
    const dx = e.clientX - dragStartRef.current.startX;
    const nextRatio = Math.max(0, Math.min(1, dx / dragStartRef.current.maxTravel));
    setDragRatio(nextRatio);
    if (nextRatio >= 0.88) {
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        // ignore
      }
      triggerWhatsAppCountdown();
    }
  };

  const onThumbPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    setIsDragging(false);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
    if (dragRatio >= 0.84) {
      triggerWhatsAppCountdown();
    } else {
      setDragRatio(0);
    }
  };

  const maxTrackShift = (trackRef.current?.clientWidth ?? 340) - 86;

  return (
    <section
      ref={ref}
      id="precios"
      aria-label={lang === "es" ? "Mis precios" : "My rates"}
      className="relative flex min-h-[min(94svh,860px)] w-full items-center overflow-hidden bg-white"
    >
      {/* FOTOGRAFÍA DE FONDO DERECHA FULL-BLEED (100% fiel a page_08.png: toca borde superior e inferior sin cuadro cortado) */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={seen ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none hidden lg:block lg:absolute lg:inset-y-0 lg:right-0 lg:z-10 lg:w-[66%] xl:w-[62%]"
      >
        <button
          type="button"
          onClick={() => onOpenPhoto("assets/hero/precios_gate.jpg", "Dubraska Soto")}
          aria-label="Ver fotografía completa"
          className="pointer-events-auto relative block h-full w-full cursor-pointer overflow-hidden border-0 bg-transparent p-0 focus:outline-none"
        >
          <img
            src={asset("assets/hero/precios_gate.jpg")}
            alt="Dubraska Soto — Tarifario Privado"
            loading="lazy"
            draggable={false}
            className="block h-full w-full object-cover"
            style={{
              objectPosition: "50% 34%",
              transform: "scale(1.1) translateY(1%)",
              transformOrigin: "55% 32%",
            }}
          />
          {/* Fusión blanca ultra suave en el borde izquierdo para que jamás exista una línea vertical de corte */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 left-0 w-[12%] bg-gradient-to-r from-white via-white/65 to-transparent"
          />
        </button>
      </motion.div>

      <div className="relative z-20 mx-auto grid w-full max-w-[1520px] grid-cols-1 items-center lg:grid-cols-12">
        {/* LADO IZQUIERDO: Título + texto privacidad + Caja OTP + Barra deslizable a WhatsApp */}
        <div className="relative z-20 flex flex-col justify-center px-6 py-14 sm:px-10 lg:col-span-6 lg:py-16 lg:pl-16 lg:pr-8">
          <AnimatedWeightText
            lines={
              lang === "es"
                ? ["El valor de mi", "trabajo, solo para ti.", "Consúltalo acá."]
                : ["The value of my", "work, just for you.", "Access it here."]
            }
            start={seen}
            baseWeight={620}
            thinWeight={160}
            className="text-[40px] tracking-[-0.045em] text-[#0A0D12] sm:text-[54px] xl:text-[62px]"
          />

          <p className="mt-5 max-w-[490px] text-[15.5px] font-light leading-[1.46] text-[#0A0D12]/80 sm:text-[18px]">
            <TypewriterText
              key={`pricing-sub-${lang}`}
              start={seen}
              speed={7.5}
              delayMs={120}
              segments={[
                {
                  text:
                    lang === "es"
                      ? "Por privacidad comercial mis tarifas son reservadas.\nSolicita tu código de 4 dígitos para ver el tarifario."
                      : "For commercial privacy, my rates are reserved.\nRequest your 4-digit code to view the full rate card.",
                },
              ]}
            />
          </p>

          {/* Tarjeta gris suave Apple (fiel a page_08.png) */}
          <div className="mt-8 w-full max-w-[500px] rounded-[26px] border border-black/[0.06] bg-[#C4C7CB]/86 p-6 shadow-[0_24px_56px_rgba(15,23,42,0.12),inset_0_1.5px_2px_rgba(255,255,255,0.45)] backdrop-blur-xl sm:p-8">
            {/* 4 cuadros blancos OTP seleccionables para escribir */}
            <div
              key={shakeKey}
              className={`flex items-center justify-center gap-3 sm:gap-4 ${
                otpStatus === "error" ? "animate-otp-shake" : ""
              }`}
            >
              {digits.map((digit, idx) => {
                const isFocused = focusedIdx === idx;
                const stateStyle =
                  otpStatus === "success"
                    ? "border-[#10B981] bg-[#ECFDF5] text-[#047857] shadow-[0_0_20px_rgba(16,185,129,0.35)]"
                    : otpStatus === "error"
                      ? "border-[#EF4444] bg-[#FEF2F2] text-[#B91C1C]"
                      : isFocused
                        ? "border-[#0A0D12] bg-white text-[#0A0D12] ring-4 ring-[#0A0D12]/12 scale-[1.04]"
                        : "border-white/90 bg-white/95 text-[#0A0D12] hover:bg-white";

                return (
                  <input
                    key={idx}
                    ref={(el) => {
                      inputRefs.current[idx] = el;
                    }}
                    type="tel"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    autoComplete="one-time-code"
                    maxLength={4}
                    value={digit}
                    aria-label={`Dígito ${idx + 1}`}
                    onFocus={() => setFocusedIdx(idx)}
                    onBlur={() => setFocusedIdx((c) => (c === idx ? null : c))}
                    onChange={(e) => handleOtpChange(idx, e.target.value)}
                    onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                    className={`h-[70px] w-[62px] cursor-text rounded-[18px] border-2 text-center text-[28px] font-bold shadow-[0_8px_20px_rgba(15,23,42,0.08)] transition-all duration-200 focus:outline-none sm:h-[86px] sm:w-[76px] sm:text-[32px] ${stateStyle}`}
                  />
                );
              })}
            </div>

            {/* Leyenda / Feedback OTP */}
            <div className="mt-3.5 flex min-h-[22px] items-center justify-center text-center">
              <AnimatePresence mode="wait">
                {otpStatus === "error" ? (
                  <motion.span
                    key="err"
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#991B1B]"
                  >
                    <X className="size-3.5" strokeWidth={2.6} />
                    {lang === "es" ? "Código incorrecto · Intenta nuevamente" : "Invalid code · Try again"}
                  </motion.span>
                ) : otpStatus === "success" ? (
                  <motion.span
                    key="ok"
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="inline-flex items-center gap-1 text-[12.5px] font-bold text-[#065F46]"
                  >
                    <Check className="size-4" strokeWidth={3} />
                    {lang === "es" ? "Acceso concedido · Abriendo tarifario..." : "Access granted · Opening rates..."}
                  </motion.span>
                ) : (
                  <motion.span
                    key="hint"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-[12.5px] font-medium text-white/95 drop-shadow-[0_1px_2px_rgba(0,0,0,0.12)]"
                  >
                    {lang === "es" ? "Ingresa tu código de 4 dígitos" : "Enter your 4-digit access code"}
                  </motion.span>
                )}
              </AnimatePresence>
            </div>

            {/* Barra deslizable interactiva: presionar flecha y arrastrar sin soltar hasta la llave -> 2s -> WhatsApp */}
            <div
              ref={trackRef}
              className="relative mt-6 flex h-[56px] w-full items-center overflow-hidden rounded-full bg-white p-1.5 shadow-[0_10px_28px_rgba(15,23,42,0.14)] select-none"
            >
              {/* Progreso visual durante arrastre / cuenta regresiva 2s */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-y-1 left-1 rounded-full bg-[#0A0D12]/10"
                style={{
                  width: `calc(${Math.round(dragRatio * 100)}% + 44px)`,
                  transition: isDragging ? "none" : "width 300ms cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              />

              {/* Texto central de la pista */}
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-16 text-center text-[13px] font-semibold text-[#0A0D12] sm:text-[14px]">
                {slidePhase === "counting" ? (
                  <span className="inline-flex items-center gap-2 text-[#0284C7]">
                    <span className="size-2 animate-ping rounded-full bg-[#0284C7]" />
                    {lang === "es" ? "Conectando con WhatsApp (2s)..." : "Opening WhatsApp (2s)..."}
                  </span>
                ) : slidePhase === "sent" ? (
                  <a
                    href={waRequestUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pointer-events-auto text-[#047857] underline"
                  >
                    {lang === "es" ? "Abriendo WhatsApp ↗" : "Opening WhatsApp ↗"}
                  </a>
                ) : (
                  <span style={{ opacity: Math.max(0.2, 1 - dragRatio * 1.1) }}>
                    {lang === "es" ? "Desliza. Obtén tu código" : "Slide. Get your code"}
                  </span>
                )}
              </div>

              {/* Botón deslizante oscuro con flecha (arrastrable sin soltar con mouse o dedo) */}
              <div
                role="slider"
                tabIndex={0}
                aria-label={lang === "es" ? "Desliza hasta la llave para pedir tu código por WhatsApp" : "Slide to key to request code on WhatsApp"}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(dragRatio * 100)}
                onPointerDown={onThumbPointerDown}
                onPointerMove={onThumbPointerMove}
                onPointerUp={onThumbPointerUp}
                onPointerCancel={onThumbPointerUp}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " " || e.key === "ArrowRight") {
                    e.preventDefault();
                    triggerWhatsAppCountdown();
                  }
                }}
                className="relative z-20 flex h-[44px] w-[76px] shrink-0 cursor-grab touch-none items-center justify-end rounded-full bg-[#0A1118] pr-1.5 text-white shadow-[0_6px_18px_rgba(10,17,24,0.34)] active:cursor-grabbing"
                style={{
                  transform: `translate3d(${(dragRatio * Math.max(110, maxTrackShift)).toFixed(1)}px, 0, 0)`,
                  transition: isDragging ? "none" : "transform 340ms cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              >
                <span className="grid size-8 place-items-center rounded-full border border-white/75 text-white">
                  {slidePhase !== "idle" ? (
                    <Check className="size-4 text-[#34D399]" strokeWidth={2.6} />
                  ) : (
                    <ChevronRight className="size-4" strokeWidth={2.3} />
                  )}
                </span>
              </div>

              {/* Ícono de llave destino al extremo derecho */}
              <div
                className={`pointer-events-none ml-auto mr-3.5 grid size-9 place-items-center rounded-full transition-all duration-200 ${
                  dragRatio > 0.72 || slidePhase !== "idle"
                    ? "scale-115 bg-[#0A1118] text-white"
                    : "text-[#0A0D12]"
                }`}
              >
                <KeyRound className="size-5" strokeWidth={1.9} />
              </div>
            </div>
          </div>
        </div>

        {/* Versión móvil/tablet (< lg): fotografía limpia full-width sin recortes ni cajas */}
        <div className="block w-full lg:hidden">
          <button
            type="button"
            onClick={() => onOpenPhoto("assets/hero/precios_gate.jpg", "Dubraska Soto")}
            aria-label="Ver fotografía completa"
            className="block w-full cursor-pointer border-0 bg-transparent p-0 focus:outline-none"
          >
            <img
              src={asset("assets/hero/precios_gate.jpg")}
              alt="Dubraska Soto — Tarifario Privado"
              loading="lazy"
              draggable={false}
              className="block h-auto w-full object-contain"
            />
          </button>
        </div>
      </div>
    </section>
  );
}
