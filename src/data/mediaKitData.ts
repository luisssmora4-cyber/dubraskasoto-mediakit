export type Lang = "es" | "en";

export const ACCESS_CODE = "2027";

export const CONTACT = {
  name: "Dubraska Soto",
  instagramHandle: "@dubraskaso",
  instagramUrl: "https://www.instagram.com/dubraskaso/",
  tiktokHandle: "@dubraskaso",
  tiktokUrl: "https://www.tiktok.com/@dubraskaso",
  email: "dubraskasoto30@gmail.com",
  phoneDisplay: "+58 414-0178906",
  phoneRaw: "584140178906",
  whatsappUrl: (message: string) =>
    `https://wa.me/584140178906?text=${encodeURIComponent(message)}`,
  mailtoUrl: (subject: string, body: string) =>
    `mailto:dubraskasoto30@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
};

export interface NavItem {
  id: string;
  es: string;
  en: string;
  icon: "home" | "user" | "sparkles" | "award" | "ruler" | "tag" | "mail";
}

export const NAV_ITEMS: NavItem[] = [
  { id: "portada", es: "Home", en: "Home", icon: "home" },
  { id: "quien-soy", es: "Quién soy", en: "About", icon: "user" },
  { id: "contenido", es: "Contenido", en: "Content", icon: "sparkles" },
  { id: "marcas", es: "Marcas", en: "Brands", icon: "award" },
  { id: "medidas", es: "Medidas", en: "Stats", icon: "ruler" },
  { id: "precios", es: "Precios", en: "Rates", icon: "tag" },
  { id: "contacto", es: "Contacto", en: "Contact", icon: "mail" },
];

export interface PillarCard {
  id: string;
  photo: string;
  eyebrowEs: string;
  titleEs: string;
  bodyEs: string;
  eyebrowEn: string;
  titleEn: string;
  bodyEn: string;
  objectPos?: string;
}

export const PILLAR_CARDS: PillarCard[] = [
  {
    id: "disenadora",
    photo: "assets/pillars/p1_disenadora.jpg",
    eyebrowEs: "Mi mirada como:",
    titleEs: "Diseñadora",
    bodyEs:
      "Mi formación y mirada como diseñadora de moda son el hilo conductor de todo lo que hago. Me permiten analizar las prendas, los textiles, las siluetas y la identidad visual de una marca desde adentro, asegurando que cada producción —editorial, comercial o lanzamiento— comunique con coherencia, buen gusto y verdadero sentido estético. Actualmente canalizo también esa visión creativa en mi propio proyecto de diseño, Duby.",
    eyebrowEn: "My vision as a:",
    titleEn: "Fashion Designer",
    bodyEn:
      "My background and eye as a fashion designer guide everything I do—reading garments, textiles, silhouettes, and brand identity from the inside out so every editorial, commercial, or launch communicates elegance and coherence. I also channel that creative vision into my own fashion project, Duby.",
    objectPos: "50% 18%",
  },
  {
    id: "campanas",
    photo: "assets/pillars/p2_campanas.jpg",
    eyebrowEs: "A lo largo de mi carrera he dado:",
    titleEs: "Imagen a campañas",
    bodyEs:
      "A lo largo de mi carrera he dado imagen a campañas de moda y belleza, he conducido segmentos semanales en pantalla para lotería y he cubierto lanzamientos de alto perfil —desde moda hasta joyería y eventos corporativos— como corresponsal para Ocean Drive. Además, produzco contenido audiovisual de alto impacto para marcas comerciales.",
    eyebrowEn: "Throughout my career I have been:",
    titleEn: "Face of Campaigns",
    bodyEn:
      "Throughout my career I have fronted fashion and beauty campaigns, hosted weekly broadcast segments, and covered high-profile fashion, jewelry, and corporate launches as a correspondent for Ocean Drive, while producing high-impact commercial audiovisual content.",
    objectPos: "50% 16%",
  },
  {
    id: "resultado",
    photo: "assets/pillars/p3_resultado.jpg",
    eyebrowEs: "Más allá del:",
    titleEs: "Resultado Visual",
    bodyEs:
      "Más allá del resultado visual, quienes trabajan conmigo valoran mis principios: disciplina, responsabilidad, puntualidad y honestidad. Soy resolutiva en set, comprometida con cada detalle y selectiva con los proyectos que acepto, porque prefiero dedicarles toda mi energía y estándar de calidad para construir relaciones de confianza donde el resultado se vea impecable y funcione de verdad.",
    eyebrowEn: "Beyond the:",
    titleEn: "Visual Result",
    bodyEn:
      "Beyond the visual result, clients value my work ethic: discipline, reliability, punctuality, and honesty. I am resourceful on set, detail-driven, and selective with projects so every campaign looks effortless, feels authentic, and delivers real results.",
    objectPos: "50% 14%",
  },
];

export type CampaignCategoryId = "campanas" | "ugc" | "belleza" | "eventos";

export interface CampaignCategory {
  id: CampaignCategoryId;
  labelEs: string;
  labelEn: string;
}

export const CAMPAIGN_CATEGORIES: CampaignCategory[] = [
  { id: "campanas", labelEs: "Campañas", labelEn: "Campaigns" },
  { id: "ugc", labelEs: "UGC & Reels", labelEn: "UGC & Reels" },
  { id: "belleza", labelEs: "Belleza", labelEn: "Beauty" },
  { id: "eventos", labelEs: "Eventos & TV", labelEn: "Events & TV" },
];

export interface CampaignPhoto {
  src: string;
  /** Posición exacta para encuadrar siempre el rostro y presencia de Dubraska centrada */
  pos: string;
  /** Zoom ligero opcional para igualar exactamente el encuadre del PDF */
  scale?: number;
}

export interface CampaignShoot {
  id: string;
  category: CampaignCategoryId;
  prefixEs: string;
  titleEs: string;
  prefixEn: string;
  titleEn: string;
  photos: CampaignPhoto[];
  /** URL directa de publicación en Instagram (solo se muestra el botón si existe enlace de publicación) */
  instagramUrl?: string;
}

export const CAMPAIGN_SHOOTS: CampaignShoot[] = [
  {
    id: "temporada",
    category: "campanas",
    prefixEs: "Campaña:",
    titleEs: "De Temporada",
    prefixEn: "Campaign:",
    titleEn: "Seasonal",
    photos: [
      // Encuadre exacto de page_04.png: gorro cerca del borde superior y busto protagonista centrado
      { src: "assets/campaigns/temporada_01.jpg", pos: "50% 34%", scale: 1.18 },
      { src: "assets/campaigns/temporada_02.jpg", pos: "50% 24%" },
      { src: "assets/campaigns/temporada_03.jpg", pos: "50% 24%" },
      { src: "assets/campaigns/temporada_04.jpg", pos: "50% 20%" },
      { src: "assets/campaigns/temporada_05.jpg", pos: "50% 20%" },
      { src: "assets/campaigns/temporada_06.jpg", pos: "50% 22%" },
    ],
    instagramUrl: CONTACT.instagramUrl,
  },
  {
    id: "ugc-optica",
    category: "ugc",
    prefixEs: "Contenido UGC:",
    titleEs: "Óptica & Styling",
    prefixEn: "UGC Content:",
    titleEn: "Eyewear & Styling",
    photos: [
      { src: "assets/campaigns/ugc_optica_01.jpg", pos: "50% 20%" },
      { src: "assets/campaigns/ugc_optica_02.jpg", pos: "50% 22%" },
      { src: "assets/campaigns/ugc_optica_03.jpg", pos: "50% 20%" },
    ],
  },
  {
    id: "alta-moda",
    category: "campanas",
    prefixEs: "Editorial:",
    titleEs: "Alta Moda",
    prefixEn: "Editorial:",
    titleEn: "High Fashion",
    photos: [
      { src: "assets/campaigns/alta_moda_01.jpg", pos: "50% 18%" },
      { src: "assets/campaigns/alta_moda_02.jpg", pos: "50% 18%" },
      { src: "assets/campaigns/alta_moda_03.jpg", pos: "50% 18%" },
    ],
    instagramUrl: CONTACT.instagramUrl,
  },
  {
    id: "fragancias",
    category: "belleza",
    prefixEs: "Belleza:",
    titleEs: "Fragancias & Lujo",
    prefixEn: "Beauty:",
    titleEn: "Fragrance & Luxury",
    photos: [
      { src: "assets/campaigns/fragancias_01.jpg", pos: "50% 22%" },
      { src: "assets/campaigns/fragancias_02.jpg", pos: "50% 22%" },
      { src: "assets/campaigns/fragancias_03.jpg", pos: "50% 24%" },
      { src: "assets/campaigns/fragancias_04.jpg", pos: "50% 22%" },
      { src: "assets/campaigns/fragancias_05.jpg", pos: "50% 20%" },
    ],
    instagramUrl: CONTACT.instagramUrl,
  },
  {
    id: "accesorios",
    category: "ugc",
    prefixEs: "Reels & Ads:",
    titleEs: "Accesorios & Lifestyle",
    prefixEn: "Reels & Ads:",
    titleEn: "Accessories & Lifestyle",
    photos: [
      // Centrada exactamente sobre Dubraska + bolso amarillo (sin pared rosada vacía arriba)
      { src: "assets/campaigns/accesorios_01.jpg", pos: "50% 72%", scale: 1.12 },
      { src: "assets/campaigns/accesorios_02.jpg", pos: "50% 28%" },
      { src: "assets/campaigns/accesorios_03.jpg", pos: "50% 22%" },
      { src: "assets/campaigns/accesorios_04.jpg", pos: "50% 22%" },
    ],
  },
  {
    id: "eventos-tv",
    category: "eventos",
    prefixEs: "Cobertura:",
    titleEs: "Eventos & TV",
    prefixEn: "Coverage:",
    titleEn: "Events & TV",
    photos: [
      { src: "assets/campaigns/eventos_01.jpg", pos: "50% 20%" },
      { src: "assets/campaigns/eventos_02.jpg", pos: "50% 18%" },
    ],
  },
];

// 10 fotografías 100% únicas de 10 sesiones COMPLETAMENTE DISTINTAS para Página 5 (ArcFlowCarousel)
// Orden inicial fiel a page_05.png: Mulco centro (0), lentes rosados derecha (1), glam rojo izquierda (9)
export const ARC_GALLERY_PHOTOS: string[] = [
  "assets/arc/arc_01.jpg", // 0: Centro (Mulco pinstripe)
  "assets/arc/arc_03.jpg", // 1: Derecha 1 (lentes rosados)
  "assets/arc/arc_08.jpg", // 2: Skincare golden hour
  "assets/arc/arc_06.jpg", // 3: Editorial agua flor
  "assets/arc/arc_15.jpg", // 4: Couture azul metálico
  "assets/arc/arc_13.jpg", // 5: Streetwear gafas
  "assets/arc/arc_11.jpg", // 6: Reloj blanco editorial
  "assets/arc/arc_14.jpg", // 7: Golden hour denim
  "assets/arc/arc_09_paisley.jpg", // 8: Estudio romper negro estampado (inédita)
  "assets/arc/arc_02.jpg", // 9: Izquierda 1 (glam rojo dedo en labios, fiel a page_05.png)
];

// 34 logotipos oficiales reales + color dominante real limpio (sin manchas grises) para el halo blur de Página 6
export interface BrandLogo {
  slug: string;
  name: string;
  file: string;
  glowColor: string;
}

export const BRAND_LOGOS: BrandLogo[] = [
  { slug: "avanti", name: "Avanti", file: "avanti.svg", glowColor: "#60a5fa" },
  { slug: "ocean-drive", name: "Ocean Drive", file: "ocean-drive.png", glowColor: "#0ea5e9" },
  { slug: "ar28-toyota", name: "AR28 Toyota", file: "ar28-toyota.svg", glowColor: "#ef4444" },
  { slug: "mulco-vzla", name: "Mulco", file: "mulco-vzla.png", glowColor: "#f59e0b" },
  { slug: "optica-caroni", name: "Óptica Caroní", file: "optica-caroni.png", glowColor: "#14b8a6" },
  { slug: "novex", name: "Novex", file: "novex.png", glowColor: "#eab308" },
  { slug: "monastery", name: "Monastery", file: "monastery.png", glowColor: "#64748b" },
  { slug: "honor", name: "Honor", file: "honor.svg", glowColor: "#38bdf8" },
  { slug: "perfumes-factory", name: "Perfumes Factory", file: "perfumes-factory.png", glowColor: "#2563eb" },
  { slug: "mundo-total", name: "Mundo Total", file: "mundo-total.svg", glowColor: "#06b6d4" },
  { slug: "rctv", name: "RCTV", file: "rctv.png", glowColor: "#3b82f6" },
  { slug: "blossom", name: "Blossom", file: "blossom.svg", glowColor: "#f4a28c" },
  { slug: "frigilux", name: "Frigilux", file: "frigilux.png", glowColor: "#22c55e" },
  { slug: "space-tour", name: "Space Tours", file: "space-tour.png", glowColor: "#a855f7" },
  { slug: "ovejita", name: "Ovejita", file: "ovejita.png", glowColor: "#6366f1" },
  { slug: "kingo", name: "Kingo", file: "kingo.png", glowColor: "#ef4444" },
  { slug: "salome", name: "Salomé", file: "salome.png", glowColor: "#94a3b8" },
  { slug: "belvita", name: "Belvita", file: "belvita.png", glowColor: "#16a34a" },
  { slug: "jac-autos", name: "JAC Autos", file: "jac-autos.png", glowColor: "#60a5fa" },
  { slug: "muba-cosmeticos", name: "Muba Cosméticos", file: "muba-cosmeticos.png", glowColor: "#7dd3fc" },
  { slug: "printer-group-ve", name: "Printer Group", file: "printer-group-ve.png", glowColor: "#f97316" },
  { slug: "twins", name: "Twins", file: "twins.png", glowColor: "#f472b6" },
  { slug: "by-angelica-rivera", name: "Angélica Rivera", file: "by-angelica-rivera.png", glowColor: "#f59e0b" },
  { slug: "jenaf-studios", name: "Jenaf Studio", file: "jenaf-studios.png", glowColor: "#d6b58d" },
  { slug: "balu", name: "Balú", file: "balu.png", glowColor: "#38bdf8" },
  { slug: "jadu", name: "JADU", file: "jadu.png", glowColor: "#93c5fd" },
  { slug: "ferrara", name: "Ferrara", file: "ferrara.png", glowColor: "#7dd3fc" },
  { slug: "gina", name: "GINA", file: "gina.png", glowColor: "#60a5fa" },
  { slug: "naida-hogar", name: "Naida Hogar", file: "naida-hogar.png", glowColor: "#38bdf8" },
  { slug: "most-wanted", name: "Most Wanted", file: "most-wanted.png", glowColor: "#94a3b8" },
  { slug: "consagro", name: "Consagro", file: "consagro.png", glowColor: "#38bdf8" },
  { slug: "keiko", name: "Keiko", file: "keiko.png", glowColor: "#38bdf8" },
  { slug: "spa-manos", name: "Spa Manos", file: "spa-manos.png", glowColor: "#0ea5e9" },
  { slug: "alejandria-sunglass", name: "Alejandría Sunglass", file: "alejandria-sunglass.png", glowColor: "#ca8a04" },
];

// Medidas 100% reales de Dubraska Soto
export interface MeasurementItem {
  id: string;
  labelEs: string;
  labelEn: string;
  valueEs: string;
  valueEn: string;
}

export const MEASUREMENTS_LEFT: MeasurementItem[] = [
  { id: "busto", labelEs: "Busto:", labelEn: "Bust:", valueEs: "84", valueEn: "84" },
  { id: "cintura", labelEs: "Cintura:", labelEn: "Waist:", valueEs: "60", valueEn: "60" },
  { id: "altura", labelEs: "Altura:", labelEn: "Height:", valueEs: "1,70", valueEn: "1.70" },
  { id: "cadera", labelEs: "Cadera:", labelEn: "Hips:", valueEs: "90", valueEn: "90" },
];

export const MEASUREMENTS_RIGHT: MeasurementItem[] = [
  { id: "camisa", labelEs: "Camisa:", labelEn: "Top:", valueEs: "S", valueEn: "S" },
  { id: "jean", labelEs: "Jean:", labelEn: "Jeans:", valueEs: "Talla 3", valueEn: "Size 3" },
  { id: "zapatos", labelEs: "Zapatos:", labelEn: "Shoes:", valueEs: "37", valueEn: "37" },
];

// 5 Cápsulas agrupadas de tarifas reales (cero exceso de tarjetas, 100% información real)
export interface PricingLine {
  labelEs: string;
  labelEn: string;
  priceEs: string;
  priceEn: string;
  noteEs?: string;
  noteEn?: string;
}

export interface PricingCapsule {
  id: string;
  featured?: boolean;
  badgeEs: string;
  badgeEn: string;
  titleEs: string;
  titleEn: string;
  lines: PricingLine[];
  ctaEs: string;
  ctaEn: string;
  whatsappEs: string;
  whatsappEn: string;
}

export const PRICING_CAPSULES: PricingCapsule[] = [
  {
    id: "pautas-campana",
    featured: true,
    badgeEs: "Más elegido",
    badgeEn: "Most popular",
    titleEs: "Pautas de Campaña",
    titleEn: "Campaign Shoots",
    lines: [
      {
        labelEs: "Pauta campaña medio día",
        labelEn: "Half-day campaign shoot",
        priceEs: "300$",
        priceEn: "$300",
        noteEs: "(bss€)",
        noteEn: "(bss€)",
      },
      {
        labelEs: "Pauta campaña día completo",
        labelEn: "Full-day campaign shoot",
        priceEs: "550$",
        priceEn: "$550",
        noteEs: "(bss€)",
        noteEn: "(bss€)",
      },
    ],
    ctaEs: "Reservar pauta de campaña",
    ctaEn: "Book campaign shoot",
    whatsappEs:
      "Hola Dubraska ✨ Vi tus tarifas de Pautas de Campaña (medio día 300$ / día completo 550$ bss€) y me gustaría consultar disponibilidad.",
    whatsappEn:
      "Hi Dubraska ✨ I reviewed your Campaign Shoot rates ($300 half-day / $550 full-day bss€) and would love to check availability.",
  },
  {
    id: "video-reels",
    featured: true,
    badgeEs: "Audiovisual",
    badgeEn: "Video & Reels",
    titleEs: "Videos & Reels",
    titleEn: "Videos & Reels",
    lines: [
      {
        labelEs: "Grabación de video (1 video)",
        labelEn: "Video production (1 video)",
        priceEs: "120$",
        priceEn: "$120",
        noteEs: "A partir de tres (paquete) · (bss€)",
        noteEn: "Package from 3 videos · (bss€)",
      },
      {
        labelEs: "Reel compartido con marca",
        labelEn: "Brand collab Reel",
        priceEs: "350$",
        priceEn: "$350",
        noteEs: "(bss€)",
        noteEn: "(bss€)",
      },
    ],
    ctaEs: "Cotizar videos o Reels",
    ctaEn: "Quote videos or Reels",
    whatsappEs:
      "Hola Dubraska ✨ Me interesa cotizar Grabación de video (120$ c/u en paquete desde 3) o Reel compartido con marca (350$ bss€).",
    whatsappEn:
      "Hi Dubraska ✨ I'd like to quote Video production ($120 each, 3+ package) or a Brand collab Reel ($350 bss€).",
  },
  {
    id: "fotos-historias",
    badgeEs: "Redes",
    badgeEn: "Social",
    titleEs: "Carruseles & Historias",
    titleEn: "Carousels & Stories",
    lines: [
      {
        labelEs: "1 carrusel de fotos",
        labelEn: "1 photo carousel",
        priceEs: "250$ / 300$",
        priceEn: "$250 / $300",
        noteEs: "250$ (bss€) · Si se comparte con marca 300$",
        noteEn: "$250 (bss€) · $300 shared with brand",
      },
      {
        labelEs: "Solo historias (3)",
        labelEn: "Stories only (3)",
        priceEs: "150$",
        priceEn: "$150",
        noteEs: "(bss€)",
        noteEn: "(bss€)",
      },
    ],
    ctaEs: "Agendar fotos o historias",
    ctaEn: "Book photos or stories",
    whatsappEs:
      "Hola Dubraska ✨ Quisiera agendar 1 carrusel de fotos (250$ / 300$ compartido) o el bloque de 3 historias (150$ bss€).",
    whatsappEn:
      "Hi Dubraska ✨ I'd like to book 1 photo carousel ($250 / $300 shared) or the 3-stories set ($150 bss€).",
  },
  {
    id: "comerciales-eventos",
    badgeEs: "Actuación & En vivo",
    badgeEn: "Acting & Live",
    titleEs: "Comerciales, Videoclips & Eventos",
    titleEn: "Commercials, Music Videos & Events",
    lines: [
      {
        labelEs: "Comerciales y videoclips",
        labelEn: "Commercials & music videos",
        priceEs: "350$ / 600$",
        priceEn: "$350 / $600",
        noteEs: "Media pauta 350$ · Pauta completa 600$ (bss€)",
        noteEn: "Half call $350 · Full call $600 (bss€)",
      },
      {
        labelEs: "Cubrir eventos (3 horas)",
        labelEn: "Event coverage (3 hours)",
        priceEs: "300$",
        priceEn: "$300",
        noteEs: "(bss€)",
        noteEn: "(bss€)",
      },
    ],
    ctaEs: "Cotizar comercial o evento",
    ctaEn: "Book commercial or event",
    whatsappEs:
      "Hola Dubraska ✨ Te escribo para cotizar Comerciales/Videoclips (350$ media / 600$ completa) o Cobertura de evento 3 horas (300$ bss€).",
    whatsappEn:
      "Hi Dubraska ✨ I'd like to inquire about Commercials/Music videos ($350/$600) or 3-hour Event coverage ($300 bss€).",
  },
  {
    id: "exclusividad-especial",
    badgeEs: "A medida",
    badgeEn: "Custom",
    titleEs: "Exclusividad & Propuestas Especiales",
    titleEn: "Exclusivity & Custom Proposals",
    lines: [
      {
        labelEs: "Imagen de marca con exclusividad",
        labelEn: "Exclusive brand ambassador",
        priceEs: "Contrato",
        priceEn: "Contract",
        noteEs: "Negociable según alcance y duración",
        noteEn: "Negotiable by scope and duration",
      },
      {
        labelEs: "Cliente con propuesta especial",
        labelEn: "Special custom proposal",
        priceEs: "SE CONVERSA",
        priceEn: "LET'S TALK",
        noteEs: "Paquetes diseñados a medida para tu marca",
        noteEn: "Tailored packages built for your brand",
      },
    ],
    ctaEs: "Conversar propuesta especial",
    ctaEn: "Discuss custom proposal",
    whatsappEs:
      "Hola Dubraska ✨ Tenemos una propuesta especial / contrato de imagen de marca con exclusividad y nos encantaría conversarlo contigo.",
    whatsappEn:
      "Hi Dubraska ✨ We have a special custom proposal / exclusive brand ambassador inquiry we'd love to discuss.",
  },
];

export interface ContactValueCard {
  id: string;
  photo: string;
  titleEs: string;
  descEs: string;
  titleEn: string;
  descEn: string;
  objectPos?: string;
}

export const CONTACT_CARDS: ContactValueCard[] = [
  {
    id: "profesionalismo",
    photo: "assets/contact/c1_profesionalismo.jpg",
    titleEs: "Profesionalismo",
    descEs: "Disciplina, puntualidad y compromiso en cada proyecto.",
    titleEn: "Professionalism",
    descEn: "Discipline, punctuality, and commitment on every project.",
    objectPos: "50% 15%",
  },
  {
    id: "direccion",
    photo: "assets/contact/c2_direccion.jpg",
    titleEs: "Criterio Estético",
    descEs: "Mirada de diseñadora para cuidar textiles, siluetas y dirección visual.",
    titleEn: "Aesthetic Vision",
    descEn: "A designer's eye for textiles, silhouettes, and visual direction.",
    objectPos: "50% 18%",
  },
  {
    id: "presencia",
    photo: "assets/contact/c3_presencia.jpg",
    titleEs: "Presencia Editorial",
    descEs: "Elegancia y naturalidad frente a cámara en moda, belleza y eventos.",
    titleEn: "Editorial Presence",
    descEn: "Natural poise on camera across fashion, beauty, and red carpets.",
    objectPos: "50% 16%",
  },
  {
    id: "impacto",
    photo: "assets/contact/c4_impacto.jpg",
    titleEs: "Resultados Reales",
    descEs: "Narrativas visuales auténticas creadas para destacar tu marca.",
    titleEn: "Real Impact",
    descEn: "Authentic visual storytelling crafted to elevate your brand.",
    objectPos: "50% 14%",
  },
];

// 15 Polas puras (quitamos 2 de las 17 para grilla perfecta 5×3 en PC y 3×5 en móvil sin espacios en blanco)
export const POLAS_PHOTOS: string[] = Array.from(
  { length: 15 },
  (_, i) => `assets/polas/pola_${String(i + 1).padStart(2, "0")}.jpg`,
);
