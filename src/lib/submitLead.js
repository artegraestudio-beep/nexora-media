import { FORM, SITE, isConfigured } from '../config/site.js';

export const formIsConnected = () =>
  isConfigured(FORM.endpoint) && (FORM.provider !== 'web3forms' || isConfigured(FORM.accessKey));

const fail = (reason, extra = {}) => ({ ok: false, reason, ...extra });

/**
 * Envía la solicitud al proveedor configurado.
 * Devuelve { ok: true } SOLO si el servidor responde 2xx y body.success === true.
 * Nunca simula un envío correcto.
 */
export async function submitLead(data, { timeoutMs = 15000 } = {}) {
  if (!formIsConnected()) {
    return fail('not-configured');
  }

  const pageUrl = typeof window !== 'undefined' ? window.location.href : '';
  const payload = {
    ...data,
    origen: SITE.name,
    pagina: pageUrl,
  };

  if (FORM.provider === 'web3forms') {
    payload.access_key = FORM.accessKey;
    payload.subject = FORM.subject;
    payload.from_name = FORM.fromName || 'Web Nexora Media';
    if (data.email) payload.replyto = data.email;
    // Honeypot de Web3Forms: vacío en envíos legítimos (el cliente ya bloquea si viene relleno).
    if (payload.botcheck === undefined) payload.botcheck = '';
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(FORM.endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    let body = null;
    try {
      body = await res.json();
    } catch {
      body = null;
    }
    const message = body && typeof body.message === 'string' ? body.message : '';
    // Éxito únicamente con success booleano true (Web3Forms). Nunca con "false" ni sin campo.
    if (!res.ok || !body || body.success !== true) {
      return fail('server', { status: res.status, message });
    }
    return { ok: true };
  } catch (err) {
    return fail(err?.name === 'AbortError' ? 'timeout' : 'network');
  } finally {
    clearTimeout(timer);
  }
}
