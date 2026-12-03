import { Link } from 'react-router-dom';
import Faq from '../components/Faq.jsx';
import JsonLd from '../components/JsonLd.jsx';
import { PageHero, CtaBand } from '../components/Ui.jsx';
import { faqs } from '../data/faqs.js';

export default function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="Preguntas frecuentes"
        title="Resolvemos tus dudas"
        highlight="antes de empezar."
        text={<>¿No encuentras tu pregunta? <Link to="/contacto">Escríbenos</Link> y te respondemos.</>}
      />
      <section className="section pt-0">
        <div className="container narrow">
          <Faq items={faqs} />
        </div>
      </section>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
        }}
      />
      <CtaBand />
    </>
  );
}
