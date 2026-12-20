import type { APIRoute } from 'astro';
import registry from '../data/registry.json';
import site from '../data/site.json';

export const GET: APIRoute = () => {
  const urls = registry.pages.map((p) => `  <url><loc>${site.url}${p.url === '/' ? '/' : p.url}</loc><lastmod>${registry.reviewDate}</lastmod></url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`, { headers: { 'Content-Type': 'application/xml' } });
};
