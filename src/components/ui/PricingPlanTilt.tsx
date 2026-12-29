import React, { useRef, useState } from "react";

interface PricingPlanTiltProps {
  children: React.ReactNode;
  featured?: boolean;
  className?: string;
}

/**
 * Tarjeta interactiva con inclinación 3D estilo Apple Cristal (inspirada en vovalopuh13/pricing-plan-tilt):
 * - Vidrio esmerilado cristalino (Apple Liquid Glass) + reflejo radial que sigue el cursor/toque
 *   y borde luminoso animado en los planes destacados.
 */
export function PricingPlanTilt({ children, featured = false, className = "" }: PricingPlanTiltProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50, active: false });

  const updatePoint = (clientX: number, clientY: number) => {
    const el = cardRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = Math.max(0, Math.min(1, (clientX - r.left) / r.width));
    const py = Math.max(0, Math.min(1, (clientY - r.top) / r.height));
    setTilt({
      rx: (0.5 - py) * 9,
      ry: (px - 0.5) * 11,
      mx: px * 100,
      my: py * 100,
      active: true,
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={(e) => updatePoint(e.clientX, e.clientY)}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0, mx: 50, my: 50, active: false })}
      onTouchMove={(e) => {
        if (e.touches[0]) updatePoint(e.touches[0].clientX, e.touches[0].clientY);
      }}
      onTouchEnd={() => setTilt({ rx: 0, ry: 0, mx: 50, my: 50, active: false })}
      className={`relative rounded-[28px] will-change-transform ${
        featured ? "du-crystal-beam" : ""
      } ${className}`}
      style={{
        transform: `perspective(960px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg) scale(${
          tilt.active ? 1.015 : 1
        })`,
        transition: tilt.active
          ? "transform 100ms ease-out"
          : "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)",
      }}
    >
      <div className="apple-crystal-card relative flex h-full flex-col justify-between overflow-hidden rounded-[26.5px] p-5 sm:p-6">
        {/* Reflejo especular cristalino que sigue el cursor / dedo */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: tilt.active ? 1 : 0.45,
            background: `radial-gradient(300px circle at ${tilt.mx}% ${tilt.my}%, rgba(255,255,255,0.28), rgba(178,221,255,0.12) 45%, transparent 72%)`,
          }}
        />
        <div className="relative z-10 flex h-full flex-col justify-between">{children}</div>
      </div>
    </div>
  );
}
