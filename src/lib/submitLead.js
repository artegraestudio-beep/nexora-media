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

const isActivationMessage = (message) =>
  typeof message === 'string' && /activat/i.test(message);

const fail = (reason, extra = {}) => ({ ok: false, reason, ...extra });

/**
 * Envía la solicitud al proveedor configurado.
 * Devuelve { ok: true } SOLO si el servidor responde 2xx y no indica error.
 * Nunca simula un envío correcto. Si FormSubmit pide activación (success: "false"),
 * se devuelve reason: 'activation' — nunca éxito.
 */
export async function submitLead(data, { timeoutMs = 15000 } = {}) {
  if (!formIsConnected()) {
    return fail('not-configured');
  }

  const pageUrl = typeof window !== 'undefined' ? window.location.href : '';
  const payload = {
    ...data,
    _subject: FORM.subject,
    origen: SITE.name,
    pagina: pageUrl,
  };

  if (FORM.provider === 'formsubmit') {
    payload._subject = FORM.subject;
    payload._template = FORM.template || 'table';
    // Antispam propio (honeypot + tiempo mínimo) se mantiene; desactivamos el captcha de FormSubmit.
    payload._captcha = 'false';
    payload._honey = '';
    // FormSubmit recomienda _url en peticiones cross-origin (p. ej. GitHub Pages),
    // porque el navegador solo envía el origen en el Referer.
    if (pageUrl) payload._url = pageUrl;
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
      referrerPolicy: 'origin-when-cross-origin',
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

    if (FORM.provider === 'formsubmit') {
      if (isActivationMessage(message)) {
        return fail('activation', { status: res.status, message });
      }
      if (!res.ok || isExplicitFailure(body) || !isExplicitSuccess(body)) {
        return fail('server', { status: res.status, message });
      }
      return { ok: true };
    }

    if (!res.ok || isExplicitFailure(body)) {
      return fail('server', { status: res.status, message });
    }
    return { ok: true };
  } catch (err) {
    return fail(err?.name === 'AbortError' ? 'timeout' : 'network');
  } finally {
    clearTimeout(timer);
  }
}
