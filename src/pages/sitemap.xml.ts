import { readingOrder } from '../novel';
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

const escapeXml = (value: string) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');

export const GET: APIRoute = async ({ site }) => {
  const origin = site ?? new URL('https://www.voidlesstale.com');
  const pages = await getCollection('pages', ({ data }) => !data.draft);
  const posts = await getCollection('devlog', ({ data }) => !data.draft);
  const paths = new Set(['/', '/smith/', '/devlog/', ...pages.map(page => `/${page.id}/`), ...posts.map(post => `/devlog/${post.id}/`)]);
  paths.add('/light-novel/');
  for (const page of await readingOrder()) paths.add(page.href);
  const entries = [...paths].map(path => `  <url><loc>${escapeXml(new URL(path, origin).href)}</loc></url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
