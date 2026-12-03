import { services } from './services.js';

/**
 * Metadatos SEO por ruta. Lo usan:
 *  - el hook useSeo (en el navegador)
 *  - scripts/postbuild.mjs (HTML estático por ruta, sitemap.xml)
 */
export const staticRoutes = [
  {
    path: '/',
    title: 'NEXORA MEDIA | Páginas web profesionales para negocios en Pontevedra y Galicia',
    description:
      'Diseño de páginas web profesionales con IA para autónomos, comercios y pequeños negocios de Pontevedra, Galicia y toda España. Webs desde 149 € (precio orientativo).',
    priority: '1.0',
  },
  {
    path: '/servicios',
    title: 'Servicios de diseño web | NEXORA MEDIA',
    description:
      'Webs corporativas, landing pages, rediseño, tiendas online, reservas, mantenimiento y SEO técnico básico para pequeños negocios.',
    priority: '0.9',
  },
  {
    path: '/sectores',
    title: 'Webs por sectores: restaurantes, peluquerías, talleres y comercios | NEXORA MEDIA',
    description:
      'Soluciones web adaptadas a restaurantes, cafeterías, peluquerías, centros de estética, talleres, comercios, autónomos y pequeñas empresas.',
    priority: '0.8',
  },
  {
    path: '/precios',
    title: 'Precios de páginas web desde 149 € | NEXORA MEDIA',
    description:
      'Paquetes orientativos: Web Esencial desde 149 €, Web Profesional desde 299 €, Web Avanzada desde 499 € y tienda online con presupuesto personalizado.',
    priority: '0.9',
  },
  {
    path: '/portfolio',
    title: 'Portfolio y demostraciones conceptuales | NEXORA MEDIA',
    description:
      'Demostraciones conceptuales de webs para restaurante, peluquería, taller mecánico y tienda de belleza diseñadas por NEXORA MEDIA.',
    priority: '0.7',
  },
  {
    path: '/como-trabajamos',
    title: 'Cómo trabajamos | NEXORA MEDIA',
    description:
      'Nuestro proceso: escuchamos tu idea, presupuesto claro por escrito, diseño y desarrollo, revisión contigo y publicación.',
    priority: '0.6',
  },
  {
    path: '/preguntas-frecuentes',
    title: 'Preguntas frecuentes sobre tu página web | NEXORA MEDIA',
    description:
      'Resolvemos dudas sobre precios, dominio, alojamiento, plazos, contenidos, SEO y mantenimiento de tu página web.',
    priority: '0.6',
  },
  {
    path: '/contacto',
    title: 'Solicitar presupuesto de página web | NEXORA MEDIA',
    description:
      'Cuéntanos tu proyecto y te preparamos un presupuesto de página web ajustado a tu negocio, sin compromiso.',
    priority: '0.9',
  },
  {
    path: '/aviso-legal',
    title: 'Aviso legal | NEXORA MEDIA',
    description: 'Aviso legal del sitio web de NEXORA MEDIA.',
    priority: '0.2',
  },
  {
    path: '/privacidad',
    title: 'Política de privacidad | NEXORA MEDIA',
    description: 'Información sobre el tratamiento de datos personales en el sitio web de NEXORA MEDIA.',
    priority: '0.2',
  },
  {
    path: '/cookies',
    title: 'Política de cookies | NEXORA MEDIA',
    description: 'Información sobre el uso de cookies y tecnologías similares en el sitio web de NEXORA MEDIA.',
    priority: '0.2',
  },
];

export const serviceRoutes = services.map((s) => ({
  path: `/servicios/${s.slug}`,
  title: `${s.title} | NEXORA MEDIA`,
  description: s.summary,
  priority: '0.7',
}));

export const allRoutes = [...staticRoutes, ...serviceRoutes];

export const notFoundMeta = {
  title: 'Página no encontrada | NEXORA MEDIA',
  description: 'La página que buscas no existe o ha cambiado de dirección.',
};

export const getRouteMeta = (path) => {
  const clean = path !== '/' ? path.replace(/\/+$/, '') : '/';
  return allRoutes.find((r) => r.path === clean);
};
