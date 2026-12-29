import type { APIRoute } from 'astro';
const paths = ['/', '/research/', '/publications/', '/career/', '/teaching/', '/honors/', '/contact/'];
export const GET: APIRoute = ({ site }) => {
  const location = site ?? new URL('https://roshaneataylor.github.io');
  const items = paths.map(path => '<url><loc>'+new URL(path,location)+'</loc></url>').join('');
  return new Response('<?xml version="1.0" encoding="UTF-8"?>'+'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+items+'</urlset>',{headers:{'Content-Type':'application/xml; charset=utf-8'}});
};
