import type { APIRoute } from 'astro';
import { visibleArticles } from '../lib/wpisy';

// Tylko strony do indeksowania. /dziekujemy/ i 404 celowo pominięte.
// Artykuły trafiają tu dopiero w dniu swojej publikacji, razem z listą /wpisy/.
export const GET: APIRoute = ({ site }) => {
  const built = new Date().toISOString().slice(0, 10);
  const pages = [
    { path: '/', lastmod: built },
    ...(visibleArticles.length > 0 ? [{ path: '/wpisy/', lastmod: visibleArticles[0].date }] : []),
    ...visibleArticles.map((article) => ({ path: article.href, lastmod: article.date })),
    { path: '/polityka-prywatnosci/', lastmod: built },
  ];
  const urls = pages
    .map(({ path, lastmod }) => `  <url><loc>${new URL(path, site).href}</loc><lastmod>${lastmod}</lastmod></url>`)
    .join('\n');

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'content-type': 'application/xml; charset=utf-8' } },
  );
};
