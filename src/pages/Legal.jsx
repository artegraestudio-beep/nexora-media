import { Link } from 'react-router-dom';
import LegalShell, { LegalValue } from '../components/LegalShell.jsx';
import { Pending } from '../components/Ui.jsx';
import { LEGAL, SITE, FORM, CONTACT, isConfigured } from '../config/site.js';

const PROVIDERS = {
  formsubmit: 'FormSubmit (formsubmit.co)',
  formspree: 'Formspree, Inc. (EE. UU.)',
  web3forms: 'Web3Forms',
  getform: 'Getform',
  generic: 'el proveedor de formularios configurado',
};

export function Privacy() {
  const provider = PROVIDERS[FORM.provider] || PROVIDERS.generic;
  return (
    <LegalShell title="Política de privacidad">
      <p>En cumplimiento del Reglamento (UE) 2016/679 (RGPD) y de la Ley Orgánica 3/2018 (LOPDGDD), te informamos de cómo tratamos tus datos personales.</p>

      <h2>1. Responsable del tratamiento</h2>
      <ul>
        <li>Responsable: <LegalValue value={LEGAL.ownerName} label="nombre y apellidos o razón social" /> ({SITE.name})</li>
        <li>NIF/CIF: <LegalValue value={LEGAL.taxId} label="NIF o CIF" /></li>
        <li>Domicilio: <LegalValue value={LEGAL.address} label="domicilio" /></li>
        <li>Correo para ejercer tus derechos: <LegalValue value={LEGAL.email || CONTACT.email} label="correo electrónico" /></li>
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
        <li>Recepción de formularios: {provider}, que recibe las solicitudes y las reenvía al correo de contacto. <mark className="pending">[REVISAR: confirmar titular del servicio, ubicación de los servidores y garantías para transferencias internacionales, p. ej. cláusulas contractuales tipo o decisión de adecuación]</mark></li>
        <li>Alojamiento web: GitHub Pages (GitHub, Inc., EE. UU.), que puede registrar datos técnicos de conexión como la dirección IP. <Pending>actualizar si se cambia de alojamiento</Pending></li>
        {isConfigured(CONTACT.whatsappNumber) && <li>Si nos escribes por WhatsApp, el servicio lo presta WhatsApp Ireland Ltd. (Meta) bajo sus propias condiciones.</li>}
      </ul>

      <h2>7. Tus derechos</h2>
      <p>Puedes ejercer los derechos de acceso, rectificación, supresión, oposición, limitación del tratamiento y portabilidad escribiendo a <LegalValue value={LEGAL.email || CONTACT.email} label="correo electrónico" />, indicando el derecho que deseas ejercer. Si consideras que no hemos tratado tus datos correctamente, puedes presentar una reclamación ante la Agencia Española de Protección de Datos (<a href="https://www.aepd.es" target="_blank" rel="noopener noreferrer">www.aepd.es</a>).</p>

      <h2>8. Seguridad</h2>
      <p>Aplicamos medidas técnicas y organizativas razonables para proteger tus datos. La web se sirve mediante conexión cifrada (HTTPS).</p>

      <p className="muted">Consulta también nuestra <Link to="/cookies">política de cookies</Link> y el <Link to="/aviso-legal">aviso legal</Link>.</p>
    </LegalShell>
  );
}

export function Cookies() {
  return (
    <LegalShell title="Política de cookies">
      <p>Titular de este sitio: <LegalValue value={LEGAL.ownerName} label="nombre y apellidos o razón social" />. Nombre comercial: {SITE.name}.</p>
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
