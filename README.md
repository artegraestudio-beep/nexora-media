# NEXORA MEDIA — Web comercial

Web profesional de **NEXORA MEDIA**, agencia de diseño y desarrollo web con IA para autónomos, comercios y pequeños negocios de Pontevedra, Galicia y toda España.

- **Tecnología:** React 19 + Vite 8 + React Router, JavaScript moderno, CSS propio (sin frameworks de pago).
- **Alojamiento:** gratuito en GitHub Pages (despliegue automático con GitHub Actions).
- **Tipografías:** Inter y Space Grotesk alojadas en la propia web (sin Google Fonts → sin transferencia de IP a terceros).
- **Sin cookies** de analítica ni de terceros en su configuración actual.

---

## 1. Qué incluye

| Página | Ruta | Contenido |
|---|---|---|
| Inicio | `/` | Hero con mensaje comercial y CTAs («Quiero mi página web», «Ver servicios»), servicios, precio de lanzamiento, sectores, portfolio, proceso, FAQ y CTA final («Contactar») |
| Servicios | `/servicios` | Los 10 servicios, cada uno con **página individual** en `/servicios/<slug>` |
| Soluciones por sectores | `/sectores` | Restaurantes, peluquerías y estética, talleres, comercios, autónomos, pymes |
| Precios | `/precios` | Web Esencial desde 149 €, Profesional desde 299 €, Avanzada desde 499 €, Tienda online a presupuesto + condiciones y exclusiones |
| Portfolio | `/portfolio` | 4 **demostraciones conceptuales** (restaurante, peluquería, taller mecánico, tienda de belleza) claramente etiquetadas; estructura lista para trabajos reales |
| Cómo trabajamos | `/como-trabajamos` | Proceso en 6 pasos y compromisos |
| Preguntas frecuentes | `/preguntas-frecuentes` | 9 preguntas + datos estructurados FAQPage |
| Contacto | `/contacto` | Formulario de captación completo |
| Aviso legal / Privacidad / Cookies | `/aviso-legal`, `/privacidad`, `/cookies` | Plantillas editables con marcas **[PENDIENTE]** |
| 404 | cualquier otra | Página de error útil |

El botón **«Solicitar presupuesto»** está siempre visible en la cabecera.

### Formulario de contacto (`src/components/ContactForm.jsx`)
- Campos: nombre, nombre del negocio, correo, teléfono (opcional), tipo de web, presupuesto aproximado, descripción y **consentimiento expreso**.
- Validación con mensajes claros en español, foco en el primer error, atributos ARIA.
- Antispam: campo trampa (honeypot) + tiempo mínimo de rellenado (4 s, configurable).
- Sin envíos duplicados: botón desactivado mientras envía, bloqueo de doble clic y detección de la misma solicitud reenviada en la misma sesión.
- **Solo muestra «enviada correctamente» si el servidor responde 2xx** (y no indica `success:false`). Errores de red, tiempo de espera o rechazo se comunican claramente diciendo que **NO** se ha enviado.
- Si no hay endpoint configurado, el formulario **no envía nada** y lo dice honestamente; ofrece correo/WhatsApp solo si están configurados.
- Enlaces `/contacto?plan=esencial` o `?servicio=<slug>` preseleccionan el tipo de web.

### SEO técnico
- Título, descripción, canonical y Open Graph/Twitter **por ruta** (en el navegador con `useSeo` y en el HTML estático generado en la compilación).
- Un `index.html` estático por ruta → URLs limpias (`/precios/`) que responden 200 en GitHub Pages, sin trucos de redirección.
- `sitemap.xml` y `robots.txt` generados automáticamente con la URL pública.
- JSON-LD `ProfessionalService` y `WebSite`. Teléfono, correo y dirección **se omiten** mientras no estén configurados (no se inventan).
- Imagen Open Graph 1200×630 (`public/og-image.png`).

