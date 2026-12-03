import { Link } from 'react-router-dom';
import ServiceCard from '../components/ServiceCard.jsx';
import Icon from '../components/Icon.jsx';
import { PageHero, CtaBand } from '../components/Ui.jsx';
import { services } from '../data/services.js';

export default function Services() {
  return (
    <>
      <PageHero
        eyebrow="Servicios"
        title="Todo lo que tu negocio necesita"
        highlight="para estar en Internet."
        text="Diez servicios pensados para autónomos y pequeños negocios. Los más sencillos encajan en nuestros paquetes orientativos; los avanzados se estudian y presupuestan de forma individual."
      >
        <div className="hero-actions">
          <Link to="/contacto" className="btn btn-primary">Solicitar presupuesto <Icon name="arrow" size={18} /></Link>
          <Link to="/precios" className="btn btn-ghost">Ver precios</Link>
        </div>
      </PageHero>
      <section className="section pt-0">
        <div className="container">
          <div className="service-grid">
            {services.map((s, i) => <ServiceCard key={s.slug} service={s} index={i} />)}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
