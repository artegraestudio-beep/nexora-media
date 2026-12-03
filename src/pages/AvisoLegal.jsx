import LegalShell, { LegalValue } from '../components/LegalShell.jsx';
import { Pending } from '../components/Ui.jsx';
import { LEGAL, SITE, CONTACT, isConfigured } from '../config/site.js';

export default function AvisoLegal() {
  const email = LEGAL.email || CONTACT.email;
  return (
    <LegalShell title="Aviso legal">
      <h2>1. Datos identificativos</h2>
      <p>En cumplimiento del artículo 10 de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI-CE), se informa de los datos del titular de este sitio web:</p>
      <ul>
        <li>Titular: <LegalValue value={LEGAL.ownerName} label="nombre y apellidos o razón social" />{LEGAL.legalForm ? ` (${LEGAL.legalForm})` : ''}</li>
        <li>Nombre comercial: {SITE.name}</li>
        <li>NIF: 77413194R</li>
        <li>Domicilio: <LegalValue value={LEGAL.address} label="domicilio a efectos de notificaciones" /></li>
        <li>
          Correo electrónico:{' '}
          {isConfigured(email) ? (
            <a href={`mailto:${email}`}><strong>{email}</strong></a>
          ) : (
            <Pending>correo electrónico de contacto</Pending>
          )}
        </li>
        {isConfigured(CONTACT.phone) && (
          <li>
            Teléfono: <a href={`tel:${CONTACT.phone.replace(/\s/g, '')}`}><strong>{CONTACT.phone}</strong></a>
          </li>
        )}
        <li>Datos registrales: no aplican (el titular es una persona física, no una sociedad mercantil).</li>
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
