import { Link } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import { PageHero, CtaBand } from '../components/Ui.jsx';
import { sectors } from '../data/sectors.js';
import { getService } from '../data/services.js';

export default function Sectors() {
  return (
    <>
      <PageHero
        eyebrow="Soluciones por sectores"
        title="Webs pensadas para"
        highlight="cómo funciona tu negocio."
        text="Cada sector tiene necesidades distintas. Un restaurante necesita mostrar su carta; una peluquería, facilitar la cita; un taller, transmitir confianza. Adaptamos la web a tu realidad."
      />
      <section className="section pt-0">
        <div className="container">
          <div className="sector-grid">
            {sectors.map((s) => {
              const svc = getService(s.service);
              return (
                <article key={s.id} className="sector-card" id={s.id}>
                  <span className="icon-tile"><Icon name={s.icon} /></span>
                  <h2 className="h3">{s.title}</h2>
                  <p className="sector-pain">{s.pain}</p>
                  <p><strong>Nuestra propuesta:</strong> {s.solution}</p>
                  <div className="sector-links">
                    {svc && <Link to={`/servicios/${svc.slug}`} className="text-link">Ver servicio <Icon name="arrowRight" size={16} /><span className="sr-only">: {svc.title}</span></Link>}
                    <Link to="/contacto" className="text-link">Pedir presupuesto <Icon name="arrow" size={16} /><span className="sr-only"> para {s.title}</span></Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
      <CtaBand title="¿Tu negocio no aparece en la lista?" text="También trabajamos con otros sectores. Cuéntanos qué haces y vemos cómo ayudarte." />
    </>
  );
}
