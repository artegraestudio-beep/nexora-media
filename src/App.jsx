import { lazy } from 'react';
import { useLocation, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import useSeo from './hooks/useSeo.js';
import { getRouteMeta, notFoundMeta } from './data/routes.js';
import Home from './pages/Home.jsx';
const Services = lazy(() => import('./pages/Services.jsx'));
const ServiceDetail = lazy(() => import('./pages/ServiceDetail.jsx'));
const Sectors = lazy(() => import('./pages/Sectors.jsx'));
const Pricing = lazy(() => import('./pages/Pricing.jsx'));
const Portfolio = lazy(() => import('./pages/Portfolio.jsx'));
const Process = lazy(() => import('./pages/Process.jsx'));
const FaqPage = lazy(() => import('./pages/FaqPage.jsx'));
const Contact = lazy(() => import('./pages/Contact.jsx'));
import NotFound from './pages/NotFound.jsx';
const LegalNotice = lazy(() => import('./pages/Legal.jsx').then((m) => ({ default: m.LegalNotice })));
const Privacy = lazy(() => import('./pages/Legal.jsx').then((m) => ({ default: m.Privacy })));
const Cookies = lazy(() => import('./pages/Legal.jsx').then((m) => ({ default: m.Cookies })));

function SeoManager() {
  const { pathname } = useLocation();
  const meta = getRouteMeta(pathname);
  useSeo(meta ? { ...meta, path: meta.path } : { ...notFoundMeta, path: pathname, noindex: true });
  return null;
}

export default function App() {
  return (
    <>
      <SeoManager />
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="servicios" element={<Services />} />
          <Route path="servicios/:slug" element={<ServiceDetail />} />
          <Route path="sectores" element={<Sectors />} />
          <Route path="precios" element={<Pricing />} />
          <Route path="portfolio" element={<Portfolio />} />
          <Route path="como-trabajamos" element={<Process />} />
          <Route path="preguntas-frecuentes" element={<FaqPage />} />
          <Route path="contacto" element={<Contact />} />
          <Route path="aviso-legal" element={<LegalNotice />} />
          <Route path="privacidad" element={<Privacy />} />
          <Route path="cookies" element={<Cookies />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  );
}
