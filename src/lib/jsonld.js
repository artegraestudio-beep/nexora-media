import { SITE, CONTACT, LEGAL, isConfigured } from '../config/site.js';
import { services } from '../data/services.js';

/**
 * JSON-LD de ProfessionalService. Solo incluye datos conocidos:
 * los campos no configurados (teléfono, correo, dirección) se OMITEN, nunca se inventan.
 */
export function buildOrganizationJsonLd(siteUrl = SITE.url) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${siteUrl}/#organization`,
    name: SITE.name,
    description: SITE.description,
    url: `${siteUrl}/`,
    logo: `${siteUrl}/favicon.svg`,
    image: `${siteUrl}/og-image.png`,
    inLanguage: SITE.lang,
    knowsLanguage: ['es'],
    areaServed: SITE.areaServed.map((name) => ({ '@type': name === 'España' ? 'Country' : 'AdministrativeArea', name })),
    priceRange: 'Desde 149 €',
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Servicios de diseño web',
      itemListElement: services.map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: s.title, url: `${siteUrl}/servicios/${s.slug}/` },
      })),
    },
  };
  if (isConfigured(CONTACT.email)) data.email = CONTACT.email;
  if (isConfigured(CONTACT.phone)) data.telephone = CONTACT.phone;
  if (isConfigured(LEGAL.address)) data.address = LEGAL.address;
  if (isConfigured(LEGAL.ownerName)) data.legalName = LEGAL.ownerName;
  const sameAs = Object.values(CONTACT.social).filter(isConfigured);
  if (sameAs.length) data.sameAs = sameAs;
  return data;
}
