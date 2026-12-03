/**
 * Post-compilación para GitHub Pages:
 *  1. Genera un index.html estático por cada ruta (URLs limpias con respuesta 200)
 *     con su <title>, descripción, canonical, Open Graph y JSON-LD.
 *  2. Genera 404.html (fallback SPA con noindex).
 *  3. Genera sitemap.xml y robots.txt con la URL pública.
 *  4. Añade .nojekyll.
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE } from '../src/config/site.js';
import { allRoutes, notFoundMeta } from '../src/data/routes.js';
import { buildOrganizationJsonLd } from '../src/lib/jsonld.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const siteUrl = (process.env.SITE_URL || SITE.url).replace(/\/+$/, '');
const template = readFileSync(join(dist, 'index.html'), 'utf8');

if (!template.includes('<!--seo-->')) {
  console.error('postbuild: no se encontró el marcador <!--seo--> en dist/index.html');
  process.exit(1);
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pageUrl = (path) => `${siteUrl}${path === '/' ? '/' : `${path}/`}`;

const orgLd = buildOrganizationJsonLd(siteUrl);
const websiteLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${siteUrl}/#website`,
  name: SITE.name,
  url: `${siteUrl}/`,
  inLanguage: SITE.lang,
  publisher: { '@id': `${siteUrl}/#organization` },
};
const ldScript = (obj) => `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`;

function render({ title, description, path, noindex = false }) {
  const url = path ? pageUrl(path) : '';
  const head = [
    !noindex && url ? `<link rel="canonical" href="${esc(url)}" />` : '',
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${esc(SITE.name)}" />`,
    `<meta property="og:locale" content="${SITE.locale}" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    url ? `<meta property="og:url" content="${esc(url)}" />` : '',
    `<meta property="og:image" content="${siteUrl}/og-image.png" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="NEXORA MEDIA — Páginas web profesionales para negocios" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(title)}" />`,
    `<meta name="twitter:description" content="${esc(description)}" />`,
    `<meta name="twitter:image" content="${siteUrl}/og-image.png" />`,
    ldScript(orgLd),
    path === '/' ? ldScript(websiteLd) : '',
  ]
    .filter(Boolean)
    .join('\n    ');

  return template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`)
    .replace(/<meta name="description" content="[^"]*"\s*\/?>/, `<meta name="description" content="${esc(description)}" />`)
    .replace(/<meta name="robots" content="[^"]*"\s*\/?>/, `<meta name="robots" content="${noindex ? 'noindex, follow' : 'index, follow'}" />`)
    .replace('<!--seo-->', head);
}

for (const route of allRoutes) {
  const html = render(route);
  const outDir = route.path === '/' ? dist : join(dist, route.path);
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, 'index.html'), html);
}

writeFileSync(join(dist, '404.html'), render({ ...notFoundMeta, path: '', noindex: true }));

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allRoutes
  .map((r) => `  <url>\n    <loc>${pageUrl(r.path)}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${r.priority}</priority>\n  </url>`)
  .join('\n')}
</urlset>
`;
writeFileSync(join(dist, 'sitemap.xml'), sitemap);

writeFileSync(
  join(dist, 'robots.txt'),
  `# NEXORA MEDIA\nUser-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`,
);

if (!existsSync(join(dist, '.nojekyll'))) writeFileSync(join(dist, '.nojekyll'), '');

console.log(`postbuild: ${allRoutes.length} rutas + 404.html, sitemap.xml y robots.txt generados para ${siteUrl}`);
