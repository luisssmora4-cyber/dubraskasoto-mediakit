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

export interface CampaignShoot {
  id: string;
  category: CampaignCategoryId;
  prefixEs: string;
  titleEs: string;
  prefixEn: string;
  titleEn: string;
  photos: string[];
  instagramUrl?: string; // Presente SOLO si la campaña está publicada en Instagram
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
      "assets/campaigns/temporada_01.jpg",
      "assets/campaigns/temporada_02.jpg",
      "assets/campaigns/temporada_03.jpg",
      "assets/campaigns/temporada_04.jpg",
      "assets/campaigns/temporada_05.jpg",
      "assets/campaigns/temporada_06.jpg",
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
      "assets/campaigns/ugc_optica_01.jpg",
      "assets/campaigns/ugc_optica_02.jpg",
      "assets/campaigns/ugc_optica_03.jpg",
    ],
    // Sin botón de Instagram (producción directa para marca)
  },
  {
    id: "alta-moda",
    category: "campanas",
    prefixEs: "Editorial:",
    titleEs: "Alta Moda",
    prefixEn: "Editorial:",
    titleEn: "High Fashion",
    photos: [
      "assets/campaigns/alta_moda_01.jpg",
      "assets/campaigns/alta_moda_02.jpg",
      "assets/campaigns/alta_moda_03.jpg",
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
      "assets/campaigns/fragancias_01.jpg",
      "assets/campaigns/fragancias_02.jpg",
      "assets/campaigns/fragancias_03.jpg",
      "assets/campaigns/fragancias_04.jpg",
      "assets/campaigns/fragancias_05.jpg",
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
      "assets/campaigns/accesorios_01.jpg",
      "assets/campaigns/accesorios_02.jpg",
      "assets/campaigns/accesorios_03.jpg",
      "assets/campaigns/accesorios_04.jpg",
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
      "assets/campaigns/eventos_01.jpg",
      "assets/campaigns/eventos_02.jpg",
    ],
    instagramUrl: CONTACT.instagramUrl,
  },
];

// 15 fotografías 100% inéditas para Página 5 (ArcFlowCarousel)
export const ARC_GALLERY_PHOTOS: string[] = [
  "assets/arc/arc_01.jpg",
  "assets/arc/arc_02.jpg",
  "assets/arc/arc_03.jpg",
  "assets/arc/arc_04.jpg",
  "assets/arc/arc_05.jpg",
  "assets/arc/arc_06.jpg",
  "assets/arc/arc_07.jpg",
  "assets/arc/arc_08.jpg",
  "assets/arc/arc_09.jpg",
  "assets/arc/arc_10.jpg",
  "assets/arc/arc_11.jpg",
  "assets/arc/arc_12.jpg",
  "assets/arc/arc_13.jpg",
  "assets/arc/arc_14.jpg",
  "assets/arc/arc_15.jpg",
];

// 34 logotipos oficiales reales auditados + color dominante real para el halo blur de Página 6
export interface BrandLogo {
  slug: string;
  name: string;
  file: string;
  glowColor: string;
}

