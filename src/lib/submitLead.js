import { FORM, SITE, isConfigured } from '../config/site.js';

export const formIsConnected = () =>
  isConfigured(FORM.endpoint) && (FORM.provider !== 'web3forms' || isConfigured(FORM.accessKey));

const isExplicitSuccess = (body) => {
  if (!body || typeof body !== 'object') return false;
  const s = body.success;
  return s === true || s === 'true';
};

const isExplicitFailure = (body) => {
  if (!body || typeof body !== 'object') return false;
  const s = body.success;
  const ok = body.ok;
  return s === false || s === 'false' || ok === false || ok === 'false';
};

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

  if (FORM.provider === 'formsubmit') {
    payload._subject = FORM.subject;
    payload._template = FORM.template || 'table';
    // Antispam propio (honeypot + tiempo mínimo) se mantiene; desactivamos el captcha de FormSubmit.
    payload._captcha = 'false';
    payload._honey = '';
  }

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

    // FormSubmit responde 200 con { success: "true" | "false" }. Exigimos el campo success.
    if (FORM.provider === 'formsubmit') {
      if (!res.ok || isExplicitFailure(body) || !isExplicitSuccess(body)) {
        return { ok: false, reason: 'server', status: res.status };
      }
      return { ok: true };
    }

    if (!res.ok || isExplicitFailure(body)) {
      return { ok: false, reason: 'server', status: res.status };
    }
    return { ok: true };
  } catch (err) {
    return { ok: false, reason: err?.name === 'AbortError' ? 'timeout' : 'network' };
  } finally {
    clearTimeout(timer);
  }
}
