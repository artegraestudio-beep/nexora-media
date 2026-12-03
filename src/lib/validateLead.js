export const PROJECT_TYPES = [
  'Web Esencial (presentación del negocio)',
  'Web Profesional',
  'Web Avanzada',
  'Landing page',
  'Rediseño de una web existente',
  'Tienda online',
  'Sistema de reservas o citas',
  'Mantenimiento o mejoras',
  'SEO técnico básico',
  'Todavía no lo sé',
];

export const BUDGETS = [
  'Menos de 300 €',
  '300 € – 600 €',
  '600 € – 1.200 €',
  'Más de 1.200 €',
  'Prefiero que me orientéis',
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+()\d\s.-]{9,20}$/;

export const LIMITS = { name: 80, business: 100, email: 120, phone: 20, message: 2000, messageMin: 20 };

/** Valida los datos del formulario. Devuelve un objeto { campo: mensaje } vacío si todo es correcto. */
export function validateLead(v) {
  const e = {};
  const name = (v.name || '').trim();
  const business = (v.business || '').trim();
  const email = (v.email || '').trim();
  const phone = (v.phone || '').trim();
  const message = (v.message || '').trim();

  if (!name) e.name = 'Escribe tu nombre para saber cómo dirigirnos a ti.';
  else if (name.length < 2) e.name = 'El nombre parece demasiado corto.';
  else if (name.length > LIMITS.name) e.name = `El nombre no puede superar ${LIMITS.name} caracteres.`;

  if (!business) e.business = 'Indica el nombre de tu negocio (o «Particular» si aún no tiene nombre).';
  else if (business.length > LIMITS.business) e.business = `Máximo ${LIMITS.business} caracteres.`;

  if (!email) e.email = 'Necesitamos un correo electrónico para responderte.';
  else if (!EMAIL_RE.test(email) || email.length > LIMITS.email) e.email = 'Revisa el correo: debería tener un formato como nombre@dominio.es.';

  if (phone && !PHONE_RE.test(phone)) e.phone = 'El teléfono solo puede contener números, espacios y el prefijo (+34). Es opcional.';

  if (!v.projectType) e.projectType = 'Elige el tipo de página web que necesitas.';
  if (!v.budget) e.budget = 'Selecciona un presupuesto aproximado (puedes elegir «Prefiero que me orientéis»).';

  if (!message) e.message = 'Cuéntanos brevemente tu proyecto.';
  else if (message.length < LIMITS.messageMin) e.message = `Danos un poco más de detalle (mínimo ${LIMITS.messageMin} caracteres).`;
  else if (message.length > LIMITS.message) e.message = `La descripción no puede superar ${LIMITS.message} caracteres.`;

  if (!v.consent) e.consent = 'Debes aceptar el tratamiento de tus datos para poder enviar la solicitud.';

  return e;
}
