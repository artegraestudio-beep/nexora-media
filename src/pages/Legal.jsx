import { Link } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import { Pending } from '../components/Ui.jsx';
import { LEGAL, SITE, FORM, CONTACT, isConfigured } from '../config/site.js';

/** Muestra el dato si está configurado o una marca [PENDIENTE] si no. */
const V = ({ value, label }) => (isConfigured(value) ? <strong>{value}</strong> : <Pending>{label}</Pending>);

const PROVIDERS = {
  formspree: 'Formspree, Inc. (EE. UU.)',
  web3forms: 'Web3Forms',
  getform: 'Getform',
  generic: 'el proveedor de formularios configurado',
};

function LegalShell({ title, children }) {
  return (
    <section className="page-hero legal">
      <div className="container narrow">
        <h1>{title}</h1>
        <div className="notice notice-warn" role="note">
          <Icon name="alert" size={18} />
          <p>
            <strong>Plantilla editable.</strong> Este texto es un modelo orientativo y contiene datos marcados como <mark className="pending">[PENDIENTE]</mark>. Debe completarse y ser revisado por un profesional (asesoría legal o especialista en protección de datos) antes de recoger datos personales reales.
          </p>
        </div>
        <p className="muted small">Última actualización: <V value={LEGAL.lastUpdated} label="fecha de revisión" /></p>
        <div className="legal-body">{children}</div>
      </div>
    </section>
  );
}

export function LegalNotice() {
  return (
    <LegalShell title="Aviso legal">
      <h2>1. Datos identificativos</h2>
      <p>En cumplimiento del artículo 10 de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI-CE), se informa de los datos del titular de este sitio web:</p>
      <ul>
        <li>Titular: <V value={LEGAL.ownerName} label="nombre y apellidos o razón social" /></li>
        <li>Nombre comercial: {SITE.name}</li>
        <li>NIF/CIF: <V value={LEGAL.taxId} label="NIF o CIF" /></li>
        <li>Domicilio: <V value={LEGAL.address} label="domicilio a efectos de notificaciones" /></li>
        <li>Correo electrónico: <V value={LEGAL.email || CONTACT.email} label="correo electrónico de contacto" /></li>
        <li>Datos registrales: <V value={LEGAL.registry} label="datos del Registro Mercantil, solo si es sociedad" /></li>
        <li>Sitio web: {SITE.url}</li>
      </ul>

      <h2>2. Objeto</h2>
      <p>Este sitio web tiene por objeto informar sobre los servicios de diseño y desarrollo de páginas web de {SITE.name} y permitir que las personas interesadas soliciten información o presupuesto.</p>

      <h2>3. Condiciones de uso</h2>
      <p>El acceso al sitio web es gratuito y atribuye la condición de usuario, que se compromete a hacer un uso adecuado de los contenidos y a no emplearlos para actividades ilícitas o contrarias a la buena fe.</p>

      <h2>4. Precios e información comercial</h2>
      <p>Los precios publicados son orientativos («desde») y no constituyen una oferta vinculante. Las condiciones, el alcance y el precio final de cada servicio se detallan en un presupuesto por escrito, que es el documento que rige la relación contractual una vez aceptado.</p>

      <h2>5. Propiedad intelectual e industrial</h2>
      <p>Los contenidos del sitio (textos, diseño, código, logotipos y elementos gráficos) son titularidad de {SITE.name} o se utilizan con licencia. Queda prohibida su reproducción total o parcial sin autorización expresa. Las demostraciones del portfolio son conceptuales y no representan a clientes reales.</p>

      <h2>6. Responsabilidad</h2>
      <p>{SITE.name} no se hace responsable de los daños derivados de interrupciones del servicio, errores técnicos o del uso indebido del sitio por terceros. Los enlaces a sitios externos se ofrecen a título informativo y no implican responsabilidad sobre su contenido.</p>

      <h2>7. Legislación aplicable</h2>
      <p>Este aviso legal se rige por la legislación española. <Pending>revisar con asesoría la cláusula de jurisdicción aplicable, especialmente frente a consumidores</Pending></p>
    </LegalShell>
  );
}

