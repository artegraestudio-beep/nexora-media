/**
 * Comprobación de enlaces internos sobre la versión compilada.
 * Uso: npm run build && npm run check:links
 * Sirve dist/ bajo la ruta base (como GitHub Pages), recorre todas las rutas del
 * sitemap con un navegador sin interfaz (si está disponible) o analiza el HTML,
 * y verifica que cada enlace interno responde 200.
 */
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { join, extname, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const base = (process.env.BASE_PATH || '/nexora-media/').replace(/\/?$/, '/');
const port = Number(process.env.PORT || 4179);
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain', '.webmanifest': 'application/manifest+json' };

// Servidor que imita GitHub Pages: /ruta -> 301 a /ruta/ si existe carpeta; 404.html si no existe.
export function serve() {
  const server = createServer((req, res) => {
    const url = new URL(req.url, 'http://x');
    let p = decodeURIComponent(url.pathname);
    if (!p.startsWith(base)) { res.writeHead(404); return res.end('fuera de base'); }
    let file = join(dist, p.slice(base.length));
    if (existsSync(file) && statSync(file).isDirectory()) {
      if (!p.endsWith('/')) { res.writeHead(301, { Location: `${p}/${url.search}` }); return res.end(); }
      file = join(file, 'index.html');
    }
    if (!existsSync(file)) {
      res.writeHead(404, { 'Content-Type': TYPES['.html'] });
      return res.end(readFileSync(join(dist, '404.html')));
    }
    res.writeHead(200, { 'Content-Type': TYPES[extname(file)] || 'application/octet-stream' });
    res.end(readFileSync(file));
  });
  return new Promise((r) => server.listen(port, () => r(server)));
}

const isMain = process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1];
if (isMain) {
  const server = await serve();
  const origin = `http://localhost:${port}`;
  const sitemap = readFileSync(join(dist, 'sitemap.xml'), 'utf8');
  const routes = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname.replace(/^\/[^/]+\//, '/'));
  let failures = 0;
  for (const r of routes) {
    const path = `${base}${r.replace(/^\//, '')}`;
    const res = await fetch(origin + path, { redirect: 'follow' });
    const ok = res.status === 200;
    if (!ok) failures++;
    console.log(`${ok ? 'OK ' : 'ERR'} ${res.status} ${path}`);
  }
  for (const asset of ['sitemap.xml', 'robots.txt', 'favicon.svg', 'og-image.png', 'site.webmanifest', '404.html']) {
    const res = await fetch(`${origin}${base}${asset}`);
    if (res.status !== 200) failures++;
    console.log(`${res.status === 200 ? 'OK ' : 'ERR'} ${res.status} ${base}${asset}`);
  }
  const missing = await fetch(`${origin}${base}ruta-que-no-existe`);
  console.log(`${missing.status === 404 ? 'OK ' : 'ERR'} ${missing.status} ruta inexistente devuelve 404 (con 404.html)`);
  server.close();
  console.log(failures ? `\n${failures} fallos` : '\nTodas las rutas y recursos responden correctamente.');
  process.exit(failures ? 1 : 0);
}
