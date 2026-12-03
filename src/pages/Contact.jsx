import ContactForm from '../components/ContactForm.jsx';
import ContactChannels from '../components/ContactChannels.jsx';
import Icon from '../components/Icon.jsx';
import { PageHero } from '../components/Ui.jsx';

export default function Contact() {
  return (
    <>
      <PageHero
        eyebrow="Contacto"
        title="Cuéntanos tu idea."
        highlight="Le damos forma."
        text="Rellena el formulario y te prepararemos una propuesta ajustada a tu negocio. Sin compromiso."
      />
      <section className="section pt-0">
        <div className="container contact-grid">
          <aside className="contact-aside">
            <ul className="contact-steps">
              <li><span className="icon-tile sm"><Icon name="mail" size={18} /></span><div><strong>1. Nos envías tu solicitud</strong><p>Solo te pedimos lo necesario para entender tu proyecto.</p></div></li>
              <li><span className="icon-tile sm"><Icon name="user" size={18} /></span><div><strong>2. Te contactamos</strong><p>Resolvemos dudas y concretamos lo que necesitas.</p></div></li>
              <li><span className="icon-tile sm"><Icon name="check" size={18} /></span><div><strong>3. Presupuesto por escrito</strong><p>Con alcance, plazo y precio claros. Tú decides.</p></div></li>
            </ul>
            <ContactChannels />
            <p className="muted small">Trabajamos desde Pontevedra para toda Galicia y, en remoto, para toda España.</p>
          </aside>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
