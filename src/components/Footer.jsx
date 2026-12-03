import { Link } from 'react-router-dom';
import Logo from './Logo.jsx';
import { NAV } from '../data/navigation.js';
import { SITE, CONTACT, isConfigured } from '../config/site.js';
import { services } from '../data/services.js';
import ContactChannels from './ContactChannels.jsx';

const SOCIAL_LABELS = { instagram: 'Instagram', linkedin: 'LinkedIn', facebook: 'Facebook', tiktok: 'TikTok' };

export default function Footer() {
  const socials = Object.entries(CONTACT.social).filter(([, url]) => isConfigured(url));
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Logo />
          <p>{SITE.tagline}</p>
          <p className="muted small">Diseño y desarrollo web con IA para negocios de Pontevedra, Galicia y toda España.</p>
          <ContactChannels />
          {socials.length > 0 && (
            <ul className="footer-social">
              {socials.map(([key, url]) => (
                <li key={key}><a href={url} target="_blank" rel="noopener noreferrer">{SOCIAL_LABELS[key]}</a></li>
              ))}
            </ul>
          )}
        </div>
        <nav aria-label="Secciones">
          <h2 className="footer-title">Web</h2>
          <ul>
            <li><Link to="/">Inicio</Link></li>
            {NAV.map((n) => <li key={n.to}><Link to={n.to}>{n.label === 'FAQ' ? 'Preguntas frecuentes' : n.label}</Link></li>)}
            <li><Link to="/contacto">Contacto</Link></li>
          </ul>
        </nav>
        <nav aria-label="Servicios">
          <h2 className="footer-title">Servicios</h2>
          <ul>
            {services.slice(0, 6).map((s) => <li key={s.slug}><Link to={`/servicios/${s.slug}`}>{s.shortTitle}</Link></li>)}
            <li><Link to="/servicios">Ver todos</Link></li>
          </ul>
        </nav>
        <div>
          <h2 className="footer-title">¿Hablamos?</h2>
          <p className="muted small">Cuéntanos tu proyecto y te enviamos un presupuesto claro, sin compromiso.</p>
          <Link to="/contacto" className="btn btn-primary btn-sm">Contactar</Link>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} {SITE.name}</span>
        <nav aria-label="Legal">
          <ul>
            <li><Link to="/aviso-legal">Aviso legal</Link></li>
            <li><Link to="/privacidad">Privacidad</Link></li>
            <li><Link to="/cookies">Cookies</Link></li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
