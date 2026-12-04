import { useEffect, useId, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Icon from './Icon.jsx';
import ContactChannels from './ContactChannels.jsx';
import { FORM, CONTACT, isConfigured } from '../config/site.js';
import { submitLead, formIsConnected } from '../lib/submitLead.js';
import { validateLead, PROJECT_TYPES, BUDGETS, LIMITS } from '../lib/validateLead.js';

const EMPTY = { name: '', business: '', email: '', phone: '', projectType: '', budget: '', message: '', consent: false };
const FIELD_ORDER = ['name', 'business', 'email', 'phone', 'projectType', 'budget', 'message', 'consent'];

// Preselección desde enlaces: /contacto?plan=esencial o ?servicio=tiendas-online
const PRESELECT = {
  esencial: PROJECT_TYPES[0],
  profesional: PROJECT_TYPES[1],
  avanzada: PROJECT_TYPES[2],
  tienda: PROJECT_TYPES[5],
  'landing-pages': PROJECT_TYPES[3],
  'rediseno-web': PROJECT_TYPES[4],
  'tiendas-online': PROJECT_TYPES[5],
  'sistemas-de-reservas': PROJECT_TYPES[6],
  'mantenimiento-web': PROJECT_TYPES[7],
  'seo-tecnico-basico': PROJECT_TYPES[8],
};

const signature = (v) => `${v.email.trim().toLowerCase()}|${v.message.trim().slice(0, 200)}`;
const SENT_KEY = 'nexora-sent-signatures';

const readSent = () => {
  try {
    return JSON.parse(sessionStorage.getItem(SENT_KEY) || '[]');
  } catch {
    return [];
  }
};

export default function ContactForm() {
  const [params] = useSearchParams();
  const preset = PRESELECT[params.get('plan')] || PRESELECT[params.get('servicio')] || '';
  const [values, setValues] = useState({ ...EMPTY, projectType: preset });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [honeypot, setHoneypot] = useState('');
  const startedAt = useRef(0);
  const submittingRef = useRef(false);
  const successRef = useRef(null);
  const statusRef = useRef(null);
  const uid = useId();
  const id = (f) => `${uid}-${f}`;
  const connected = formIsConnected();

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  useEffect(() => {
    if (status.type === 'success') successRef.current?.focus();
    else if (!['idle', 'submitting', 'invalid'].includes(status.type)) statusRef.current?.focus();
  }, [status.type]);

  const update = (field) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const onBlur = (field) => () => {
    const fieldError = validateLead(values)[field];
    // Solo mostramos el error al salir si el usuario ya escribió algo (no molestamos en campos vacíos).
    if (fieldError && (values[field] || errors[field])) setErrors((prev) => ({ ...prev, [field]: fieldError }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (submittingRef.current) return; // Evita dobles envíos

    const found = validateLead(values);
    setErrors(found);
    if (Object.keys(found).length) {
      setStatus({ type: 'invalid', message: `Revisa ${Object.keys(found).length === 1 ? 'el campo marcado' : 'los campos marcados'} antes de enviar.` });
      const first = FIELD_ORDER.find((f) => found[f]);
      document.getElementById(id(first))?.focus();
      return;
    }

    // Antispam 1: campo trampa (invisible para personas).
    if (honeypot) {
      setStatus({ type: 'error', message: 'No se ha podido enviar la solicitud. Si eres una persona, recarga la página e inténtalo de nuevo.' });
      return;
    }
    // Antispam 2: tiempo mínimo de rellenado.
    const elapsed = (Date.now() - startedAt.current) / 1000;
    if (elapsed < FORM.minSecondsBeforeSubmit) {
      setStatus({ type: 'error', message: 'Has enviado el formulario muy rápido. Espera unos segundos y vuelve a pulsar «Enviar solicitud».' });
      return;
    }
    // Evita reenviar exactamente la misma solicitud en la misma sesión.
    const sig = signature(values);
    if (readSent().includes(sig)) {
      setStatus({ type: 'error', message: 'Ya hemos recibido esta misma solicitud desde este navegador. No hace falta enviarla otra vez; te responderemos lo antes posible.' });
      return;
    }

    if (!connected) {
      setStatus({
        type: 'not-configured',
        message:
          'El formulario todavía no está conectado a ningún servicio de recepción, así que tu solicitud NO se ha enviado. Por favor, utiliza otro canal de contacto si está disponible o vuelve a intentarlo más adelante.',
      });
      return;
    }

    submittingRef.current = true;
    setStatus({ type: 'submitting', message: 'Enviando tu solicitud…' });
    const { consent: _consent, ...rest } = values;
    const result = await submitLead({
      nombre: rest.name.trim(),
      negocio: rest.business.trim(),
      email: rest.email.trim(),
      telefono: rest.phone.trim(),
      tipo_web: rest.projectType,
      presupuesto: rest.budget,
      descripcion: rest.message.trim(),
      consentimiento: 'Sí — acepta la política de privacidad',
      fecha_consentimiento: new Date().toISOString(),
    });
    submittingRef.current = false;

    if (result.ok) {
      try {
        sessionStorage.setItem(SENT_KEY, JSON.stringify([...readSent(), sig].slice(-10)));
      } catch {
        /* sin almacenamiento disponible: no es crítico */
      }
      setStatus({ type: 'success', message: '' });
      setValues(EMPTY);
      return;
    }
    const inbox = isConfigured(CONTACT.email) ? CONTACT.email : 'tu correo de contacto';
    const msg =
      result.reason === 'timeout'
        ? 'El servidor ha tardado demasiado en responder y no podemos confirmar el envío. Inténtalo de nuevo en unos minutos.'
        : result.reason === 'network'
          ? 'No hay conexión con el servicio de envío. Comprueba tu conexión a Internet e inténtalo de nuevo. Tu solicitud NO se ha enviado.'
          : result.reason === 'activation'
            ? `FormSubmit ha recibido tu solicitud, pero el formulario todavía no está activado, así que la consulta NO se ha entregado al buzón. El servicio indica que acaba de enviar un correo de activación a ${inbox}. Busca «FormSubmit» o «Activate Form» en la bandeja de entrada, en Spam y en Promociones (el remitente suele ser submissions@formsubmit.co). Abre el enlace de activación y, después, vuelve a enviar el formulario.`
            : 'El servicio de envío ha rechazado la solicitud. Tu solicitud NO se ha enviado. Inténtalo más tarde o utiliza otro canal de contacto.';
    setStatus({ type: 'error', message: msg });
  };

  if (status.type === 'success') {
    return (
      <div className="form-success card-glass" role="status">
        <div className="success-icon"><Icon name="check" size={30} strokeWidth={2.2} /></div>
        <h3 tabIndex={-1} ref={successRef}>¡Solicitud enviada correctamente!</h3>
        <p>Hemos recibido tu solicitud. Te responderemos por correo electrónico para conocer mejor tu proyecto y prepararte un presupuesto sin compromiso.</p>
        <button type="button" className="btn btn-ghost" onClick={() => { setStatus({ type: 'idle', message: '' }); startedAt.current = Date.now(); }}>
          Enviar otra solicitud
        </button>
      </div>
    );
  }

  const submitting = status.type === 'submitting';
  const err = (f) =>
    errors[f] ? (
      <p className="field-error" id={id(`${f}-error`)}>
        <Icon name="alert" size={15} /> {errors[f]}
      </p>
    ) : null;
  const a11y = (f, hint) => ({
    id: id(f),
    'aria-invalid': errors[f] ? 'true' : undefined,
    'aria-describedby': [errors[f] && id(`${f}-error`), hint && id(`${f}-hint`)].filter(Boolean).join(' ') || undefined,
  });

  return (
    <form className="lead-form card-glass" onSubmit={onSubmit} noValidate aria-busy={submitting}>
      {!connected && (
        <div className="notice notice-warn" role="note">
          <Icon name="info" size={18} />
          <p>
            <strong>Formulario en preparación.</strong> Todavía no está conectado a un servicio de recepción: puedes rellenarlo, pero no se enviará hasta que se active.
          </p>
        </div>
      )}

      <div className="form-row">
        <div className="field">
          <label htmlFor={id('name')}>Nombre <span className="req" aria-hidden="true">*</span></label>
          <input {...a11y('name')} name="name" autoComplete="name" required maxLength={LIMITS.name} value={values.name} onChange={update('name')} onBlur={onBlur('name')} placeholder="Tu nombre" />
          {err('name')}
        </div>
        <div className="field">
          <label htmlFor={id('business')}>Nombre del negocio <span className="req" aria-hidden="true">*</span></label>
          <input {...a11y('business')} name="business" autoComplete="organization" required maxLength={LIMITS.business} value={values.business} onChange={update('business')} onBlur={onBlur('business')} placeholder="Tu negocio" />
          {err('business')}
        </div>
      </div>

      <div className="form-row">
        <div className="field">
          <label htmlFor={id('email')}>Correo electrónico <span className="req" aria-hidden="true">*</span></label>
          <input {...a11y('email')} name="email" type="email" inputMode="email" autoComplete="email" required maxLength={LIMITS.email} value={values.email} onChange={update('email')} onBlur={onBlur('email')} placeholder="nombre@dominio.es" />
          {err('email')}
        </div>
        <div className="field">
          <label htmlFor={id('phone')}>Teléfono <span className="opt">(opcional)</span></label>
          <input {...a11y('phone')} name="phone" type="tel" inputMode="tel" autoComplete="tel" maxLength={LIMITS.phone} value={values.phone} onChange={update('phone')} onBlur={onBlur('phone')} placeholder="+34 …" />
          {err('phone')}
        </div>
      </div>

      <div className="form-row">
        <div className="field">
          <label htmlFor={id('projectType')}>Tipo de página web <span className="req" aria-hidden="true">*</span></label>
          <select {...a11y('projectType')} name="projectType" required value={values.projectType} onChange={update('projectType')}>
            <option value="">Selecciona una opción</option>
            {PROJECT_TYPES.map((t) => <option key={t}>{t}</option>)}
          </select>
          {err('projectType')}
        </div>
        <div className="field">
          <label htmlFor={id('budget')}>Presupuesto aproximado <span className="req" aria-hidden="true">*</span></label>
          <select {...a11y('budget')} name="budget" required value={values.budget} onChange={update('budget')}>
            <option value="">Selecciona un rango</option>
            {BUDGETS.map((b) => <option key={b}>{b}</option>)}
          </select>
          {err('budget')}
        </div>
      </div>

      <div className="field">
        <label htmlFor={id('message')}>Descripción del proyecto <span className="req" aria-hidden="true">*</span></label>
        <textarea {...a11y('message', true)} name="message" rows={5} required maxLength={LIMITS.message} value={values.message} onChange={update('message')} onBlur={onBlur('message')} placeholder="¿A qué se dedica tu negocio? ¿Qué te gustaría conseguir con la web? ¿Tienes ya dominio, logotipo o fotos?" />
        <p className="field-hint" id={id('message-hint')}>
          {values.message.trim().length}/{LIMITS.message} caracteres · mínimo {LIMITS.messageMin}
        </p>
        {err('message')}
      </div>

      {/* Campo trampa antispam: oculto para personas y lectores de pantalla */}
      <div className="hp" aria-hidden="true">
        <label htmlFor={id('_honey')}>No rellenes este campo</label>
        <input id={id('_honey')} name="_honey" type="text" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
      </div>

      <div className="field">
        <div className="consent">
          <input {...a11y('consent')} type="checkbox" name="consent" checked={values.consent} onChange={update('consent')} required />
          <label htmlFor={id('consent')}>
            He leído y acepto la <Link to="/privacidad">política de privacidad</Link> y consiento expresamente que NEXORA MEDIA trate mis datos para responder a esta solicitud y enviarme un presupuesto. <span className="req" aria-hidden="true">*</span>
          </label>
        </div>
        {err('consent')}
      </div>

      <button className="btn btn-primary btn-block" type="submit" disabled={submitting}>
        {submitting ? <><span className="spinner" aria-hidden="true" /> Enviando…</> : <>Enviar solicitud <Icon name="arrow" size={18} /></>}
      </button>

      <div
        ref={statusRef}
        tabIndex={-1}
        className={`form-status ${status.type !== 'idle' ? `is-${status.type}` : ''}`}
        role={status.type === 'error' || status.type === 'invalid' ? 'alert' : 'status'}
        aria-live="polite"
      >
        {status.message && <p>{status.message}</p>}
        {status.type === 'not-configured' && <ContactChannels compact />}
      </div>

      <p className="privacy-mini">
        <span className="req">*</span> Campos obligatorios. Solo pedimos los datos necesarios para responder a tu consulta. Responsable, finalidad y derechos en la <Link to="/privacidad">política de privacidad</Link>.
      </p>
    </form>
  );
}
