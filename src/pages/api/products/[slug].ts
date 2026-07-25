import type { APIRoute } from 'astro';

/**
 * Proxy academy product API to bypass CORS for cross-domain deployments.
 * Browser-side: fetch('/api/products/<slug>') — same-origin, no preflight.
 * Worker-side: forwards to academy and returns JSON as-is.
 */
const ACADEMY = 'https://academy.founderplus.id/api/dev';

export const GET: APIRoute = async ({ params }) => {
  const slug = params.slug;
  if (!slug || typeof slug !== 'string') {
    return Response.json({ status: 'error', message: 'slug required' }, { status: 400 });
  }
  // Whitelist slug shape — alphanum + hyphens only — to avoid SSRF games.
  if (!/^[a-z0-9-]+$/i.test(slug)) {
    return Response.json({ status: 'error', message: 'invalid slug' }, { status: 400 });
  }

  try {
    const upstream = await fetch(`${ACADEMY}/products/${slug}`, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
        'X-Requested-With': 'XMLHttpRequest',
      },
    });
    const body = await upstream.text();
    return new Response(body, {
      status: upstream.status,
      headers: {
        'Content-Type': upstream.headers.get('Content-Type') ?? 'application/json',
        'Cache-Control': 'public, max-age=60',
      },
    });
  } catch (e) {
    return Response.json(
      { status: 'error', message: 'upstream failed' },
      { status: 502 },
    );
  }
};
