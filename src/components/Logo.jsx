import { Link } from 'react-router-dom';

export default function Logo({ onClick }) {
  return (
    <Link to="/" className="brand" aria-label="NEXORA MEDIA, ir al inicio" onClick={onClick}>
      <svg className="brand-mark" width="34" height="34" viewBox="0 0 40 40" aria-hidden="true">
        <defs>
          <linearGradient id="nx-g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#8b5cf6" />
            <stop offset="1" stopColor="#38bdf8" />
          </linearGradient>
        </defs>
        <rect x="1" y="1" width="38" height="38" rx="11" fill="#0b1024" stroke="url(#nx-g)" strokeWidth="1.5" />
        <path d="M12 28V12l16 16V12" fill="none" stroke="url(#nx-g)" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="brand-text">NEXORA<span> MEDIA</span></span>
    </Link>
  );
}
