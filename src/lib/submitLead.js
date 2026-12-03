import { FORM, SITE, isConfigured } from '../config/site.js';

export const formIsConnected = () =>
  isConfigured(FORM.endpoint) && (FORM.provider !== 'web3forms' || isConfigured(FORM.accessKey));

/**
 * Envía la solicitud al proveedor configurado.
 * Devuelve { ok: true } SOLO si el servidor responde 2xx y no indica error.
 * Nunca simula un envío correcto.
 */
export async function submitLead(data, { timeoutMs = 15000 } = {}) {
  if (!formIsConnected()) {
    return { ok: false, reason: 'not-configured' };
  }

  const payload = {
    ...data,
    _subject: FORM.subject,
    origen: SITE.name,
    pagina: typeof window !== 'undefined' ? window.location.href : '',
  };
  if (FORM.provider === 'web3forms') {
    payload.access_key = FORM.accessKey;
    payload.subject = FORM.subject;
    payload.from_name = SITE.name;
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
    // Algunos proveedores devuelven 200 con { success: false } o { ok: false }.
    const explicitFailure = body && (body.success === false || body.ok === false);
    if (!res.ok || explicitFailure) {
      return { ok: false, reason: 'server', status: res.status };
    }
    return { ok: true };
  } catch (err) {
    return { ok: false, reason: err?.name === 'AbortError' ? 'timeout' : 'network' };
  } finally {
    clearTimeout(timer);
  }
}