export const BRAND_LOGOS: BrandLogo[] = [
  { slug: "avanti", name: "Avanti", file: "avanti.svg", glowColor: "#1e293b" },
  { slug: "ocean-drive", name: "Ocean Drive", file: "ocean-drive.png", glowColor: "#0284c7" },
  { slug: "ar28-toyota", name: "AR28 Toyota", file: "ar28-toyota.svg", glowColor: "#eb0a1e" },
  { slug: "mulco-vzla", name: "Mulco", file: "mulco-vzla.png", glowColor: "#f88818" },
  { slug: "optica-caroni", name: "Óptica Caroní", file: "optica-caroni.png", glowColor: "#188878" },
  { slug: "novex", name: "Novex", file: "novex.png", glowColor: "#e8c868" },
  { slug: "monastery", name: "Monastery", file: "monastery.png", glowColor: "#111827" },
  { slug: "honor", name: "Honor", file: "honor.svg", glowColor: "#38bdf8" },
  { slug: "perfumes-factory", name: "Perfumes Factory", file: "perfumes-factory.png", glowColor: "#084868" },
  { slug: "mundo-total", name: "Mundo Total", file: "mundo-total.svg", glowColor: "#01abce" },
  { slug: "rctv", name: "RCTV", file: "rctv.png", glowColor: "#283898" },
  { slug: "blossom", name: "Blossom", file: "blossom.svg", glowColor: "#e2aa91" },
  { slug: "frigilux", name: "Frigilux", file: "frigilux.png", glowColor: "#28a848" },
  { slug: "space-tour", name: "Space Tours", file: "space-tour.png", glowColor: "#881878" },
  { slug: "ovejita", name: "Ovejita", file: "ovejita.png", glowColor: "#383898" },
  { slug: "kingo", name: "Kingo", file: "kingo.png", glowColor: "#d80818" },
  { slug: "salome", name: "Salomé", file: "salome.png", glowColor: "#64748b" },
  { slug: "belvita", name: "Belvita", file: "belvita.png", glowColor: "#088838" },
  { slug: "jac-autos", name: "JAC Autos", file: "jac-autos.png", glowColor: "#334155" },
  { slug: "muba-cosmeticos", name: "Muba Cosméticos", file: "muba-cosmeticos.png", glowColor: "#1e293b" },
  { slug: "printer-group-ve", name: "Printer Group", file: "printer-group-ve.png", glowColor: "#e83828" },
  { slug: "twins", name: "Twins", file: "twins.png", glowColor: "#f472b6" },
  { slug: "by-angelica-rivera", name: "Angélica Rivera", file: "by-angelica-rivera.png", glowColor: "#e8a838" },
  { slug: "jenaf-studios", name: "Jenaf Studio", file: "jenaf-studios.png", glowColor: "#b89878" },
  { slug: "balu", name: "Balú", file: "balu.png", glowColor: "#0f172a" },
  { slug: "jadu", name: "JADU", file: "jadu.png", glowColor: "#1f2937" },
  { slug: "ferrara", name: "Ferrara", file: "ferrara.png", glowColor: "#334155" },
  { slug: "gina", name: "GINA", file: "gina.png", glowColor: "#1e293b" },
  { slug: "naida-hogar", name: "Naida Hogar", file: "naida-hogar.png", glowColor: "#475569" },
  { slug: "most-wanted", name: "Most Wanted", file: "most-wanted.png", glowColor: "#111827" },
  { slug: "consagro", name: "Consagro", file: "consagro.png", glowColor: "#0f172a" },
  { slug: "keiko", name: "Keiko", file: "keiko.png", glowColor: "#38bdf8" },
  { slug: "spa-manos", name: "Spa Manos", file: "spa-manos.png", glowColor: "#0ea5e9" },
  { slug: "alejandria-sunglass", name: "Alejandría Sunglass", file: "alejandria-sunglass.png", glowColor: "#887838" },
];

// Medidas 100% reales de Dubraska Soto (corrigiendo placeholders del borrador PDF según Regla #4)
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

export interface PricingItem {
  id: string;
  featured?: boolean;
  priceNum?: number;
  secondaryPriceNum?: number;
  priceSuffix?: string;
  es: {
    badge: string;
    title: string;
    priceNote: string;
    details: string[];
    ctaLabel: string;
    whatsappMessage: string;
  };
  en: {
    badge: string;
    title: string;
    priceNote: string;
    details: string[];
    ctaLabel: string;
    whatsappMessage: string;
  };
}

