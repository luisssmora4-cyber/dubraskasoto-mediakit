import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp, Sparkles, X } from "lucide-react";
import { CONTACT, type Lang } from "@/data/mediaKitData";

interface ChatMsg {
  id: number;
  from: "du" | "user";
  text: string;
  actionHref?: string;
  actionLabel?: string;
}

interface DuAppleAssistantProps {
  lang: Lang;
  onJumpSection: (id: string) => void;
  onOpenPolas: () => void;
}

function replyFromDu(raw: string, lang: Lang): Omit<ChatMsg, "id" | "from"> {
  const q = raw.toLowerCase();

  if (q.match(/hola|buen|hey|hi|hello|saludo|quien eres|who are/)) {
    return {
      text:
        lang === "es"
          ? "¡Hola! Soy Du, tu asistente aquí. Cuéntame qué necesitas saber sobre campañas, contenido, marcas, medidas, polas o tarifas."
          : "Hi! I'm Du, your assistant here. Tell me what you'd like to know about campaigns, content, brands, stats, polas, or rates.",
    };
  }

  if (q.match(/precio|tarifa|costo|cuanto|cotiz|codigo|código|rate|price|code/)) {
    return {
      text:
        lang === "es"
          ? "Por privacidad comercial las tarifas se desbloquean con un código de 4 dígitos en la sección de Precios. Puedes deslizar la barra o pedirlo directo por WhatsApp aquí."
          : "For commercial privacy, rates unlock with a 4-digit code in the Rates section. Slide the bar or request it directly on WhatsApp below.",
      actionHref: CONTACT.whatsappUrl(
        lang === "es"
          ? "Hola, vengo desde el Media Kit 2027 (chat con Du) para solicitar el código de acceso de 4 dígitos a las tarifas."
          : "Hi, reaching out from the 2027 Media Kit (Du chat) to request the 4-digit rate card code.",
      ),
      actionLabel: lang === "es" ? "Solicitar código por WhatsApp" : "Request code on WhatsApp",
    };
  }

  if (q.match(/medida|talla|altura|busto|cintura|cadera|jean|camisa|zapato|stat|height|size/)) {
    return {
      text:
        lang === "es"
          ? "Medidas oficiales: Busto 84 · Cintura 60 · Cadera 90 · Altura 1,70 m · Camisa S · Jean talla 3 · Zapatos 37."
          : "Official stats: Bust 84 · Waist 60 · Hips 90 · Height 1.70 m · Top S · Jeans size 3 · Shoes 37.",
    };
  }

  if (q.match(/pola|polaroid|digital|casting/)) {
    return {
      text:
        lang === "es"
          ? "Tienes una galería dedicada con 17 Polas naturales en estudio. Puedes abrirla desde «Mis Polas» o tocando el botón aquí abajo."
          : "There is a dedicated gallery with 17 pure studio Polas. Open it via «My Polas» or the button below.",
    };
  }

  if (q.match(/marca|cliente|ocean|mulco|avanti|rctv|monastery|toyota|brand/)) {
    return {
      text:
        lang === "es"
          ? "Ha trabajado junto a más de 30 marcas de moda, belleza y lifestyle como Avanti, Ocean Drive, Mulco, Monastery, Toyota, Perfumes Factory, Óptica Caroní, Honor, Novex y RCTV."
          : "Worked alongside 30+ fashion, beauty, and lifestyle brands including Avanti, Ocean Drive, Mulco, Monastery, Toyota, Perfumes Factory, Óptica Caroní, Honor, Novex, and RCTV.",
    };
  }

  if (q.match(/contenido|servicio|ugc|reel|evento|actu|tv|content|service|duby/)) {
    return {
      text:
        lang === "es"
          ? "Se producen campañas de temporada, contenido UGC, Reels y videos comerciales, actuación para comerciales, cobertura de eventos y cápsulas para TV o plataformas digitales."
          : "Production spans seasonal campaigns, UGC content, commercial Reels, commercial acting, red-carpet coverage, and TV/digital segments.",
    };
  }

  if (q.match(/contact|what|corr|mail|insta|tiktok|contrat|book|hire/)) {
    return {
      text:
        lang === "es"
          ? "Puedes escribir directo por WhatsApp al +58 414-0178906, al correo dubraskasoto30@gmail.com o por Instagram y TikTok en @dubraskaso."
          : "Reach out directly on WhatsApp +58 414-0178906, email dubraskasoto30@gmail.com, or Instagram & TikTok @dubraskaso.",
      actionHref: CONTACT.whatsappUrl(
        lang === "es"
          ? "Hola, vi el Media Kit 2027 y me gustaría conversar una propuesta de campaña."
          : "Hi, I reviewed the 2027 Media Kit and would love to discuss a campaign proposal.",
      ),
      actionLabel: lang === "es" ? "Abrir WhatsApp" : "Open WhatsApp",
    };
  }

  return {
    text:
      lang === "es"
        ? "Soy Du, tu asistente. Cuéntame qué necesitas saber — te ayudo con campañas, contenido, marcas, medidas, polas o el código de tarifas."
        : "I'm Du, your assistant. Tell me what you need—I can help with campaigns, content, brands, stats, polas, or the rate code.",
  };
}