export function Privacy() {
  const provider = PROVIDERS[FORM.provider] || PROVIDERS.generic;
  return (
    <LegalShell title="Política de privacidad">
      <p>En cumplimiento del Reglamento (UE) 2016/679 (RGPD) y de la Ley Orgánica 3/2018 (LOPDGDD), te informamos de cómo tratamos tus datos personales.</p>

      <h2>1. Responsable del tratamiento</h2>
      <ul>
        <li>Responsable: <V value={LEGAL.ownerName} label="nombre y apellidos o razón social" /> ({SITE.name})</li>
        <li>NIF/CIF: <V value={LEGAL.taxId} label="NIF o CIF" /></li>
        <li>Domicilio: <V value={LEGAL.address} label="domicilio" /></li>
        <li>Correo para ejercer tus derechos: <V value={LEGAL.email || CONTACT.email} label="correo electrónico" /></li>
      </ul>

      <h2>2. Qué datos tratamos</h2>
      <p>A través del formulario de contacto recogemos únicamente: nombre, nombre del negocio, correo electrónico, teléfono (opcional), tipo de página web, presupuesto aproximado y descripción del proyecto, además de la constancia de tu consentimiento. No solicitamos datos especialmente protegidos; por favor, no los incluyas en la descripción.</p>

      <h2>3. Finalidad</h2>
      <p>Atender tu solicitud de información, contactar contigo y, en su caso, elaborar y enviarte un presupuesto. No usaremos tus datos para enviarte publicidad sin tu consentimiento específico ni tomaremos decisiones automatizadas.</p>

      <h2>4. Base jurídica</h2>
      <p>Tu consentimiento expreso al enviar el formulario (art. 6.1.a RGPD) y la aplicación de medidas precontractuales a petición tuya (art. 6.1.b RGPD). Puedes retirar el consentimiento en cualquier momento.</p>

      <h2>5. Conservación</h2>
      <p>Conservaremos los datos el tiempo necesario para atender tu solicitud y, si no llega a contratarse ningún servicio, como máximo <Pending>plazo de conservación, p. ej. 12 meses</Pending>. Si se formaliza un contrato, durante los plazos legales aplicables.</p>

      <h2>6. Destinatarios y encargados del tratamiento</h2>
      <p>No cedemos tus datos a terceros salvo obligación legal. Para prestar el servicio utilizamos proveedores que actúan como encargados del tratamiento:</p>
      <ul>
        <li>Recepción de formularios: {provider}. <Pending>confirmar proveedor, ubicación de los servidores y garantías para transferencias internacionales (p. ej. Marco de Privacidad de Datos UE-EE. UU. o cláusulas contractuales tipo)</Pending></li>
        <li>Alojamiento web: GitHub Pages (GitHub, Inc., EE. UU.), que puede registrar datos técnicos de conexión como la dirección IP. <Pending>actualizar si se cambia de alojamiento</Pending></li>
        {isConfigured(CONTACT.whatsappNumber) && <li>Si nos escribes por WhatsApp, el servicio lo presta WhatsApp Ireland Ltd. (Meta) bajo sus propias condiciones.</li>}
      </ul>

      <h2>7. Tus derechos</h2>
      <p>Puedes ejercer los derechos de acceso, rectificación, supresión, oposición, limitación del tratamiento y portabilidad escribiendo a <V value={LEGAL.email || CONTACT.email} label="correo electrónico" />, indicando el derecho que deseas ejercer. Si consideras que no hemos tratado tus datos correctamente, puedes presentar una reclamación ante la Agencia Española de Protección de Datos (<a href="https://www.aepd.es" target="_blank" rel="noopener noreferrer">www.aepd.es</a>).</p>

      <h2>8. Seguridad</h2>
      <p>Aplicamos medidas técnicas y organizativas razonables para proteger tus datos. La web se sirve mediante conexión cifrada (HTTPS).</p>

      <p className="muted">Consulta también nuestra <Link to="/cookies">política de cookies</Link> y el <Link to="/aviso-legal">aviso legal</Link>.</p>
    </LegalShell>
  );
}

export function Cookies() {
  return (
    <LegalShell title="Política de cookies">
      <h2>1. ¿Qué son las cookies?</h2>
      <p>Las cookies son pequeños archivos que los sitios web guardan en tu navegador. Junto con tecnologías similares (como el almacenamiento local), permiten recordar información sobre tu visita.</p>

      <h2>2. Cookies que utiliza esta web</h2>
      <p>En su configuración actual, este sitio web <strong>no utiliza cookies propias ni de terceros con fines analíticos, publicitarios o de seguimiento</strong>. Las fuentes tipográficas se sirven desde el propio sitio, sin conectar con servicios externos.</p>
      <div className="table-wrap">
        <table>
          <caption className="sr-only">Tecnologías de almacenamiento utilizadas</caption>
          <thead>
            <tr><th scope="col">Nombre</th><th scope="col">Tipo</th><th scope="col">Finalidad</th><th scope="col">Duración</th></tr>
          </thead>
          <tbody>
            <tr>
              <td>nexora-sent-signatures</td>
              <td>Almacenamiento de sesión (técnico, propio)</td>
              <td>Evitar el envío duplicado de una misma solicitud desde el formulario</td>
              <td>Hasta cerrar la pestaña</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>Este almacenamiento es estrictamente necesario para el servicio solicitado y está exento del deber de consentimiento (art. 22.2 LSSI-CE).</p>

      <h2>3. Servicios de terceros</h2>
      <p>Al pulsar enlaces externos (por ejemplo, WhatsApp o redes sociales) accederás a sitios de terceros que pueden usar sus propias cookies, regidas por sus políticas.</p>

      <h2>4. Cambios futuros</h2>
      <p>Si en el futuro se incorporan herramientas de analítica, mapas incrustados, vídeos u otras que usen cookies no técnicas, se actualizará esta política y se añadirá un banner que permita aceptarlas o rechazarlas antes de su instalación. <Pending>revisar si se añaden servicios de terceros</Pending></p>

      <h2>5. Cómo gestionar las cookies</h2>
      <p>Puedes eliminar o bloquear las cookies y el almacenamiento local desde la configuración de tu navegador.</p>
    </LegalShell>
  );
}
