import Icon from './Icon.jsx';
import { Pending } from './Ui.jsx';
import { LEGAL, isConfigured } from '../config/site.js';

/** Dato configurado o marca [PENDIENTE]. */
export const LegalValue = ({ value, label }) =>
  (isConfigured(value) ? <strong>{value}</strong> : <Pending>{label}</Pending>);

export default function LegalShell({ title, children }) {
  return (
    <section className="page-hero legal">
      <div className="container narrow">
        <h1>{title}</h1>
        <div className="notice notice-warn" role="note">
          <Icon name="alert" size={18} />
          <p>
            <strong>Plantilla editable.</strong> Este texto es un modelo orientativo y contiene datos marcados como <mark className="pending">[PENDIENTE]</mark>. Debe completarse y ser revisado por un profesional (asesoría legal o especialista en protección de datos) antes de recoger datos personales reales.
          </p>
        </div>
        <p className="muted small">Última actualización: <LegalValue value={LEGAL.lastUpdated} label="fecha de revisión" /></p>
        <div className="legal-body">{children}</div>
      </div>
    </section>
  );
}
