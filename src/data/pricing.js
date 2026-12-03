/**
 * Paquetes orientativos. Los precios son "desde" y el alcance final se
 * concreta siempre en un presupuesto por escrito.
 * `price: null` = presupuesto personalizado.
 */
export const plans = [
  {
    id: 'esencial',
    name: 'Web Esencial',
    price: 149,
    highlight: true,
    badge: 'Oferta de lanzamiento',
    description: 'Para empezar a tener presencia profesional en Internet con lo imprescindible.',
    features: [
      'Diseño responsive (móvil, tablet y ordenador)',
      'Presentación del negocio',
      'Servicios',
      'Horarios',
      'Ubicación',
      'Botones de contacto',
      'Enlaces a redes sociales',
      'Diseño profesional',
    ],
    scope: 'Web de una página (one-page) con secciones. Alcance exacto en presupuesto.',
  },
  {
    id: 'profesional',
    name: 'Web Profesional',
    price: 299,
    description: 'Para negocios que necesitan explicar mejor sus servicios y captar solicitudes.',
    features: [
      'Todo lo de la Web Esencial',
      'Varias páginas o secciones ampliadas',
      'Formulario de contacto conectado a un servicio de formularios',
      'Galería de imágenes',
      'SEO técnico básico (metadatos, sitemap, estructura)',
    ],
    scope: 'Número de páginas y secciones definido en presupuesto.',
  },
  {
    id: 'avanzada',
    name: 'Web Avanzada',
    price: 499,
    description: 'Para proyectos con más contenido o integraciones con herramientas externas.',
    features: [
      'Todo lo de la Web Profesional',
      'Más páginas y contenidos a medida',
      'Integración con herramientas externas (reservas, mapas, redes…) cuando sea posible',
      'Landing page adicional para campañas',
      'Revisión de rendimiento y accesibilidad',
    ],
    scope: 'Integraciones concretas y su coste externo, siempre en presupuesto.',
  },
  {
    id: 'tienda',
    name: 'Tienda online',
    price: null,
    description: 'Venta online de productos con catálogo, pagos y envíos.',
    features: [
      'Estudio de necesidades y plataforma',
      'Catálogo y fichas de producto',
      'Configuración de pagos y envíos',
      'Formación básica de gestión',
    ],
    scope: 'Presupuesto personalizado según catálogo, pagos y envíos.',
  },
];

/** Conceptos que NO están incluidos en los paquetes y se presupuestan aparte. */
export const exclusions = [
  'Dominio propio (registro y renovación anual)',
  'Alojamiento premium o de pago',
  'Servicios externos (reservas, pasarelas de pago, correo profesional, herramientas de terceros)',
  'Fotografías premium o sesiones fotográficas',
  'Redacción de textos especiales o profesionales',
  'Mantenimiento y actualizaciones posteriores a la entrega',
];
