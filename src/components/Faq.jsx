import Icon from './Icon.jsx';

export default function Faq({ items }) {
  return (
    <div className="faq-list">
      {items.map((f) => (
        <details key={f.q} className="faq-item">
          <summary>
            <span>{f.q}</span>
            <Icon name="plus" size={20} className="faq-icon" />
          </summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}