/**
 * Asistente Du (fiel a Página 1 del PDF):
 * - Aparece automáticamente a los 4 segundos de abrir la página y persiste en TODAS las páginas.
 * - Ojos siguen el cursor (PC) o el toque (teléfono) y se encogen pestañeando cada vez que
 *   presionas cualquier elemento de la página.
 * - Al presionarlo abre una ventana de conversación estilo Apple Messages con cristal líquido,
 *   blur, burbujas translúcidas y barra de escritura estilo iOS.
 */
export function DuAppleAssistant({ lang, onJumpSection, onOpenPolas }: DuAppleAssistantProps) {
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);
  const [eyeOffset, setEyeOffset] = useState({ x: 0, y: 0 });
  const [blink, setBlink] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMsg[]>(() => [
    {
      id: 1,
      from: "du",
      text:
        lang === "es"
          ? "Hola, soy Du, tu asistente. Cuéntame, ¿en qué te puedo ayudar hoy?"
          : "Hi, I'm Du, your assistant. Tell me, how can I help you today?",
    },
  ]);

  const orbRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const blinkTimerRef = useRef<number | null>(null);

  // Aparece 4 segundos después de abrir la página
  useEffect(() => {
    const t = window.setTimeout(() => setVisible(true), 4000);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    setMessages((prev) =>
      prev.length === 1 && prev[0].id === 1
        ? [
            {
              id: 1,
              from: "du",
              text:
                lang === "es"
                  ? "Hola, soy Du, tu asistente. Cuéntame, ¿en qué te puedo ayudar hoy?"
                  : "Hi, I'm Du, your assistant. Tell me, how can I help you today?",
            },
          ]
        : prev,
    );
  }, [lang]);

  // Ojos siguen el cursor/toque + pestañeo al presionar cualquier lugar de la página
  useEffect(() => {
    const triggerBlink = () => {
      setBlink(true);
      if (blinkTimerRef.current) window.clearTimeout(blinkTimerRef.current);
      blinkTimerRef.current = window.setTimeout(() => setBlink(false), 170);
    };

    const track = (clientX: number, clientY: number) => {
      const el = orbRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const dx = clientX - cx;
      const dy = clientY - cy;
      const angle = Math.atan2(dy, dx);
      const dist = Math.min(1, Math.hypot(dx, dy) / 260);
      setEyeOffset({
        x: Math.cos(angle) * 5.2 * dist,
        y: Math.sin(angle) * 4.2 * dist,
      });
    };

    const onPointerMove = (e: PointerEvent) => track(e.clientX, e.clientY);
    const onPointerDown = (e: PointerEvent) => {
      track(e.clientX, e.clientY);
      triggerBlink();
    };
    const onTouchStart = (e: TouchEvent) => {
      if (e.touches[0]) track(e.touches[0].clientX, e.touches[0].clientY);
      triggerBlink();
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    const periodic = window.setInterval(triggerBlink, 4600);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("touchstart", onTouchStart);
      window.clearInterval(periodic);
      if (blinkTimerRef.current) window.clearTimeout(blinkTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (open && listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, open]);

  const sendText = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;
    const userMsg: ChatMsg = { id: Date.now(), from: "user", text: trimmed };
    const duReply = replyFromDu(trimmed, lang);
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    window.setTimeout(() => {
      setMessages((prev) => [...prev, { id: Date.now() + 1, from: "du", ...duReply }]);
    }, 230);
  };

  const quickChips =
    lang === "es"
      ? [
          { label: "Campañas", query: "¿Qué contenido se produce?" },
          { label: "Medidas", query: "¿Cuáles son las medidas?" },
          { label: "Código precios", query: "¿Cómo obtengo el código de precios?" },
          { label: "Polas", action: () => { setOpen(false); onOpenPolas(); } },
        ]
      : [
          { label: "Campaigns", query: "What content is produced?" },
          { label: "Stats", query: "What are the measurements?" },
          { label: "Rate code", query: "How do I get the rate code?" },
          { label: "Polas", action: () => { setOpen(false); onOpenPolas(); } },
        ];

  return (
    <div className="pointer-events-none fixed bottom-20 right-4 z-[90] flex flex-col items-end sm:bottom-24 sm:right-9">
      {/* Ventana de conversación estilo Apple Messages (cristal + blur) */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.92 }}
            transition={{ type: "spring", stiffness: 360, damping: 28 }}
            role="dialog"
            aria-label="Chat con Du"
            className="pointer-events-auto mb-3.5 w-[min(372px,calc(100vw-2rem))] overflow-hidden rounded-[28px] border border-white/75 bg-white/62 shadow-[0_28px_70px_rgba(15,23,42,0.22),inset_0_1.5px_2px_rgba(255,255,255,0.95)] backdrop-blur-2xl"
          >
            {/* Cabecera Apple iMessage */}
            <div className="flex items-center justify-between border-b border-black/[0.06] bg-white/55 px-4 py-3 backdrop-blur-xl">
              <div className="flex items-center gap-2.5">
                <div
                  className="grid size-9 place-items-center rounded-full shadow-[0_4px_14px_rgba(29,144,255,0.42),inset_0_2px_4px_rgba(255,255,255,0.75)]"
                  style={{
                    background:
                      "radial-gradient(circle at 30% 25%, #8CD4FF 0%, #389BFF 52%, #1D7BF2 100%)",
                  }}
                >
                  <div className="flex items-center gap-1.5">
                    <span className="block h-3 w-[3px] rounded-full bg-white" />
                    <span className="block h-3 w-[3px] rounded-full bg-white" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-1.5 text-[13.5px] font-semibold text-[#0A0D12]">
                    <span>Du</span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#E8F5FF] px-2 py-0.5 text-[10px] font-semibold text-[#0284C7]">
                      <span className="size-1.5 rounded-full bg-[#22C55E]" />
                      {lang === "es" ? "En línea" : "Online"}
                    </span>
                  </div>
                  <p className="m-0 text-[10.5px] text-[#0A0D12]/55">
                    {lang === "es" ? "Asistente · Mensajes" : "Assistant · Messages"}
                  </p>
                </div>
              </div>

              <button
                type="button"
                aria-label="Cerrar chat Du"
                onClick={() => setOpen(false)}
                className="grid size-8 cursor-pointer place-items-center rounded-full bg-black/[0.06] text-[#0A0D12]/70 transition hover:bg-black/[0.12] hover:text-[#0A0D12]"
              >
                <X className="size-4" />
              </button>
            </div>

            {/* Burbujas estilo Apple Messages */}
            <div ref={listRef} className="du-scroll max-h-[275px] space-y-2.5 overflow-y-auto px-4 py-3.5">
              <div className="text-center text-[10px] font-medium text-[#0A0D12]/40">
                {lang === "es" ? "Hoy · Media Kit 2027" : "Today · Media Kit 2027"}
              </div>
              {messages.map((m) => (
                <motion.div
                  key={m.id}
                  initial={{ opacity: 0, y: 10, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className={`flex flex-col ${m.from === "user" ? "items-end" : "items-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-[20px] px-3.5 py-2.5 text-[13px] leading-[1.42] ${
                      m.from === "user"
                        ? "rounded-br-[6px] bg-gradient-to-b from-[#339DFF] to-[#007AFF] font-normal text-white shadow-[0_6px_18px_rgba(0,122,255,0.28)]"
                        : "rounded-bl-[6px] border border-white/80 bg-white/78 text-[#0A0D12] shadow-[0_4px_14px_rgba(15,23,42,0.06)] backdrop-blur-md"
                    }`}
                  >
                    {m.text}
                    {m.actionHref && (
                      <a
                        href={m.actionHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-[#0A0D12] px-3 py-1 text-[11px] font-semibold text-white no-underline transition hover:bg-[#007AFF]"
                      >
                        <Sparkles className="size-3 text-[#7DD3FC]" />
                        <span>{m.actionLabel}</span>
                      </a>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Accesos rápidos */}
            <div className="flex flex-wrap gap-1.5 border-t border-black/[0.05] px-3.5 pt-2.5">
              {quickChips.map((chip) => (
                <button
                  key={chip.label}
                  type="button"
                  onClick={() => {
                    if ("action" in chip && chip.action) chip.action();
                    else if ("query" in chip && chip.query) sendText(chip.query);
                  }}
                  className="cursor-pointer rounded-full border border-white/85 bg-white/65 px-2.5 py-1 text-[11px] font-medium text-[#0A0D12]/80 transition hover:bg-white hover:text-[#007AFF]"
                >
                  {chip.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  onJumpSection("precios");
                }}
                className="cursor-pointer rounded-full border border-[#38BDF8]/35 bg-[#E0F2FE]/80 px-2.5 py-1 text-[11px] font-semibold text-[#0284C7] transition hover:bg-white"
              >
                {lang === "es" ? "Ir a Precios" : "Go to Rates"}
              </button>
            </div>

            {/* Barra de mensaje estilo Apple Messages */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendText(input);
              }}
              className="flex items-center gap-2 p-3"
            >
              <div className="flex flex-1 items-center rounded-full border border-black/[0.09] bg-white/80 pl-3.5 pr-1.5 shadow-[inset_0_1px_2px_rgba(15,23,42,0.05)] backdrop-blur-md focus-within:border-[#007AFF]/55">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={lang === "es" ? "Mensaje a Du..." : "iMessage Du..."}
                  className="h-9 flex-1 border-0 bg-transparent text-[13px] text-[#0A0D12] placeholder:text-[#0A0D12]/40 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Enviar mensaje a Du"
                  className="grid size-7 shrink-0 cursor-pointer place-items-center rounded-full bg-[#007AFF] text-white transition hover:bg-[#0063CC] active:scale-90"
                >
                  <ArrowUp className="size-4" strokeWidth={2.6} />
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mascota 3D "Hi, Du." (aparece a los 4 s, ojos siguen cursor y pestañean al tocar la página) */}
      <AnimatePresence>
        {visible && (
          <motion.button
            ref={orbRef}
            type="button"
            initial={{ opacity: 0, scale: 0.5, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.6 }}
            transition={{ type: "spring", stiffness: 320, damping: 22 }}
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Cerrar asistente Du" : "Abrir chat con Du"}
            className="pointer-events-auto group relative flex cursor-pointer flex-col items-center border-0 bg-transparent p-0 focus:outline-none"
          >
            {/* Etiqueta flotante "Hi, Du." fiel a Página 1 del PDF */}
            {!open && (
              <span className="relative z-20 -mb-2.5 -translate-x-3 rounded-full bg-white px-2.5 py-0.5 text-[10.5px] font-semibold text-[#0A0D12] shadow-[0_6px_18px_rgba(15,23,42,0.14)]">
                Hi, Du.
              </span>
            )}

            {/* Burbuja azul cielo 3D suave con cola de chat y ojos verticales blancos */}
            <div
              className="animate-du-float relative grid size-[60px] place-items-center rounded-[22px] rounded-br-[8px] transition-transform duration-200 group-hover:scale-106 group-active:scale-94"
              style={{
                background:
                  "radial-gradient(circle at 30% 24%, #82D1FF 0%, #3E9BFF 48%, #2284FF 82%, #1468E0 100%)",
                boxShadow:
                  "0 14px 32px rgba(34,132,255,0.44), 0 0 0 4px rgba(130,209,255,0.28), inset 0 3px 6px rgba(255,255,255,0.68), inset 0 -5px 10px rgba(14,76,178,0.38)",
              }}
            >
              {/* Reflejo especular 3D */}
              <span
                aria-hidden
                className="pointer-events-none absolute left-2.5 top-2 h-3.5 w-6 -rotate-18 rounded-full bg-white/45 blur-[2px]"
              />

              {/* Ojos en rayas verticales que siguen el cursor y pestañean al clicar */}
              <div
                className="relative z-10 flex items-center gap-3 transition-transform duration-150 ease-out"
                style={{
                  transform: `translate3d(${eyeOffset.x.toFixed(1)}px, ${eyeOffset.y.toFixed(1)}px, 0)`,
                }}
              >
                <span
                  className="block w-[5.5px] rounded-full bg-white shadow-[0_1px_4px_rgba(14,76,178,0.35)] transition-all duration-120"
                  style={{ height: blink ? "3.5px" : "18px" }}
                />
                <span
                  className="block w-[5.5px] rounded-full bg-white shadow-[0_1px_4px_rgba(14,76,178,0.35)] transition-all duration-120"
                  style={{ height: blink ? "3.5px" : "18px" }}
                />
              </div>
            </div>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
