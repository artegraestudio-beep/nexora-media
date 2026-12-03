/**
 * Maqueta visual (HTML/CSS) de una web de ejemplo para el portfolio.
 * Es una DEMOSTRACIÓN CONCEPTUAL: no representa a ningún cliente real.
 */
export default function SiteMock({ item }) {
  const { mock, theme } = item;
  const style = {
    '--m-bg': theme.bg,
    '--m-surface': theme.surface,
    '--m-accent': theme.accent,
    '--m-text': theme.text,
  };
  return (
    <div className={`site-mock mock-${mock.layout}`} style={style} aria-hidden="true">
      <div className="mock-bar">
        <i /><i /><i />
        <span className="mock-url">{item.slug.replace('demo-', '')}.demo</span>
      </div>
      <div className="mock-body">
        <div className="mock-nav">
          <b>{mock.brand}</b>
          <span>{mock.nav.join('  ·  ')}</span>
        </div>
        <div className="mock-hero">
          <div className="mock-copy">
            <span className="mock-kicker">{item.sector}</span>
            <strong>{mock.headline}</strong>
            <span className="mock-btn">{mock.cta}</span>
          </div>
          <div className="mock-art" />
        </div>
        <div className="mock-items">
          {mock.items.map((it) => (
            <div key={it} className="mock-item">
              <span className="mock-thumb" />
              <span>{it}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
