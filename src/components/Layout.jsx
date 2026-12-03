import { Suspense, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import WhatsAppFloat from './WhatsAppFloat.jsx';

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (el) {
        el.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
    // Lleva el foco al contenido principal para lectores de pantalla tras navegar.
    const main = document.getElementById('contenido');
    if (main && document.activeElement && document.activeElement !== document.body) main.focus({ preventScroll: true });
  }, [pathname, hash]);
  return null;
}

export default function Layout() {
  return (
    <>
      <a className="skip-link" href="#contenido">Saltar al contenido</a>
      <div className="bg-ambient" aria-hidden="true" />
      <ScrollManager />
      <Header />
      <main id="contenido" tabIndex={-1}>
        <Suspense fallback={<div className="page-loading" role="status"><span className="spinner" aria-hidden="true" /><span className="sr-only">Cargando…</span></div>}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
