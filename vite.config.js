import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Ruta base de publicación.
// - GitHub Pages de proyecto: https://USUARIO.github.io/nexora-media/  -> BASE_PATH=/nexora-media/
// - Dominio propio (p. ej. https://www.tudominio.es/)                 -> BASE_PATH=/
// Se puede sobrescribir con la variable de entorno BASE_PATH al compilar.
const base = process.env.BASE_PATH || '/nexora-media/';

export default defineConfig({
  base: base.endsWith('/') ? base : `${base}/`,
  plugins: [react()],
  build: {
    target: 'es2020',
    cssCodeSplit: true,
  },
});
