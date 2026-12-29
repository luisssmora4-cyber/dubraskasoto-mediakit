import React from "react";

interface SheenPillButtonProps {
  children: React.ReactNode;
  variant?: "dark" | "light";
  size?: "sm" | "md" | "lg";
  className?: string;
  onClick?: (e: React.MouseEvent) => void;
  href?: string;
  target?: string;
  rel?: string;
  type?: "button" | "submit";
  ariaLabel?: string;
}

/**
 * Sheen Pill Button (inspirado en 21st.dev · bidyut10/sheen-pill-button):
 * - Por defecto: negro profundo con letras blancas, destello diagonal cristalino y borde luminoso.
 * - Variante `light` (Página 9 Contáctame): blanco cristal con el mismo efecto de brillo.
 */
export function SheenPillButton({
  children,
  variant = "dark",
  size = "md",
  className = "",
  onClick,
  href,
  target,
  rel,
  type = "button",
  ariaLabel,
}: SheenPillButtonProps) {
  const sizeClass =
    size === "sm"
      ? "px-4 py-2 text-[12px] font-medium"
      : size === "lg"
        ? "px-7 py-3.5 text-[14px] font-semibold"
        : "px-5 py-2.5 text-[13px] font-medium";

  const toneClass = variant === "light" ? "du-sheen-pill-light" : "du-sheen-pill-dark";
  const classes = `du-sheen-pill ${toneClass} ${sizeClass} ${className}`;

  const inner = <span className="relative z-10 inline-flex items-center gap-2">{children}</span>;

  if (href) {
    return (
      <a href={href} target={target} rel={rel} aria-label={ariaLabel} onClick={onClick} className={classes}>
        {inner}
      </a>
    );
  }

  return (
    <button type={type} aria-label={ariaLabel} onClick={onClick} className={classes}>
      {inner}
    </button>
  );
}
