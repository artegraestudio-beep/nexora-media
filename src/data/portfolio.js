/**
 * PORTFOLIO
 * ------------------------------------------------------------------
 * type: 'concept' -> demostración conceptual creada por NEXORA MEDIA (NO es un cliente).
 * type: 'client'  -> trabajo real para un cliente. Solo añadir con permiso del cliente
 *                    y con datos verificables (url pública, año, etc.).
 *
 * Para añadir un trabajo real, copia este modelo:
 * {
 *   slug: 'nombre-del-proyecto',
 *   type: 'client',
 *   title: 'Nombre del negocio',
 *   sector: 'Restaurante',
 *   year: 2027,
 *   summary: 'Qué se hizo, en una frase.',
 *   url: 'https://web-del-cliente.es',   // opcional
 *   image: '/portfolio/nombre.webp',      // opcional, en /public/portfolio
 *   services: ['diseno-web-corporativo'],
 *   theme: { bg: '#...', accent: '#...', text: '#...' },
 * }
 */
export const portfolio = [
  {
    slug: 'demo-restaurante',
    type: 'concept',
    title: 'Restaurante «Brasa & Ría»',
    sector: 'Restaurante',
    summary: 'Concepto de web para un restaurante de cocina gallega: carta, horarios, ubicación y reservas.',
    services: ['webs-para-restaurantes'],
    mock: {
      layout: 'restaurant',
      brand: 'BRASA & RÍA',
      headline: 'Cocina de mercado junto a la ría',
      cta: 'Reservar mesa',
      nav: ['Carta', 'Horarios', 'Reservas'],
      items: ['Pulpo á feira', 'Zamburiñas', 'Tarta de Santiago'],
    },
    theme: { bg: '#1a0f0a', surface: '#2a1a12', accent: '#e0893b', text: '#f8ece0' },
  },
  {
    slug: 'demo-peluqueria',
    type: 'concept',
    title: 'Peluquería «Aura Studio»',
    sector: 'Peluquería',
    summary: 'Concepto de web para un salón de peluquería: servicios, galería de estilos y cita online.',
    services: ['webs-para-peluquerias-y-estetica'],
    mock: {
      layout: 'salon',
      brand: 'AURA STUDIO',
      headline: 'Tu estilo, en buenas manos',
      cta: 'Pedir cita',
      nav: ['Servicios', 'Estilos', 'Cita'],
      items: ['Corte y peinado', 'Color', 'Tratamientos'],
    },
    theme: { bg: '#f6efe9', surface: '#ffffff', accent: '#b0705a', text: '#2b1d18' },
  },
  {
    slug: 'demo-taller',
    type: 'concept',
    title: 'Taller «Motor Norte»',
    sector: 'Taller mecánico',
    summary: 'Concepto de web para un taller mecánico: servicios, presupuesto rápido y contacto directo.',
    services: ['webs-para-talleres-y-comercios'],
    mock: {
      layout: 'garage',
      brand: 'MOTOR NORTE',
      headline: 'Mecánica de confianza',
      cta: 'Pedir presupuesto',
      nav: ['Servicios', 'Taller', 'Contacto'],
      items: ['Revisión', 'Neumáticos', 'Diagnosis'],
    },
    theme: { bg: '#0f1214', surface: '#1b2024', accent: '#f2c230', text: '#eef1f3' },
  },
  {
    slug: 'demo-tienda-belleza',
    type: 'concept',
    title: 'Tienda de belleza «Lúa Cosmética»',
    sector: 'Tienda de belleza',
    summary: 'Concepto de tienda online de cosmética: catálogo, fichas de producto y carrito.',
    services: ['tiendas-online'],
    mock: {
      layout: 'shop',
      brand: 'LÚA',
      headline: 'Cosmética natural',
      cta: 'Ver productos',
      nav: ['Tienda', 'Rituales', 'Cesta'],
      items: ['Sérum', 'Crema', 'Aceite'],
    },
    theme: { bg: '#eef3ef', surface: '#ffffff', accent: '#4f7d66', text: '#1d2a24' },
  },
];
