import { PageHero, CtaBand } from '../components/Ui.jsx';
import { steps, values } from '../data/process.js';

export default function Process() {
  return (
    <>
      <PageHero
        eyebrow="Cómo trabajamos"
        title="Un proceso sencillo"
        highlight="y transparente."
        text="Sabrás en todo momento qué estamos haciendo, qué incluye tu proyecto y cuándo estará listo."
      />
      <section className="section pt-0">
        <div className="container">
          <ol className="timeline">
            {steps.map((s) => (
              <li key={s.n} className="timeline-item">
                <span className="step-n">{s.n}</span>
                <div>
                  <h2 className="h3">{s.title}</h2>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="section section-alt">
        <div className="container">
          <h2>Nuestros <span className="gradient-text">compromisos</span></h2>
          <ul className="values-grid big">
            {values.map((v) => (
              <li key={v.title}><h3>{v.title}</h3><p>{v.text}</p></li>
            ))}
          </ul>
          <div className="card-glass ai-box">
            <h3>¿Y la inteligencia artificial?</h3>
            <p>Utilizamos herramientas de IA para trabajar más rápido en tareas como proponer estructuras, preparar borradores de textos o apoyar el desarrollo. Así podemos ofrecer precios ajustados. Pero cada web se revisa, se adapta y se prueba a mano: la responsabilidad del resultado es nuestra.</p>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
