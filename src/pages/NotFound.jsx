import { Link } from 'react-router-dom';
import Icon from '../components/Icon.jsx';

export default function NotFound() {
  return (
    <section className="page-hero not-found">
      <div className="container narrow center">
        <p className="nf-code gradient-text">404</p>
        <h1>Esta página no existe</h1>
        <p className="lead">Puede que la dirección haya cambiado o que el enlace no sea correcto.</p>
        <div className="hero-actions center">
          <Link to="/" className="btn btn-primary">Volver al inicio <Icon name="arrow" size={18} /></Link>
          <Link to="/contacto" className="btn btn-ghost">Contactar</Link>
        </div>
      </div>
    </section>
  );
}
