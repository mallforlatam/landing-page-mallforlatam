// Dominio canónico del landing (sin www). Lo usan metadataBase, el
// sitemap y robots.txt.
export const SITE_URL = 'https://mallforlatam.com';

// Rutas públicas del sitio (las 13 páginas), para el sitemap.
export const SITE_ROUTES = [
  '',
  '/app-movil',
  '/ayuda',
  '/carreras',
  '/contacto',
  '/cookies',
  '/devoluciones',
  '/envios',
  '/extension',
  '/nosotros',
  '/precios',
  '/privacidad',
  '/terminos',
] as const;
