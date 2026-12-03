import { Link, useParams } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import { CtaBand, Eyebrow } from '../components/Ui.jsx';
import { services, getService } from '../data/services.js';
import NotFound from './NotFound.jsx';

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = getService(slug);
  if (!service) return <NotFound />;
  const index = services.indexOf(service);
  const related = services.filter((s) => s.slug !== slug).slice(index % 7, (index % 7) + 3);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <nav aria-label="Ruta de navegación" className="breadcrumb">
            <ol>
              <li><Link to="/">Inicio</Link></li>
              <li><Link to="/servicios">Servicios</Link></li>
              <li aria-current="page">{service.shortTitle}</li>
            </ol>
          </nav>
          <div className="detail-head">
            <span className="icon-tile lg"><Icon name={service.icon} size={30} /></span>
            <div>
              <Eyebrow>{String(index + 1).padStart(2, '0')} / {service.tag}</Eyebrow>
              <h1>{service.title}</h1>
            </div>
          </div>
          <p className="lead page-hero-text">{service.intro}</p>
        </div>
      </section>

      <section className="section pt-0">
        <div className="container detail-grid">
          <div className="card-glass detail-box">
            <h2>Qué puede incluir</h2>
            <ul className="check-list">
              {service.includes.map((i) => <li key={i}><Icon name="check" size={18} strokeWidth={2.2} />{i}</li>)}
            </ul>
            <p className="muted small">El alcance exacto se define en el presupuesto de cada proyecto. Solo se incluye lo que figure en él.</p>
          </div>
          <div className="detail-side">
            <div className="card-glass detail-box">
              <h2>Ideal para</h2>
              <ul className="tag-list">
                {service.idealFor.map((i) => <li key={i}>{i}</li>)}
              </ul>
            </div>
            <div className={`card-glass detail-box ${service.pricing === 'quote' ? 'is-quote' : ''}`}>
              <h2>Precio</h2>
              {service.pricing === 'quote' ? (
                <p><strong>Presupuesto individual.</strong> Este servicio se estudia caso a caso.</p>
              ) : (
                <p>Encaja en nuestros <Link to="/precios">paquetes orientativos</Link> desde 149 €, según alcance.</p>
              )}
              {service.note && <p className="muted small">{service.note}</p>}
              <Link to={`/contacto?servicio=${service.slug}`} className="btn btn-primary btn-block">
                Solicitar presupuesto <Icon name="arrow" size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section pt-0">
        <div className="container">
          <h2 className="h3">Otros servicios</h2>
          <ul className="related">
            {related.map((r) => (
              <li key={r.slug}>
                <Link to={`/servicios/${r.slug}`} className="sector-pill"><Icon name={r.icon} size={20} />{r.title}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
