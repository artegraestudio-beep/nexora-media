import { Link } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import HeroVisual from '../components/HeroVisual.jsx';
import ServiceCard from '../components/ServiceCard.jsx';
import SiteMock from '../components/SiteMock.jsx';
import Faq from '../components/Faq.jsx';
import { Eyebrow, SectionHeading, CtaBand } from '../components/Ui.jsx';
import { services } from '../data/services.js';
import { sectors } from '../data/sectors.js';
import { plans } from '../data/pricing.js';
import { portfolio } from '../data/portfolio.js';
import { steps, values } from '../data/process.js';
import { faqs } from '../data/faqs.js';

export default function Home() {
  const esencial = plans[0];
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <Eyebrow>Agencia digital · Diseño web con IA</Eyebrow>
            <h1>
              Tu negocio merece una web <span className="gradient-text">que consiga clientes.</span>
            </h1>
            <p className="lead">
              Creamos páginas web modernas, rápidas y adaptadas al móvil para autónomos, comercios y pequeños negocios de Pontevedra, Galicia y toda España. Profesionales, claras y con un precio transparente.
            </p>
            <div className="hero-actions">
              <Link to="/contacto" className="btn btn-primary btn-lg">Quiero mi página web <Icon name="arrow" size={18} /></Link>
              <Link to="/servicios" className="btn btn-ghost btn-lg">Ver servicios</Link>
            </div>
            <ul className="hero-points">
              <li><Icon name="check" size={16} strokeWidth={2.4} /> Webs desde 149 €<span className="muted"> (orientativo)</span></li>
              <li><Icon name="check" size={16} strokeWidth={2.4} /> Presupuesto por escrito</li>
              <li><Icon name="check" size={16} strokeWidth={2.4} /> Adaptada a móvil</li>
            </ul>
          </div>
          <HeroVisual />
        </div>
      </section>

      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">
          {Array.from({ length: 2 }).map((_, i) => (
            <span key={i}>
              DISEÑO WEB <b>✦</b> LANDING PAGES <b>✦</b> TIENDAS ONLINE <b>✦</b> RESERVAS <b>✦</b> SEO TÉCNICO <b>✦</b> REDISEÑO <b>✦</b> MANTENIMIENTO <b>✦</b>{' '}
            </span>
          ))}
        </div>
      </div>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Qué hacemos"
            title="Una web que trabaja"
            highlight="a favor de tu negocio."
            text="Lo esencial para que tus clientes te encuentren, entiendan lo que ofreces y sepan cómo contactar contigo."
          />
          <div className="service-grid">
            {services.slice(0, 6).map((s, i) => <ServiceCard key={s.slug} service={s} index={i} />)}
          </div>
          <div className="section-actions">
            <Link to="/servicios" className="btn btn-ghost">Ver los 10 servicios <Icon name="arrowRight" size={18} /></Link>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container split">
          <div>
            <Eyebrow>Precio de lanzamiento</Eyebrow>
            <h2>Profesional no tiene por qué ser <span className="gradient-text">caro.</span></h2>
            <p className="lead">
              Empieza con la <strong>Web Esencial desde {esencial.price} €</strong> y crece cuando lo necesites. Precio orientativo: el alcance exacto se concreta siempre en un presupuesto por escrito.
            </p>
            <div className="hero-actions">
              <Link to="/precios" className="btn btn-ghost">Ver todos los precios</Link>
              <Link to="/contacto?plan=esencial" className="btn btn-primary">Solicitar presupuesto <Icon name="arrow" size={18} /></Link>
            </div>
          </div>
          <div className="price-teaser card-glass">
            <p className="price-teaser-label">{esencial.name}</p>
            <p className="price"><span className="price-from">desde</span><span className="price-amount">{esencial.price}</span><span className="price-cur">€</span></p>
            <ul className="check-list two-col">
              {esencial.features.map((f) => <li key={f}><Icon name="check" size={17} strokeWidth={2.2} />{f}</li>)}
            </ul>
            <p className="muted small">Dominio, alojamiento premium, servicios externos, fotografías premium, textos especiales y mantenimiento se presupuestan aparte.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Para quién" title="Tu sector. Tu estilo." highlight="Tu espacio digital." text="Trabajamos con pequeños negocios que quieren dar el siguiente paso y mostrar mejor lo que hacen." />
          <ul className="sector-strip">
            {sectors.map((s) => (
              <li key={s.id}>
                <Link to="/sectores" className="sector-pill"><Icon name={s.icon} size={20} />{s.title}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Portfolio"
            title="Ideas que podemos"
            highlight="hacer realidad."
            text="Demostraciones conceptuales creadas por NEXORA MEDIA para mostrar nuestro estilo. No son clientes reales."
          />
          <div className="portfolio-grid compact">
            {portfolio.slice(0, 4).map((p) => (
              <Link key={p.slug} to="/portfolio" className="portfolio-card">
                <SiteMock item={p} />
                <div className="portfolio-meta">
                  <span className="badge-concept">Demostración conceptual</span>
                  <h3>{p.sector}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <SectionHeading eyebrow="Cómo trabajamos" title="De la idea a Internet," highlight="sin complicaciones." />
          <ol className="steps-grid">
            {steps.slice(0, 4).map((s) => (
              <li key={s.n} className="step">
                <span className="step-n">{s.n}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
          <ul className="values-grid">
            {values.map((v) => (
              <li key={v.title}><strong>{v.title}.</strong> {v.text}</li>
            ))}
          </ul>
          <div className="section-actions">
            <Link to="/como-trabajamos" className="btn btn-ghost">Ver el proceso completo <Icon name="arrowRight" size={18} /></Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container narrow">
          <SectionHeading eyebrow="Preguntas frecuentes" title="Antes de empezar," highlight="todo claro." center />
          <Faq items={faqs.slice(0, 4)} />
          <div className="section-actions center">
            <Link to="/preguntas-frecuentes" className="btn btn-ghost">Ver todas las preguntas</Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
