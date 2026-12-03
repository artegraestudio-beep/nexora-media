/**
 * Servicios de NEXORA MEDIA.
 * Datos puros (sin JSX) para poder migrarlos en el futuro a una base de datos
 * (tabla `services`, ver docs/ADMIN_ARCHITECTURE.md).
 *
 * `pricing`: 'pack' = encaja en los paquetes orientativos; 'quote' = presupuesto individual.
 */
export const services = [
  {
    slug: 'diseno-web-corporativo',
    title: 'Diseño de páginas web corporativas',
    shortTitle: 'Web corporativa',
    icon: 'layout',
    tag: 'Presencia',
    summary:
      'Una web que presenta tu negocio con claridad: quién eres, qué ofreces, dónde estás y cómo contactar contigo.',
    intro:
      'La web corporativa es la carta de presentación de tu negocio en Internet. La diseñamos a medida de tu actividad, adaptada al móvil y con una estructura pensada para que quien llegue entienda en segundos lo que haces y te contacte.',
    includes: [
      'Diseño a medida adaptado a móvil, tablet y ordenador',
      'Secciones de presentación, servicios y contacto',
      'Botones de llamada a la acción bien visibles',
      'Estructura preparada para buscadores (SEO on-page básico)',
      'Integración de mapa de ubicación y enlaces a redes sociales',
    ],
    idealFor: ['Autónomos y profesionales', 'Pequeñas empresas', 'Negocios que todavía no tienen web'],
    pricing: 'pack',
  },
  {
    slug: 'landing-pages',
    title: 'Landing pages comerciales',
    shortTitle: 'Landing pages',
    icon: 'target',
    tag: 'Conversión',
    summary:
      'Páginas enfocadas en un único objetivo: una promoción, un servicio o una campaña que convierta visitas en contactos.',
    intro:
      'Una landing page elimina distracciones y guía al visitante hacia una sola acción: pedir información, reservar o llamar. Ideal para campañas en redes sociales, anuncios o el lanzamiento de un servicio concreto.',
    includes: [
      'Mensaje comercial claro y orientado a la acción',
      'Estructura persuasiva: problema, solución, beneficios y llamada a la acción',
      'Formulario o botón de contacto destacado',
      'Diseño rápido y ligero, pensado primero para móvil',
    ],
    idealFor: ['Campañas y promociones', 'Lanzamiento de un servicio', 'Captación de contactos'],
    pricing: 'pack',
  },
  {
    slug: 'rediseno-web',
    title: 'Rediseño de páginas web antiguas',
    shortTitle: 'Rediseño web',
    icon: 'refresh',
    tag: 'Renovación',
    summary:
      'Renovamos webs anticuadas o que no se ven bien en el móvil para que transmitan la confianza que merece tu negocio.',
    intro:
      'Si tu web tiene años, carga lenta o no se adapta al móvil, probablemente está perdiendo clientes. Analizamos lo que tienes, conservamos lo que funciona y la modernizamos con un diseño actual y una estructura más clara.',
    includes: [
      'Revisión de la web actual y propuesta de mejora',
      'Nuevo diseño moderno y adaptado a todos los dispositivos',
      'Reorganización de contenidos para que se entiendan mejor',
      'Cuidado de las direcciones existentes para no perder visibilidad (cuando sea técnicamente posible)',
    ],
    idealFor: ['Webs con más de 4-5 años', 'Webs que no se ven bien en el móvil', 'Negocios que han cambiado de imagen'],
    pricing: 'pack',
  },
  {
    slug: 'tiendas-online',
    title: 'Tiendas online',
    shortTitle: 'Tiendas online',
    icon: 'cart',
    tag: 'Venta online',
    summary:
      'Vende tus productos en Internet con una tienda clara, segura y fácil de gestionar. Presupuesto personalizado.',
    intro:
      'Cada tienda online es diferente: número de productos, pasarela de pago, envíos, impuestos o gestión de stock. Por eso estudiamos tu caso y te preparamos una propuesta a medida, recomendándote la plataforma que mejor encaje con tu negocio y tu presupuesto.',
    includes: [
      'Análisis de necesidades y elección de plataforma',
      'Diseño del catálogo y de las fichas de producto',
      'Configuración de pagos y envíos según el servicio elegido',
      'Formación básica para que gestiones tu tienda',
    ],
    idealFor: ['Comercios locales que quieren vender online', 'Marcas propias', 'Venta de productos o bonos'],
    pricing: 'quote',
    note: 'Las plataformas de comercio electrónico, pasarelas de pago y servicios de envío pueden tener costes propios que se detallan en el presupuesto.',
  },
  {
    slug: 'sistemas-de-reservas',
    title: 'Sistemas de reservas y citas',
    shortTitle: 'Reservas y citas',
    icon: 'calendar',
    tag: 'Automatización',
    summary:
      'Permite que tus clientes reserven mesa o pidan cita desde la web, integrando la herramienta de reservas que mejor te encaje.',
    intro:
      'Integramos en tu web un sistema de reservas o citas para que tus clientes puedan reservar en cualquier momento. Te ayudamos a elegir entre soluciones existentes (algunas con plan gratuito) o a estudiar un desarrollo a medida si tu negocio lo necesita.',
    includes: [
      'Estudio de la herramienta de reservas más adecuada',
      'Integración visual con el diseño de tu web',
      'Botones de reserva visibles en todas las páginas clave',
    ],
    idealFor: ['Peluquerías y centros de estética', 'Restaurantes', 'Profesionales con agenda de citas'],
    pricing: 'quote',
    note: 'Las herramientas de reservas de terceros pueden tener cuotas propias. Se presupuesta de forma individual.',
  },
  {
    slug: 'webs-para-restaurantes',
    title: 'Webs para restaurantes y cafeterías',
    shortTitle: 'Restaurantes',
    icon: 'utensils',
    tag: 'Hostelería',
    summary:
      'Carta, horarios, ubicación y reservas a un toque. Una web que abre el apetito antes de cruzar la puerta.',
    intro:
      'Tus clientes buscan en el móvil dónde comer. Diseñamos webs para restaurantes y cafeterías con la información que de verdad importa: la carta, los horarios, cómo llegar y cómo reservar o llamar.',
    includes: [
      'Carta o menú fácil de leer en el móvil',
      'Horarios, ubicación con mapa y botón para llamar',
      'Galería de platos y del local (con tus fotografías)',
      'Enlace a reservas o pedidos si ya utilizas una plataforma',
    ],
    idealFor: ['Restaurantes', 'Cafeterías y bares', 'Panaderías y obradores'],
    pricing: 'pack',
  },
  {
    slug: 'webs-para-peluquerias-y-estetica',
    title: 'Webs para peluquerías y centros de estética',
    shortTitle: 'Peluquerías y estética',
    icon: 'sparkle',
    tag: 'Belleza',
    summary:
      'Una imagen cuidada que refleje el estilo de tu salón, con tus servicios, precios y un acceso directo para pedir cita.',
    intro:
      'En belleza, la imagen lo es todo. Creamos webs elegantes para peluquerías, barberías y centros de estética que muestran tus servicios y tu estilo, y facilitan que te pidan cita.',
    includes: [
      'Listado de servicios con descripción y precios (si lo deseas)',
      'Galería de trabajos con tus fotografías',
      'Botón de cita o enlace a tu sistema de reservas',
      'Enlaces a Instagram y otras redes',
    ],
    idealFor: ['Peluquerías y barberías', 'Centros de estética', 'Uñas, pestañas y tratamientos'],
    pricing: 'pack',
  },
  {
    slug: 'webs-para-talleres-y-comercios',
    title: 'Webs para talleres y comercios',
    shortTitle: 'Talleres y comercios',
    icon: 'wrench',
    tag: 'Negocio local',
    summary:
      'Transmite confianza y profesionalidad: servicios, especialidades, horarios y contacto directo para tu taller o tienda.',
    intro:
      'Talleres mecánicos, ferreterías, tiendas de barrio… Una web clara ayuda a que te encuentren y confíen en ti antes de visitarte. Destacamos lo que te diferencia y ponemos el contacto a un toque.',
    includes: [
      'Presentación de servicios, especialidades o marcas',
      'Horarios, ubicación y botón para llamar o escribir',
      'Formulario de solicitud de presupuesto o cita',
      'Diseño sobrio y profesional que genera confianza',
    ],
    idealFor: ['Talleres mecánicos', 'Comercios locales', 'Servicios técnicos y reparaciones'],
    pricing: 'pack',
  },
  {
    slug: 'mantenimiento-web',
    title: 'Mantenimiento y actualizaciones',
    shortTitle: 'Mantenimiento',
    icon: 'shield',
    tag: 'Evolución',
    summary:
      'Cambios de contenido, nuevas secciones y revisiones técnicas para que tu web siga al día. Se presupuesta aparte.',
    intro:
      'Una web no se termina el día que se publica. Te ayudamos a mantenerla actualizada: cambios de horarios, nuevos servicios, ofertas o mejoras técnicas, según lo que acordemos.',
    includes: [
      'Cambios de textos, imágenes, horarios y precios',
      'Nuevas secciones o páginas',
      'Revisión periódica de funcionamiento (según plan acordado)',
    ],
    idealFor: ['Negocios sin tiempo para gestionar su web', 'Webs con contenido que cambia a menudo'],
    pricing: 'quote',
    note: 'El mantenimiento no está incluido en los paquetes y se presupuesta por horas o con un plan mensual.',
  },
  {
    slug: 'seo-tecnico-basico',
    title: 'Optimización SEO técnica básica',
    shortTitle: 'SEO técnico básico',
    icon: 'search',
    tag: 'Visibilidad',
    summary:
      'Dejamos tu web técnicamente preparada para Google: metadatos, estructura, velocidad, sitemap y datos estructurados.',
    intro:
      'El SEO técnico básico consiste en que Google pueda leer y entender bien tu web. No prometemos posiciones concretas —nadie puede garantizarlas—, pero sí una base técnica correcta sobre la que crecer.',
    includes: [
      'Títulos y descripciones optimizados por página',
      'Estructura de encabezados y URLs limpias',
      'Sitemap, robots.txt y datos estructurados',
      'Revisión de velocidad y adaptación móvil',
      'Orientación para crear tu perfil de Google Business Profile',
    ],
    idealFor: ['Webs nuevas', 'Webs que no aparecen en Google', 'Negocios locales'],
    pricing: 'pack',
    note: 'No se garantizan posiciones en buscadores. Estrategias SEO avanzadas o de contenidos se presupuestan aparte.',
  },
];

export const getService = (slug) => services.find((s) => s.slug === slug);
