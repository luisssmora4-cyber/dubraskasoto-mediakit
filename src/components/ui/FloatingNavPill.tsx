import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Award, Home, Mail, Ruler, Sparkles, Tag, User } from "lucide-react";
import { NAV_ITEMS, type Lang, type NavItem } from "@/data/mediaKitData";

interface FloatingNavPillProps {
  lang: Lang;
  active?: boolean;
  onToggleLang: () => void;
}

const ICONS: Record<NavItem["icon"], typeof Home> = {
  home: Home,
  user: User,
  sparkles: Sparkles,
  award: Award,
  ruler: Ruler,
  tag: Tag,
  mail: Mail,
};

/**
 * Globo interactivo de navegación (inspirado en 21st.dev · arunachalam/bottom-nav-bar):
 * - Ubicado en la esquina superior izquierda (fiel a Página 1 del PDF) con píldora activa
 *   que expande su etiqueta y deja los demás como íconos minimalistas.
 * - Tras 3 segundos sin interacción se esconde automáticamente en el ícono de la sección actual
 *   para nunca estorbar la lectura ni las fotografías.
 * - En PC se despliega al pasar el cursor (o hacer clic); en teléfono al presionar el ícono.
 * - En la esquina superior derecha incluye el switch limpio ES / EN (fiel a Página 1).
 */
export function FloatingNavPill({ lang, active = true, onToggleLang }: FloatingNavPillProps) {
  const [expanded, setExpanded] = useState(true);
  const [activeId, setActiveId] = useState<string>("portada");
  const timerRef = useRef<number | null>(null);
  const isHoveringRef = useRef(false);

  const scheduleCollapse = useCallback(() => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      if (!isHoveringRef.current) {
        setExpanded(false);
      }
    }, 3000);
  }, []);

  // Inicia expandido y se esconde automáticamente tras 3 segundos
  useEffect(() => {
    if (!active) return;
    setExpanded(true);
    scheduleCollapse();
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, [active, scheduleCollapse]);

  // Detectar sección visible actual mientras navega
  useEffect(() => {
    if (!active) return;
    let raf = 0;

    const updateActive = () => {
      raf = 0;
      let current = "portada";
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.45) {
            current = item.id;
          }
        }
      }
      setActiveId(current);
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(updateActive);
    };

    updateActive();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [active]);

  const activeItem = NAV_ITEMS.find((i) => i.id === activeId) ?? NAV_ITEMS[0];
  const ActiveIcon = ICONS[activeItem.icon];

  const handleJump = (id: string) => {
    setActiveId(id);
    const el = document.getElementById(id);
    if (id === "portada") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
    scheduleCollapse();
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-[85] flex items-center justify-between px-4 py-4 sm:px-7 sm:py-5">
      {/* Esquina superior izquierda: BottomNavBar estilo arunachalam que colapsa en 3s al ícono activo */}
      <motion.nav
        aria-label={lang === "es" ? "Navegación de secciones" : "Section navigation"}
        layout
        transition={{ type: "spring", stiffness: 360, damping: 30 }}
        onMouseEnter={() => {
          isHoveringRef.current = true;
          if (timerRef.current) window.clearTimeout(timerRef.current);
          setExpanded(true);
        }}
        onMouseLeave={() => {
          isHoveringRef.current = false;
          scheduleCollapse();
        }}
        className="apple-glass pointer-events-auto flex max-w-[calc(100vw-112px)] items-center overflow-x-auto rounded-full p-1.5"
      >
        <AnimatePresence mode="popLayout" initial={false}>
          {!expanded ? (
            <motion.button
              key="collapsed-icon"
              type="button"
              initial={{ opacity: 0, scale: 0.75 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.75 }}
              transition={{ duration: 0.2 }}
              onClick={() => {
                setExpanded(true);
                scheduleCollapse();
              }}
              aria-label={lang === "es" ? `Abrir navegación (${activeItem.es})` : `Open navigation (${activeItem.en})`}
              className="grid size-9 cursor-pointer place-items-center rounded-full bg-[#EAECEF]/90 text-[#0A0D12] transition hover:bg-[#0A0D12] hover:text-white active:scale-92"
            >
              <ActiveIcon className="size-[18px]" strokeWidth={2} />
            </motion.button>
          ) : (
            <motion.div
              key="expanded-bar"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="flex items-center gap-0.5 sm:gap-1"
            >
              {NAV_ITEMS.map((item) => {
                const Icon = ICONS[item.icon];
                const isAct = activeId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleJump(item.id)}
                    aria-current={isAct ? "page" : undefined}
                    className={`relative flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border-0 px-2.5 py-2 text-[12px] font-medium transition-colors sm:px-3 ${
                      isAct ? "text-[#0A0D12]" : "text-[#0A0D12]/58 hover:text-[#0A0D12]"
                    }`}
                  >
                    {isAct && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: "spring", stiffness: 420, damping: 32 }}
                        className="absolute inset-0 -z-10 rounded-full bg-[#E8EAEE] shadow-[inset_0_1px_1px_rgba(255,255,255,0.9)]"
                      />
                    )}
                    <Icon className="size-[16px] shrink-0" strokeWidth={isAct ? 2.2 : 1.8} />
                    <AnimatePresence initial={false}>
                      {isAct && (
                        <motion.span
                          initial={{ width: 0, opacity: 0 }}
                          animate={{ width: "auto", opacity: 1 }}
                          exit={{ width: 0, opacity: 0 }}
                          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden whitespace-nowrap font-semibold"
                        >
                          {lang === "es" ? item.es : item.en}
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </button>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Esquina superior derecha: Switch estilo iOS limpio para ES / EN (fiel a Página 1) */}
      <button
        type="button"
        onClick={onToggleLang}
        aria-label={lang === "es" ? "Switch language to English" : "Cambiar idioma a Español"}
        className="apple-glass pointer-events-auto relative flex h-9 w-[66px] shrink-0 cursor-pointer items-center justify-between rounded-full px-2 text-[10.5px] font-semibold tracking-[0.04em] text-[#0A0D12]/70 transition hover:scale-[1.03] active:scale-95"
      >
        <span className={`relative z-10 w-6 text-center transition-colors ${lang === "es" ? "text-[#0A0D12]" : "text-[#0A0D12]/45"}`}>
          ES
        </span>
        <span className={`relative z-10 w-6 text-center transition-colors ${lang === "en" ? "text-[#0A0D12]" : "text-[#0A0D12]/45"}`}>
          EN
        </span>
        <motion.span
          layout
          transition={{ type: "spring", stiffness: 500, damping: 32 }}
          className="absolute top-[3.5px] bottom-[3.5px] w-[28px] rounded-full bg-white shadow-[0_2px_8px_rgba(15,23,42,0.16)]"
          style={{ left: lang === "es" ? "4px" : "34px" }}
        />
      </button>
    </header>
  );
}
