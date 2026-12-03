import { Link } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import SiteMock from '../components/SiteMock.jsx';
import { PageHero, CtaBand } from '../components/Ui.jsx';
import { portfolio } from '../data/portfolio.js';
import { getService } from '../data/services.js';

function Card({ p }) {
  return (
    <article className="portfolio-card" id={p.slug}>
      {p.image ? <img src={`${import.meta.env.BASE_URL}${p.image.replace(/^\//, '')}`} alt={`Captura de la web de ${p.title}`} loading="lazy" /> : <SiteMock item={p} />}
      <div className="portfolio-meta">
        {p.type === 'concept' ? (
          <span className="badge-concept">Demostración conceptual · no es un cliente real</span>
        ) : (
          <span className="badge-client">Proyecto real{p.year ? ` · ${p.year}` : ''}</span>
        )}
        <h2 className="h3">{p.title}</h2>
        <p>{p.summary}</p>
        <ul className="tag-list">
          {p.services.map((slug) => {
            const s = getService(slug);
            return s ? <li key={slug}><Link to={`/servicios/${slug}`}>{s.shortTitle}</Link></li> : null;
          })}
        </ul>
        {p.url && (
          <a className="text-link" href={p.url} target="_blank" rel="noopener noreferrer">Visitar web <Icon name="arrow" size={16} /><span className="sr-only"> (se abre en una ventana nueva)</span></a>
        )}
      </div>
    </article>
  );
}

export default function Portfolio() {
  const concepts = portfolio.filter((p) => p.type === 'concept');
  const clients = portfolio.filter((p) => p.type === 'client');
  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="Así podría verse"
        highlight="la web de tu negocio."
        text="NEXORA MEDIA es una agencia nueva. Para que veas nuestro estilo, hemos creado estas demostraciones conceptuales para negocios ficticios. No representan clientes ni proyectos reales."
      />
      <section className="section pt-0">
        <div className="container">
          <div className="notice" role="note">
            <Icon name="info" size={18} />
            <p>Los nombres, textos y diseños de esta sección son <strong>ejemplos inventados con fines demostrativos</strong>. Cuando tengamos trabajos reales publicados con permiso de nuestros clientes, aparecerán aquí identificados como «Proyecto real».</p>
          </div>
          <div className="portfolio-grid">
            {concepts.map((p) => <Card key={p.slug} p={p} />)}
          </div>
          {clients.length > 0 && (
            <>
              <h2 className="section-sub">Proyectos reales</h2>
              <div className="portfolio-grid">
                {clients.map((p) => <Card key={p.slug} p={p} />)}
              </div>
            </>
          )}
        </div>
      </section>
      <CtaBand title="¿Quieres que tu negocio sea nuestro próximo proyecto?" />
    </>
  );
}
