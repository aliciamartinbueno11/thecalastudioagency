export const site = {
  name: "Cala Studio",
  tagline: "Marketing con cabeza.",
  title: "Cala Studio | Agencia de marketing digital en Nerja, Axarquía y Málaga",
  description:
    "Agencia de marketing digital en Nerja. Estrategia, redes sociales, publicidad, web y branding para negocios de la Axarquía, Málaga y la Costa del Sol.",
  // Cambia el dominio en la variable de entorno NEXT_PUBLIC_SITE_URL al publicar.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://thecalastudio.com",
  locale: "es_ES",
  email: "hola@thecalastudio.com",
  phone: "",
  /**
   * WhatsApp del negocio, con prefijo de país y sin espacios ni «+» (p. ej. "34600000000").
   * Vacío = no se muestra el botón. Usa un número del negocio, no uno personal.
   */
  whatsapp: "34673164549",
  whatsappMessage: "Hola, vengo de la web de Cala Studio y me gustaría contaros mi proyecto.",
  // Coordenadas de Nerja redondeadas al minuto (~1,5 km): identifican el pueblo, no una dirección
  // Solo el pueblo: Cala Studio no tiene local abierto al público
  location: "Nerja, Málaga",
  address: { locality: "Nerja", region: "Málaga", country: "ES" },
  // Zonas de trabajo, de lo más cercano a lo más lejano
  areas: ["Nerja", "Axarquía", "Málaga", "Costa del Sol"],
  social: {
    instagram: "https://www.instagram.com/calastudio.agency/",
    linkedin: "https://www.linkedin.com/company/the-cala-studio",
  },
} as const;

export const mainNav = [
  { label: "Inicio", href: "/" },
  { label: "Servicios", href: "/servicios" },
  { label: "Proyectos", href: "/proyectos" },
  { label: "Bodas", href: "/bodas" },
  { label: "Blog", href: "/blog" },
  { label: "Nosotros", href: "/nosotros" },
  { label: "Contacto", href: "/contacto" },
] as const;

export const legalNav = [
  { label: "Aviso legal", href: "/aviso-legal" },
  { label: "Política de privacidad", href: "/privacidad" },
  { label: "Cookies", href: "/cookies" },
] as const;

export const cta = {
  primary: { label: "Cuéntanos tu proyecto", href: "/contacto" },
  secondary: { label: "Ver servicios", href: "/servicios" },
  // Versión corta para la cabecera (cabe en móvil)
  quote: { label: "Pedir presupuesto", short: "Presupuesto", href: "/contacto" },
} as const;

/** Enlace de WhatsApp con mensaje inicial, o null si no hay número configurado */
export function whatsappUrl(message: string = site.whatsappMessage) {
  const n = site.whatsapp.replace(/\D/g, "");
  return n ? `https://wa.me/${n}?text=${encodeURIComponent(message)}` : null;
}
