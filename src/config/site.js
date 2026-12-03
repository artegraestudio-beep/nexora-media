/**
 * CONFIGURACIÓN CENTRAL DE NEXORA MEDIA
 * ------------------------------------------------------------------
 * Este es el ÚNICO archivo que hay que editar para conectar la web con
 * datos reales. Todo lo que está vacío ('') se considera PENDIENTE y la
 * web lo oculta o muestra un aviso honesto. NO inventes datos.
 *
 * Archivo JavaScript puro (sin JSX) para que también lo puedan leer los
 * scripts de compilación (sitemap, metadatos, JSON-LD).
 */

// Permite sobrescribir algunos valores con variables de entorno VITE_* al compilar
// (útil para GitHub Actions). Si no existen, se usan los valores de este archivo.
const env = (typeof import.meta !== 'undefined' && import.meta.env) || {};
const fromEnv = (key, fallback) => (typeof env[key] === 'string' && env[key].trim() ? env[key].trim() : fallback);

export const SITE = {
  name: 'NEXORA MEDIA',
  tagline: 'Ideas digitales. Presencia real.',
  description:
    'NEXORA MEDIA diseña y desarrolla páginas web profesionales con ayuda de herramientas de inteligencia artificial para autónomos, comercios y pequeños negocios de Pontevedra, Galicia y toda España. Webs desde 149 € (precio orientativo).',
  locale: 'es_ES',
  lang: 'es-ES',

  // URL pública definitiva SIN barra final. Se usa en canonical, Open Graph y sitemap.
  // Puede sobrescribirse al compilar con la variable de entorno SITE_URL.
  // Si usas dominio propio, cámbiala (p. ej. 'https://www.nexoramedia.es') y BASE_PATH=/.
  url: 'https://artegraestudio-beep.github.io/nexora-media',

  areaServed: ['Pontevedra', 'Galicia', 'España'],
};

/** Datos de contacto públicos. Vacío = pendiente (no se muestra). */
export const CONTACT = {
  email: fromEnv('VITE_CONTACT_EMAIL', 'kiddloremzzz@gmail.com'),
  // Internacional, solo dígitos, para wa.me (España +34).
  whatsappNumber: fromEnv('VITE_WHATSAPP_NUMBER', '34663821909'),
  // Teléfono visible y enlace tel:.
  phone: fromEnv('VITE_CONTACT_PHONE', '+34 663 82 19 09'),
  // Mensaje inicial que se rellena al abrir WhatsApp.
  whatsappMessage:
    'Hola, vengo de la web de NEXORA MEDIA y me gustaría pedir información sobre una página web.',
  // Redes sociales: solo se muestran las que tengan URL.
  social: {
    instagram: '',
    linkedin: '',
    facebook: '',
    tiktok: '',
  },
};

/**
 * FORMULARIO DE CONTACTO
 * Proveedor actual: FormSubmit (https://formsubmit.co/ajax/<correo>), gratuito y sin cuenta.
 * El primer envío real envía un correo de activación a ese buzón; hasta que se pulse el
 * enlace, las solicitudes no llegan. No simular envíos de prueba desde el desarrollo.
 *
 * Otros proveedores compatibles si se cambia `provider` y `endpoint`:
 *  - 'formspree'  -> 'https://formspree.io/f/XXXXXXX'
 *  - 'web3forms'  -> 'https://api.web3forms.com/submit' + accessKey
 *  - 'getform'    -> 'https://getform.io/f/XXXXXXX'
 *  - 'generic'    -> cualquier endpoint propio que acepte JSON y responda 2xx
 */
export const FORM = {
  provider: fromEnv('VITE_FORM_PROVIDER', 'formsubmit'),
  endpoint: fromEnv('VITE_FORM_ENDPOINT', 'https://formsubmit.co/ajax/kiddloremzzz@gmail.com'),
  accessKey: fromEnv('VITE_FORM_ACCESS_KEY', ''), // Solo Web3Forms. Es una clave pública de formulario, no un secreto.
  minSecondsBeforeSubmit: 4, // Antispam propio: tiempo mínimo para rellenar el formulario.
  subject: 'Nueva solicitud web — Nexora Media',
  template: 'table',
};

/** Datos legales del titular. Lo vacío se marca como [PENDIENTE] en las páginas legales.
 * El número de identificación fiscal no se guarda en este archivo ni en JSON-LD, metadatos
 * o el pie: solo se muestra, escrito a mano, en el aviso legal (LSSI-CE art. 10).
 */
export const LEGAL = {
  ownerName: 'Francisco Timas Oubiña',
  legalForm: 'persona física (autónomo)',
  taxId: '', // Intencionadamente vacío. No rellenar aquí.
  address: '', // Domicilio a efectos de notificaciones  [PENDIENTE]
  email: fromEnv('VITE_CONTACT_EMAIL', 'kiddloremzzz@gmail.com'),
  registry: '', // No aplica: el titular es una persona física, no una sociedad.
  lastUpdated: '', // Fecha de la última revisión legal  [PENDIENTE]
};

/** Indica si los precios incluyen impuestos. Déjalo vacío hasta confirmarlo con tu asesoría. */
export const PRICING_TAX_NOTE = 'Impuestos aplicables según la situación fiscal del titular: se detallarán en cada presupuesto.';

export const isConfigured = (value) => typeof value === 'string' && value.trim().length > 0;

export const whatsappUrl = () =>
  isConfigured(CONTACT.whatsappNumber)
    ? `https://wa.me/${CONTACT.whatsappNumber.replace(/\D/g, '')}?text=${encodeURIComponent(CONTACT.whatsappMessage)}`
    : '';
