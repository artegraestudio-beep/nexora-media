import Icon from './Icon.jsx';
import { whatsappUrl } from '../config/site.js';

/** Botón flotante de WhatsApp. Solo aparece si hay un número configurado en src/config/site.js. */
export default function WhatsAppFloat() {
  const url = whatsappUrl();
  if (!url) return null;
  return (
    <a className="wa-float" href={url} target="_blank" rel="noopener noreferrer" aria-label="Escríbenos por WhatsApp (se abre en una ventana nueva)">
      <Icon name="whatsapp" size={28} />
    </a>
  );
}
