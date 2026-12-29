import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { type Lang } from "@/data/mediaKitData";
import { FloatingNavPill } from "@/components/ui/FloatingNavPill";
import { DuAppleAssistant } from "@/components/ui/DuAppleAssistant";
import { PurePhotoLightbox } from "@/components/ui/PurePhotoLightbox";
import { Page01Cover } from "@/components/sections/Page01Cover";
import { Page02About } from "@/components/sections/Page02About";
import { Page03Pillars } from "@/components/sections/Page03Pillars";
import { Page04Campaigns } from "@/components/sections/Page04Campaigns";
import { Page05ArcGallery } from "@/components/sections/Page05ArcGallery";
import { Page06Brands } from "@/components/sections/Page06Brands";
import { Page07Measurements } from "@/components/sections/Page07Measurements";
import { Page08PricingGate } from "@/components/sections/Page08PricingGate";
import { Page09Contact } from "@/components/sections/Page09Contact";
import { PolasPage } from "@/components/views/PolasPage";
import { PrivatePricingPage } from "@/components/views/PrivatePricingPage";

type RouteView = "main" | "polas" | "tarifas";
const UNLOCK_KEY = "dubraska_mk2027_unlocked";

function parseRoute(): RouteView {
  if (typeof window === "undefined") return "main";
  const h = window.location.hash.toLowerCase();
  if (h.startsWith("#/tarifas")) return "tarifas";
  if (h.startsWith("#/polas")) return "polas";
  return "main";
}

export default function App() {
  const [lang, setLang] = useState<Lang>("es");
  const [route, setRoute] = useState<RouteView>(parseRoute);
  const [pricingUnlocked, setPricingUnlocked] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(UNLOCK_KEY) === "1";
    } catch {
      return false;
    }
  });
  const [purePhoto, setPurePhoto] = useState<{ src: string; alt?: string } | null>(null);

  // Regla #8: Preserva posición EXACTA del scroll y estado completo al salir de cualquier vista o foto
  const savedMainScrollYRef = useRef(0);
  const prevRouteRef = useRef<RouteView>(route);
  const pendingJumpSectionRef = useRef<string | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
  }, []);

  // Registrar continuamente la altura exacta de scroll mientras navega el Media Kit principal
  useEffect(() => {
    if (route !== "main") return;
    const onScroll = () => {
      if (purePhoto) return;
      savedMainScrollYRef.current = window.scrollY || document.documentElement.scrollTop || 0;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [route, purePhoto]);

  useEffect(() => {
    const onHash = () => {
      const next = parseRoute();
      setRoute((curr) => {
        if (curr === "main" && next !== "main") {
          const y = window.scrollY || document.documentElement.scrollTop || 0;
          if (y > 0) savedMainScrollYRef.current = y;
        }
        return next;
      });
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  // Restauración exacta al pixel al regresar de #/polas o #/tarifas (nunca salta a portada)
  useLayoutEffect(() => {
    const prev = prevRouteRef.current;
    prevRouteRef.current = route;

    if (route === "main" && prev !== "main") {
      const jumpId = pendingJumpSectionRef.current;
      pendingJumpSectionRef.current = null;

      if (jumpId) {
        const el = document.getElementById(jumpId);
        if (el) el.scrollIntoView({ behavior: "smooth" });
        return;
      }

      const targetY = savedMainScrollYRef.current;
      window.scrollTo({ top: targetY, left: 0, behavior: "instant" as ScrollBehavior });
      const raf = requestAnimationFrame(() => {
        window.scrollTo({ top: targetY, left: 0, behavior: "instant" as ScrollBehavior });
      });
      const t = window.setTimeout(() => {
        if (Math.abs(window.scrollY - targetY) > 2) {
          window.scrollTo({ top: targetY, left: 0, behavior: "instant" as ScrollBehavior });
        }
      }, 45);
      return () => {
        cancelAnimationFrame(raf);
        window.clearTimeout(t);
      };
    }
  }, [route]);

  const navigate = (next: RouteView) => {
    if (route === "main" && next !== "main") {
      savedMainScrollYRef.current = window.scrollY || document.documentElement.scrollTop || 0;
    }
    setRoute(next);
    if (next === "main") {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    } else {
      window.location.hash = `#/${next}`;
    }
  };

  const handleUnlockPricing = () => {
    try {
      sessionStorage.setItem(UNLOCK_KEY, "1");
    } catch {
      // ignore
    }
    setPricingUnlocked(true);
    navigate("tarifas");
  };

  const handleJumpSection = (id: string) => {
    if (route !== "main") {
      pendingJumpSectionRef.current = id;
      navigate("main");
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const openPurePhoto = (src: string, alt?: string) => setPurePhoto({ src, alt });
  const toggleLang = () => setLang((l) => (l === "es" ? "en" : "es"));

  return (
    <>
      {/* Vista principal siempre montada: mantiene estado y posición exacta al salir de Polas/Tarifas */}
      <div
        aria-hidden={route !== "main"}
        style={{ display: route === "main" ? undefined : "none" }}
        className="relative min-h-[100svh] w-full bg-white"
      >
        <FloatingNavPill lang={lang} active={route === "main"} onToggleLang={toggleLang} />

        <main>
          <Page01Cover lang={lang} onOpenPhoto={openPurePhoto} />
          <Page02About lang={lang} onOpenPolas={() => navigate("polas")} />
          <Page03Pillars lang={lang} onOpenPhoto={openPurePhoto} />
          <Page04Campaigns lang={lang} onOpenPhoto={openPurePhoto} />
          <Page05ArcGallery lang={lang} active={route === "main"} onOpenPhoto={openPurePhoto} />
          <Page06Brands lang={lang} active={route === "main"} />
          <Page07Measurements lang={lang} onOpenPhoto={openPurePhoto} />
          <Page08PricingGate
            lang={lang}
            onUnlockPricing={handleUnlockPricing}
            onOpenPhoto={openPurePhoto}
          />
          <Page09Contact lang={lang} onOpenPhoto={openPurePhoto} />
        </main>
      </div>

      {/* Ruta dedicada: Collage exclusivo de Polas */}
      {route === "polas" && (
        <PolasPage lang={lang} onBack={() => navigate("main")} onToggleLang={toggleLang} />
      )}

      {/* Ruta dedicada: Tarifario Privado Apple Cristal (código 2027) */}
      {route === "tarifas" && (
        <PrivatePricingPage
          lang={lang}
          unlocked={pricingUnlocked}
          onBack={() => navigate("main")}
          onToggleLang={toggleLang}
        />
      )}

      {/* Asistente Du presente en TODAS las páginas (aparece tras 4s) */}
      <DuAppleAssistant
        lang={lang}
        onJumpSection={handleJumpSection}
        onOpenPolas={() => navigate("polas")}
      />

      {/* Visor global de fotografía pura sin marco ni texto */}
      <PurePhotoLightbox
        src={purePhoto?.src ?? null}
        alt={purePhoto?.alt}
        onClose={() => setPurePhoto(null)}
      />
    </>
  );
}
