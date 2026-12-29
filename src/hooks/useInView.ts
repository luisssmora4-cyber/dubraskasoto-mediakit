import { useEffect, useRef, useState } from "react";

/**
 * Detecta cuando una sección entra en el viewport con respaldo por scroll
 * (para asegurar disparo robusto en PC y móvil).
 */
export function useInView<T extends HTMLElement>(threshold = 0.14): [React.RefObject<T | null>, boolean] {
  const ref = useRef<T | null>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || seen) return;

    const checkRect = () => {
      const r = el.getBoundingClientRect();
      if (r.width === 0 && r.height === 0) return;
      if (r.top < window.innerHeight * 0.92 && r.bottom > 40) {
        setSeen(true);
      }
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold },
    );

    io.observe(el);
    checkRect();
    window.addEventListener("scroll", checkRect, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", checkRect);
    };
  }, [threshold, seen]);

  return [ref, seen];
}
