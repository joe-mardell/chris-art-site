import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { site } from '../config/site.config';

export const GET: APIRoute = async () => {
  const artworks = await getCollection('artworks');
  const staticPages = ['', '/work', '/about', '/commissions', '/contact', '/care'];
  const artworkPages = artworks.map(a => `/work/${a.slug}`);
  const all = [...staticPages, ...artworkPages];

  const urls = all
    .map(path => `  <url><loc>${site.url}${path}</loc></url>`)
    .join('\n');

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`,
    { headers: { 'Content-Type': 'application/xml' } }
  );
};
