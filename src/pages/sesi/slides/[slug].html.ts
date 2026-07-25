import type { APIRoute } from 'astro';

const slides = import.meta.glob('../../../data/slides/*.html', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

export const GET: APIRoute = ({ params }) => {
  const slug = params.slug;
  if (!slug) return new Response('Slide tidak ditemukan', { status: 404 });
  const key = Object.keys(slides).find((k) => k.endsWith(`/${slug}.html`));
  if (!key) return new Response('Slide tidak ditemukan', { status: 404 });
  return new Response(slides[key], {
    status: 200,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'private, no-store',
      'X-Frame-Options': 'SAMEORIGIN',
    },
  });
};