export const PRICING_ITEMS: PricingItem[] = [
  {
    id: "pauta-medio-dia",
    priceNum: 300,
    priceSuffix: "$",
    es: {
      badge: "Producción",
      title: "Pauta campaña medio día",
      priceNote: "300$ (bss€)",
      details: ["Jornada de medio día en estudio o locación", "Dirección de pose y lectura de prendas"],
      ctaLabel: "Reservar medio día",
      whatsappMessage:
        "Hola Dubraska, vi tus tarifas privadas y deseo reservar una Pauta de campaña medio día (300$ bss€). ¿Qué fechas tienes disponibles?",
    },
    en: {
      badge: "Production",
      title: "Half-day campaign shoot",
      priceNote: "$300 (bss€)",
      details: ["Half-day session on studio or location", "Posing mastery & fashion styling awareness"],
      ctaLabel: "Book half day",
      whatsappMessage:
        "Hi Dubraska, I reviewed your private rate card and would like to book a Half-day campaign shoot ($300 bss€). What dates are open?",
    },
  },
  {
    id: "pauta-dia-completo",
    featured: true,
    priceNum: 550,
    priceSuffix: "$",
    es: {
      badge: "Más elegido",
      title: "Pauta campaña día completo",
      priceNote: "550$ (bss€)",
      details: ["Jornada completa para lookbooks y campañas", "Múltiples cambios de outfit y presencia editorial"],
      ctaLabel: "Reservar día completo",
      whatsappMessage:
        "Hola Dubraska, me interesa contratar una Pauta de campaña día completo (550$ bss€) para nuestra próxima colección.",
    },
    en: {
      badge: "Most popular",
      title: "Full-day campaign shoot",
      priceNote: "$550 (bss€)",
      details: ["Full-day production for lookbooks & campaigns", "Multiple outfit changes & editorial direction"],
      ctaLabel: "Book full day",
      whatsappMessage:
        "Hi Dubraska, I'd love to book a Full-day campaign shoot ($550 bss€) for our upcoming collection.",
    },
  },
  {
    id: "grabacion-video",
    priceNum: 120,
    priceSuffix: "$",
    es: {
      badge: "Video",
      title: "Grabación de video (1 video)",
      priceNote: "120$ · A partir de tres (paquete) (bss€)",
      details: ["Pieza audiovisual profesional lista para marca", "Disponible en paquete a partir de 3 videos"],
      ctaLabel: "Cotizar paquete de videos",
      whatsappMessage:
        "Hola Dubraska, quiero cotizar el paquete de Grabación de video (120$ por video, a partir de 3 piezas) visto en tu tarifario privado.",
    },
    en: {
      badge: "Video",
      title: "Video production (1 video)",
      priceNote: "$120 · Package starting at 3 videos (bss€)",
      details: ["Polished commercial video ready for brand use", "Package pricing starting from 3 videos"],
      ctaLabel: "Quote video package",
      whatsappMessage:
        "Hi Dubraska, I'd like to quote the Video production package ($120 per video, starting at 3 videos) from your rate card.",
    },
  },
  {
    id: "reel-compartido",
    featured: true,
    priceNum: 350,
    priceSuffix: "$",
    es: {
      badge: "Colaboración",
      title: "Reel compartido con marca",
      priceNote: "350$ (bss€)",
      details: ["Producción integral + publicación en colaboración", "Alcance orgánico compartido en @dubraskaso"],
      ctaLabel: "Agendar Reel compartido",
      whatsappMessage:
        "Hola Dubraska, nos gustaría agendar un Reel compartido con nuestra marca (350$ bss€). ¿Podemos coordinar el guion?",
    },
    en: {
      badge: "Collab",
      title: "Brand collab Reel",
      priceNote: "$350 (bss€)",
      details: ["Full production + Instagram collab post", "Shared organic reach on @dubraskaso"],
      ctaLabel: "Book collab Reel",
      whatsappMessage:
        "Hi Dubraska, we'd like to book a Brand collab Reel ($350 bss€). Can we coordinate the concept and dates?",
    },
  },
  {
    id: "carrusel-fotos",
    priceNum: 250,
    secondaryPriceNum: 300,
    priceSuffix: "$",
    es: {
      badge: "Fotografía",
      title: "1 carrusel de fotos",
      priceNote: "250$ (bss€) · Si se comparte con marca 300$",
      details: ["Carrusel fotográfico curado con estética editorial", "Opción de colaboración directa en perfil por 300$"],
      ctaLabel: "Solicitar carrusel",
      whatsappMessage:
        "Hola Dubraska, me interesa contratar 1 carrusel de fotos (250$ / 300$ compartido con marca). ¿Me cuentas disponibilidad?",
    },
    en: {
      badge: "Photography",
      title: "1 photo carousel",
      priceNote: "$250 (bss€) · $300 shared with brand",
      details: ["Editorial curated photo carousel", "Optional brand collaboration post for $300"],
      ctaLabel: "Book photo carousel",
      whatsappMessage:
        "Hi Dubraska, I'd like to book 1 photo carousel ($250 / $300 shared with brand). What is your availability?",
    },
  },
  {
    id: "solo-historias",
    priceNum: 150,
    priceSuffix: "$",
    es: {
      badge: "Stories",
      title: "Solo historias (3)",
      priceNote: "150$ (bss€)",
      details: ["Secuencia orgánica de 3 historias con mención", "Enlace directo o etiqueta a tu marca"],
      ctaLabel: "Reservar 3 historias",
      whatsappMessage:
        "Hola Dubraska, quisiera reservar el bloque de Solo historias (3 historias · 150$ bss€) para dar visibilidad a mi marca.",
    },
    en: {
      badge: "Stories",
      title: "Stories only (3)",
      priceNote: "$150 (bss€)",
      details: ["Authentic 3-story sequence with brand mention", "Direct link or tag to your brand"],
      ctaLabel: "Book 3 stories",
      whatsappMessage:
        "Hi Dubraska, I'd like to reserve the Stories only set (3 stories · $150 bss€) for my brand.",
    },
  },
  {
    id: "imagen-exclusividad",
    es: {
      badge: "Contrato",
      title: "Imagen de marca con exclusividad",
      priceNote: "Contrato (negociable)",
      details: ["Representación oficial y coherencia visual continua", "Alcance, duración y entregables a medida"],
      ctaLabel: "Conversar exclusividad",
      whatsappMessage:
        "Hola Dubraska, estamos interesados en una propuesta de Imagen de marca con exclusividad por contrato. ¿Cuándo podemos conversar?",
    },
    en: {
      badge: "Contract",
      title: "Exclusive brand ambassador",
      priceNote: "Contract (negotiable)",
      details: ["Official representation & cohesive brand storytelling", "Custom duration, usage rights & deliverables"],
      ctaLabel: "Discuss exclusivity",
      whatsappMessage:
        "Hi Dubraska, we'd love to discuss an Exclusive brand ambassador contract with you.",
    },
  },
  {
    id: "comerciales-videoclips",
    priceNum: 350,
    secondaryPriceNum: 600,
    priceSuffix: "$",
    es: {
      badge: "Actuación & Cine",
      title: "Comerciales y videoclips",
      priceNote: "Media pauta 350$ · Pauta completa 600$ (bss€)",
      details: ["Interpretación escénica y expresión natural en cámara", "Ideal para spots publicitarios y videoclips"],
      ctaLabel: "Cotizar comercial / videoclip",
      whatsappMessage:
        "Hola Dubraska, te escribo para cotizar tu participación en Comerciales / Videoclips (350$ media pauta / 600$ pauta completa).",
    },
    en: {
      badge: "Acting & Film",
      title: "Commercials & music videos",
      priceNote: "Half call $350 · Full call $600 (bss€)",
      details: ["Expressive on-camera acting & set presence", "Ideal for commercial spots and music videos"],
      ctaLabel: "Book commercial / video",
      whatsappMessage:
        "Hi Dubraska, I'd like to inquire about Commercials & music videos ($350 half call / $600 full call).",
    },
  },
  {
    id: "cubrir-eventos",
    priceNum: 300,
    priceSuffix: "$",
    es: {
      badge: "En vivo",
      title: "Cubrir eventos (3 horas)",
      priceNote: "300$ (bss€)",
      details: ["Cobertura ágil de lanzamientos y alfombra roja", "Entrevistas, cápsulas y stories en tiempo real"],
      ctaLabel: "Agendar cobertura de evento",
      whatsappMessage:
        "Hola Dubraska, queremos contratarte para Cubrir un evento (3 horas · 300$ bss€). Te comparto fecha y detalles.",
    },
    en: {
      badge: "Live",
      title: "Event coverage (3 hours)",
      priceNote: "$300 (bss€)",
      details: ["Red-carpet, launch & corporate live coverage", "Interviews, recaps & real-time stories"],
      ctaLabel: "Book event coverage",
      whatsappMessage:
        "Hi Dubraska, we'd love to book you for Event coverage (3 hours · $300 bss€). Here are the event details.",
    },
  },
  {
    id: "propuesta-especial",
    es: {
      badge: "A medida",
      title: "Cliente con propuesta especial",
      priceNote: "SE CONVERSA",
      details: ["Paquetes personalizados según objetivos de campaña", "Alianzas creativas, lanzamientos o producciones especiales"],
      ctaLabel: "Enviar propuesta especial",
      whatsappMessage:
        "Hola Dubraska, tengo una propuesta especial personalizada para tu marca/perfil y me encantaría conversarla contigo.",
    },
    en: {
      badge: "Custom",
      title: "Special custom proposal",
      priceNote: "LET'S TALK",
      details: ["Tailored packages built around campaign goals", "Creative alliances, launches & special productions"],
      ctaLabel: "Send custom proposal",
      whatsappMessage:
        "Hi Dubraska, I have a special custom campaign proposal and would love to discuss it with you.",
    },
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

export const POLAS_PHOTOS: string[] = Array.from(
  { length: 17 },
  (_, i) => `assets/polas/pola_${String(i + 1).padStart(2, "0")}.jpg`,
);
