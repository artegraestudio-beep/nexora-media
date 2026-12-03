import Icon from './Icon.jsx';
import { CONTACT, isConfigured, whatsappUrl } from '../config/site.js';

/** Muestra solo los canales configurados. Si no hay ninguno, lo indica sin inventar datos. */
export default function ContactChannels({ compact = false }) {
  const wa = whatsappUrl();
  const hasEmail = isConfigured(CONTACT.email);
  const hasPhone = isConfigured(CONTACT.phone);

  if (!wa && !hasEmail && !hasPhone) {
    return compact ? (
      <p className="channels-empty">Ahora mismo no hay otros canales de contacto publicados. Disculpa las molestias.</p>
    ) : null;
  }

  return (
    <ul className={`channels ${compact ? 'channels-compact' : ''}`}>
      {hasEmail && (
        <li>
          <a className="channel" href={`mailto:${CONTACT.email}`}>
            <span className="channel-icon"><Icon name="mail" size={20} /></span>
            <span><small>Correo electrónico</small>{CONTACT.email}</span>
          </a>
        </li>
      )}
      {wa && (
        <li>
          <a className="channel" href={wa} target="_blank" rel="noopener noreferrer">
            <span className="channel-icon wa"><Icon name="whatsapp" size={20} /></span>
            <span><small>WhatsApp</small>Escríbenos por WhatsApp<span className="sr-only"> (se abre en una ventana nueva)</span></span>
          </a>
        </li>
      )}
      {hasPhone && (
        <li>
          <a className="channel" href={`tel:${CONTACT.phone.replace(/\s/g, '')}`}>
            <span className="channel-icon"><Icon name="phone" size={20} /></span>
            <span><small>Teléfono</small>{CONTACT.phone}</span>
          </a>
        </li>
      )}
    </ul>
  );
}
