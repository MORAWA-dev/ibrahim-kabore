import { getCollection } from 'astro:content';
import { withBase } from '../utils/site';

export async function GET({ site }: { site: URL | undefined }) {
  const root = site ?? new URL('https://ibrahimkabore.me');
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  const paths = ['/', '/research/', '/projects/', '/blog/', '/cv/', '/about/', ...posts.map(post => `/blog/${post.id}/`)];
  const entries = paths.map(path => `<url><loc>${new URL(withBase(path), root).href.replace(/&/g, '&amp;')}</loc></url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
