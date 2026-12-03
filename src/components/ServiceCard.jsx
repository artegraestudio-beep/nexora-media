import { Link } from 'react-router-dom';
import Icon from './Icon.jsx';

export default function ServiceCard({ service, index }) {
  return (
    <article className="service-card">
      <div className="service-top">
        <span className="icon-tile"><Icon name={service.icon} /></span>
        <span className="service-num">{String(index + 1).padStart(2, '0')} / {service.tag}</span>
      </div>
      <h3>
        <Link to={`/servicios/${service.slug}`} className="stretched">{service.title}</Link>
      </h3>
      <p>{service.summary}</p>
      <span className="service-more">
        {service.pricing === 'quote' ? 'Presupuesto individual' : 'Incluido en paquetes'} <Icon name="arrowRight" size={16} />
      </span>
    </article>
  );
}
