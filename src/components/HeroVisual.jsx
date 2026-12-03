import Icon from './Icon.jsx';

/** Presentación visual de la agencia (ilustración HTML/CSS, sin imágenes pesadas). */
export default function HeroVisual() {
  return (
    <div className="hero-visual" aria-hidden="true">
      <div className="orbit orbit-a" />
      <div className="orbit orbit-b" />
      <div className="glow-orb" />
      <div className="mock-window">
        <div className="window-top">
          <span className="dots"><i /><i /><i /></span>
          <span className="window-url">tu-negocio.es</span>
        </div>
        <div className="window-body">
          <div className="wb-nav"><b>TU NEGOCIO</b><span>Inicio · Servicios · Contacto</span></div>
          <p className="wb-tag">HECHO PARA DESTACAR</p>
          <p className="wb-title">Una nueva<br /><em>forma de crecer.</em></p>
          <span className="wb-line" />
          <span className="wb-btn">Pedir cita ↗</span>
          <div className="wb-cards"><span /><span /><span /></div>
        </div>
      </div>
      <div className="float-card fc-top">
        <span className="fc-icon"><Icon name="bolt" size={18} /></span>
        <div><b>Rápida y ligera</b><small>Pensada para móvil</small></div>
      </div>
      <div className="float-card fc-bottom">
        <span className="fc-icon purple"><Icon name="target" size={18} /></span>
        <div><b>Orientada a contactos</b><small>Llamadas a la acción claras</small></div>
      </div>
    </div>
  );
}
