import { PageHero, CtaBand } from '../components/Ui.jsx';
import { PricingCards, PricingConditions } from '../components/Pricing.jsx';

export default function Pricing() {
  return (
    <>
      <PageHero
        eyebrow="Precios"
        title="Precios claros"
        highlight="para empezar sin miedo."
        text="Paquetes orientativos para que sepas desde dónde partimos. Después, un presupuesto por escrito con el alcance y las condiciones exactas de tu proyecto."
      />
      <section className="section pt-0">
        <div className="container">
          <PricingCards />
          <PricingConditions />
        </div>
      </section>
      <CtaBand title="¿No sabes qué paquete encaja contigo?" text="Cuéntanos tu caso y te recomendamos la opción más sensata para tu negocio y tu presupuesto." />
    </>
  );
}
