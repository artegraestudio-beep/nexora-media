import { Link } from 'react-router-dom';
import Icon from './Icon.jsx';

export function Eyebrow({ children }) {
  return <p className="eyebrow"><span className="pulse" aria-hidden="true" />{children}</p>;
}

export function SectionHeading({ eyebrow, title, highlight, text, as: H = 'h2', center = false }) {
  return (
    <div className={`section-heading ${center ? 'is-center' : ''}`}>
      <div>
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <H>
          {title} {highlight && <span className="gradient-text">{highlight}</span>}
        </H>
      </div>
      {text && <p className="lead">{text}</p>}
    </div>
  );
}

export function PageHero({ eyebrow, title, highlight, text, children }) {
  return (
    <section className="page-hero">
      <div className="container">
        <SectionHeading eyebrow={eyebrow} title={title} highlight={highlight} as="h1" />
        {text && <p className="lead page-hero-text">{text}</p>}
        {children}
      </div>
    </section>
  );
}

export function CtaBand({
  title = '¿Listo para tener una web que trabaje por tu negocio?',
  text = 'Cuéntanos tu idea y te preparamos un presupuesto claro y sin compromiso.',
}) {
  return (
    <section className="section">
      <div className="container">
        <div className="cta-band">
          <div>
            <h2>{title}</h2>
            <p>{text}</p>
          </div>
          <div className="cta-actions">
            <Link to="/contacto" className="btn btn-primary">Quiero mi página web <Icon name="arrow" size={18} /></Link>
            <Link to="/contacto" className="btn btn-ghost">Contactar</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Pending({ children }) {
  return <mark className="pending">[PENDIENTE: {children}]</mark>;
}