### Accesibilidad y rendimiento
- HTML semántico, enlace «Saltar al contenido», foco visible, menú móvil con `aria-expanded` y cierre con Escape, contraste AA, `prefers-reduced-motion` y `forced-colors` respetados, campos de 16 px (sin zoom en iOS), objetivos táctiles ≥ 44 px.
- Páginas cargadas bajo demanda (code splitting); ~98 KB gzip de JS inicial; sin imágenes pesadas (las maquetas son HTML/CSS).

---

## 2. Ejecutar en local

Requisitos: **Node.js 20.19+ o 22+**.

```bash
npm install
npm run dev          # http://localhost:5173/nexora-media/
npm run lint         # revisión de código
npm run build        # genera dist/ (con HTML por ruta, sitemap y robots)
npm run check:links  # sirve dist/ como GitHub Pages y comprueba todas las rutas
npm run preview      # vista previa de la compilación
```

---

## 3. Publicar gratis en GitHub Pages (paso a paso)

1. Entra en GitHub con tu cuenta **artegraestudio-beep** y crea un repositorio **público** llamado `nexora-media` (sin README).
2. Sube el proyecto (todo salvo `node_modules/` y `dist/`):
   ```bash
   cd nexora-media-web
   git init
   git add .
   git commit -m "Web NEXORA MEDIA"
   git branch -M main
   git remote add origin https://github.com/artegraestudio-beep/nexora-media.git
   git push -u origin main
   ```
   (También puedes arrastrar los archivos en la web de GitHub con «Add file → Upload files», incluida la carpeta oculta `.github`.)
3. En el repositorio: **Settings → Pages → Build and deployment → Source: «GitHub Actions»**.
4. Ve a la pestaña **Actions**: el flujo «Publicar en GitHub Pages» (`.github/workflows/deploy.yml`) compila, revisa el código, comprueba enlaces y publica. Tarda 1-2 minutos.
5. Tu web estará en **https://artegraestudio-beep.github.io/nexora-media/**.

### Ruta base (base path)
- El flujo calcula la ruta base automáticamente como `/<nombre-del-repositorio>/`. Si llamas al repositorio de otra forma, funciona igual.
- En local, la ruta base por defecto es `/nexora-media/` (`vite.config.js`). Para cambiarla: `BASE_PATH=/otra-ruta/ npm run build`.
- La URL pública para canonical/sitemap está en `src/config/site.js` (`SITE.url`) o en la variable `SITE_URL`.

### Dominio propio (cuando lo tengas)
1. Compra el dominio (p. ej. `nexoramedia.es`) y en **Settings → Pages → Custom domain** escríbelo; configura los DNS que indica GitHub y activa «Enforce HTTPS».
2. En **Settings → Secrets and variables → Actions → Variables** crea `BASE_PATH` = `/` y `SITE_URL` = `https://www.tudominio.es`.
3. Actualiza también `SITE.url` en `src/config/site.js` y vuelve a publicar.

---

## 4. Formulario, correo y WhatsApp

La web está conectada así en `src/config/site.js`:

- **Correo público:** kiddloremzzz@gmail.com (enlaces `mailto:` y ejercicio de derechos).
- **Teléfono / WhatsApp:** +34 663 82 19 09. El botón de WhatsApp abre `https://wa.me/34663821909` con un mensaje inicial en español. Si vacías el número en la configuración, el botón se oculta.
- **Formulario:** FormSubmit (gratis, sin cuenta) en `https://formsubmit.co/ajax/kiddloremzzz@gmail.com`. El envío es POST JSON; el asunto es «Nueva solicitud web — Nexora Media»; plantilla de tabla; captcha de FormSubmit desactivado porque ya hay antispam propio (campo trampa `_honey` + tiempo mínimo). El éxito solo se muestra si la respuesta incluye `success: true`.

