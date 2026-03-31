/** Rutas a archivos en `public/` (Vite + base relativo para GitHub Pages). */
export function publicImage(filename) {
  const base = import.meta.env.BASE_URL;
  const name = filename.startsWith('/') ? filename.slice(1) : filename;
  return `${base}${name}`;
}
