import type { APIRoute } from 'astro';
import { projects } from '../data/projects';

export const prerender = true;

export const GET: APIRoute = ({ site }) => {
  const baseUrl = (site?.toString() || 'https://jpdatahive.github.io').replace(/\/$/, '');
  const today = new Date().toISOString().split('T')[0];

  const staticRoutes = ['', '/tese', '/fieldwork', '/sobre', '/mosaico'];
  const projectRoutes = projects.map((p) => `/projetos/${p.slug}`);
  const allRoutes = [...staticRoutes, ...projectRoutes];

  const urlsXml = allRoutes
    .map((route) => {
      const loc = route === '' ? `${baseUrl}/` : `${baseUrl}${route}/`;
      const priority = route === '' ? '1.0' : route.startsWith('/projetos/') ? '0.8' : '0.9';
      return `  <url>
    <loc>${loc}</loc>
    <lastmod>${today}</lastmod>
    <priority>${priority}</priority>
  </url>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlsXml}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