### Activación obligatoria (FormSubmit)
FormSubmit, en el **primer envío real**, responde que el formulario necesita activación (HTTP 200 con `success: "false"`) y dice haber enviado un correo a kiddloremzzz@gmail.com. Hasta que pulses el enlace «Activate Form» de ese correo, **las solicitudes no se entregan al buzón**. La web muestra un error claro en ese caso, nunca un éxito falso.

Si el correo de activación no aparece: busca «FormSubmit» o «Activate Form» en la bandeja, en **Spam** y en **Promociones**; el remitente suele ser `submissions@formsubmit.co`. Añádelo a contactos si lo encuentras. Vuelve a enviar el formulario para que FormSubmit genere otro correo de activación. Si tras varios intentos no llega nada, FormSubmit puede no estar entregando bien a Gmail (su remitente ha llegado a aparecer en listas antispam); en ese caso usa WhatsApp o el correo directo y plantea cambiar a Web3Forms o Formspree (requieren una clave o una cuenta).

Si más adelante cambias de proveedor, puedes usar Formspree, Web3Forms o Getform dejando `provider` y `endpoint` en el mismo archivo (o las variables de repositorio `VITE_FORM_PROVIDER` / `VITE_FORM_ENDPOINT`).

---

## 5. Editar contenido

Todo el contenido comercial es **data-driven** (preparado para venir de una base de datos en el futuro):

| Archivo | Qué contiene |
|---|---|
| `src/config/site.js` | Contacto, formulario, datos legales, URL pública |
| `src/data/services.js` | Los 10 servicios (y sus páginas) |
| `src/data/pricing.js` | Paquetes y exclusiones |
| `src/data/portfolio.js` | Demostraciones y futuros trabajos reales (ver plantilla en el archivo) |
| `src/data/sectors.js`, `faqs.js`, `process.js` | Sectores, preguntas, proceso |
| `src/data/routes.js` | Títulos y descripciones SEO por página |
| `src/pages/Legal.jsx` | Textos legales |

**Añadir un trabajo real al portfolio:** copia el modelo comentado en `src/data/portfolio.js` con `type: 'client'` (solo con permiso del cliente). Aparecerá automáticamente en la sección «Proyectos reales» con la etiqueta «Proyecto real».

---

## 6. Panel de administración

No se incluye un panel en la web estática porque **no sería seguro** sin backend. La arquitectura propuesta (Supabase gratis con Auth + Row Level Security, esquema SQL completo para solicitudes, clientes, proyectos, presupuestos, servicios, precios, portfolio y contenido) está en **[`docs/ADMIN_ARCHITECTURE.md`](docs/ADMIN_ARCHITECTURE.md)**.

---

## 7. ✅ Lista de datos e integraciones pendientes para empezar a recibir clientes

**Imprescindible antes de recoger datos personales**
- [x] **Titular**: Francisco Timas Oubiña (persona física, autónomo)
- [x] **Identificación fiscal**: incluida únicamente en el aviso legal (LSSI-CE art. 10). No aparece en privacidad, cookies, pie, metadatos ni datos estructurados.
- [ ] **Domicilio** a efectos de notificaciones → `LEGAL.address`
- [x] **Correo de contacto** y para ejercer derechos: kiddloremzzz@gmail.com
- [x] **Formulario** conectado a FormSubmit (destino: el mismo correo). Pendiente: **primer envío de prueba hecho por ti** y pulsar el enlace de activación que llegará a ese buzón.
- [ ] **Revisión legal** de Aviso legal, Privacidad y Cookies por un profesional; completar los **[PENDIENTE]** que quedan (domicilio, plazo de conservación, [REVISAR] transferencias internacionales de FormSubmit, jurisdicción, fecha de revisión)
- [ ] Confirmar con la asesoría si los precios se muestran con o sin IVA → `PRICING_TAX_NOTE`

