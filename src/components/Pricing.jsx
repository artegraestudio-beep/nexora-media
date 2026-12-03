import { Link } from 'react-router-dom';
import Icon from './Icon.jsx';
import { plans, exclusions } from '../data/pricing.js';
import { PRICING_TAX_NOTE } from '../config/site.js';

export function PricingCards() {
  return (
    <div className="pricing-grid">
      {plans.map((p) => (
        <article key={p.id} className={`price-card ${p.highlight ? 'is-featured' : ''}`} aria-labelledby={`plan-${p.id}`}>
          {p.badge && <span className="price-badge">{p.badge}</span>}
          <h3 id={`plan-${p.id}`}>{p.name}</h3>
          <p className="price">
            {p.price ? (
              <>
                <span className="price-from">desde</span>
                <span className="price-amount">{p.price}</span>
                <span className="price-cur">€</span>
              </>
            ) : (
              <span className="price-quote">Presupuesto personalizado</span>
            )}
          </p>
          <p className="price-desc">{p.description}</p>
          <p className="price-scope-label">Puede incluir:</p>
          <ul className="check-list">
            {p.features.map((f) => (
              <li key={f}><Icon name="check" size={18} strokeWidth={2.2} />{f}</li>
            ))}
          </ul>
          <p className="price-scope">{p.scope}</p>
          <Link to={`/contacto?plan=${p.id}`} className={`btn ${p.highlight ? 'btn-primary' : 'btn-ghost'} btn-block`}>
            {p.price ? 'Solicitar presupuesto' : 'Pedir presupuesto a medida'}
            <span className="sr-only"> para {p.name}</span>
          </Link>
        </article>
      ))}
    </div>
  );
}

export function PricingConditions() {
  return (
    <div className="conditions">
      <div className="conditions-box">
        <h3><Icon name="info" size={20} /> Precios orientativos</h3>
        <p>
          Los importes «desde» son orientativos. El alcance, las funcionalidades, el número de revisiones, los plazos y las condiciones concretas se fijan siempre en un <strong>presupuesto por escrito</strong> antes de empezar. Solo se incluye lo que figure en ese presupuesto.
        </p>
        <p className="muted small">{PRICING_TAX_NOTE}</p>
      </div>
      <div className="conditions-box">
        <h3><Icon name="alert" size={20} /> Se presupuestan aparte</h3>
        <ul className="dash-list">
          {exclusions.map((x) => <li key={x}>{x}</li>)}
        </ul>
      </div>
    </div>
  );
}