**Muy recomendable para captar clientes**
- [x] **Teléfono / WhatsApp**: +34 663 82 19 09
- [ ] **Perfil de Empresa en Google (Google Business Profile)** con zona de servicio Pontevedra/Galicia
- [ ] **Dominio propio** (p. ej. `.es`) + correo con el dominio
- [ ] **Google Search Console**: verificar la web y enviar `sitemap.xml`
- [ ] **Redes sociales** (Instagram, LinkedIn…) → `CONTACT.social`
- [ ] **Logotipo definitivo** (el actual es un monograma provisional) y, si quieres, tu foto/presentación personal
- [ ] **Fotos reales** de trabajos cuando existan; sustituir/añadir al portfolio solo proyectos reales con permiso
- [ ] Modelo de **presupuesto y contrato** por escrito (alcance, revisiones, plazos, pagos)
- [ ] Testimonios **reales** (solo cuando existan y con autorización)

**Opcional / más adelante**
- [ ] Analítica respetuosa con la privacidad (si usa cookies: banner de consentimiento + actualizar política)
- [ ] Panel de administración (ver `docs/ADMIN_ARCHITECTURE.md`)
- [ ] Antispam reforzado (Cloudflare Turnstile) si llega spam

---

## 8. Migración desde el borrador anterior (zip `nexora-media`)

El borrador estático (index.html, styles.css, script.js, config.js) se ha migrado así:

| Borrador | Ahora |
|---|---|
| `config.js` (`contactEmail`, `whatsappNumber`, `formEndpoint` vacíos) | `src/config/site.js` (`CONTACT.email`, `CONTACT.whatsappNumber`, `FORM.endpoint`), mismos principios: vacío = no se muestra / no envía |
| `script.js`: menú móvil, año del pie, envío por `fetch` con aviso si no hay endpoint | `Header.jsx` (menú accesible con Escape), `Footer.jsx` (año), `ContactForm.jsx` + `lib/submitLead.js` (validación, antispam, anti-duplicados, timeout, éxito solo con 2xx) |
| Hero «Tu negocio merece una web…», ventana simulada y tarjetas flotantes | `Home.jsx` + `HeroVisual.jsx` (misma idea, rediseñada) |
| Servicios (4), precio 149 €, sectores (4), proceso (4 pasos), FAQ (4) | Ampliados a 10 servicios con página propia, 4 paquetes, 6 sectores, 6 pasos, 9 preguntas; se conservan los textos y avisos del borrador |
| Avisos honestos (precio orientativo, extras aparte, sin datos inventados, portfolio sin trabajos ficticios) | Conservados y reforzados |
| Google Fonts (DM Sans / Space Grotesk) | **Cambiado** a fuentes autoalojadas (Inter / Space Grotesk): evita enviar la IP de los visitantes a Google sin consentimiento y acelera la carga |
| Publicación «Deploy from a branch» | **Cambiado** a GitHub Actions, necesario porque React/Vite requiere compilar |

Nada funcional del borrador se ha eliminado.

---

## 9. Estructura

```
nexora-media-web/
├── .github/workflows/deploy.yml   # Publicación automática en GitHub Pages
├── docs/ADMIN_ARCHITECTURE.md     # Panel privado: arquitectura + SQL
├── public/                        # favicon, og-image, manifest
├── scripts/postbuild.mjs          # HTML por ruta, 404.html, sitemap, robots
├── scripts/check-links.mjs        # Comprobación de rutas y recursos
├── screenshots-review/            # Capturas de revisión (móvil 390 px y escritorio)
├── src/
│   ├── config/site.js             # ← ÚNICO archivo de configuración
│   ├── data/                      # Contenido (servicios, precios, portfolio…)
│   ├── components/                # Componentes reutilizables
│   ├── pages/                     # Páginas
│   ├── hooks/useSeo.js
│   ├── lib/                       # Envío y validación del formulario, JSON-LD
│   └── styles/global.css          # Sistema de diseño
├── index.html
└── vite.config.js
```
