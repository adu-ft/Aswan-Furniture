// @ts-nocheck
/**
 * Cloudflare Worker entry for Aswan Furniture & Interiors.
 * 1. Proxies /__supabase_storage/* and /__supabase_rest/* over Cloudflare's backbone
 *    with edge caching so Indian ISPs never block/time out visitor image or lead requests.
 * 2. Serves static assets from ./dist and rewrites Open Graph, Twitter Card,
 *    and canonical URLs in HTML responses to absolute HTTPS URLs.
 */
const SUPABASE_ORIGIN = 'https://pnxoqswelandysjvpbpt.supabase.co';
const STORAGE_PROXY_PREFIX = '/__supabase_storage/';
const REST_PROXY_PREFIX = '/__supabase_rest/';

export default {
  async fetch(request, env) {
    const requestUrl = new URL(request.url);
    const { pathname, search } = requestUrl;

    // Edge-cached same-origin proxy for Supabase Storage images
    if (pathname.startsWith(STORAGE_PROXY_PREFIX)) {
      const bucketAndPath = pathname.slice(STORAGE_PROXY_PREFIX.length);
      const upstreamUrl = `${SUPABASE_ORIGIN}/storage/v1/object/public/${bucketAndPath}${search}`;
      const upstreamResp = await fetch(upstreamUrl, {
        method: request.method === 'HEAD' ? 'HEAD' : 'GET',
        cf: {
          cacheEverything: true,
          cacheTtl: 31536000,
        },
      });
      const headers = new Headers(upstreamResp.headers);
      if (upstreamResp.ok) {
        headers.set('Cache-Control', 'public, max-age=31536000, immutable');
      }
      headers.set('Access-Control-Allow-Origin', '*');
      return new Response(upstreamResp.body, {
        status: upstreamResp.status,
        statusText: upstreamResp.statusText,
        headers,
      });
    }

    // Same-origin proxy for Supabase PostgREST / RPC endpoints
    if (pathname.startsWith(REST_PROXY_PREFIX)) {
      const restPath = pathname.slice(REST_PROXY_PREFIX.length);
      const upstreamUrl = `${SUPABASE_ORIGIN}/rest/${restPath}${search}`;
      const forwardHeaders = new Headers();
      for (const headerName of ['apikey', 'authorization', 'content-type', 'prefer', 'accept']) {
        const val = request.headers.get(headerName);
        if (val) forwardHeaders.set(headerName, val);
      }
      const upstreamResp = await fetch(upstreamUrl, {
        method: request.method,
        headers: forwardHeaders,
        body:
          request.method === 'GET' || request.method === 'HEAD'
            ? undefined
            : request.body,
      });
      return new Response(upstreamResp.body, {
        status: upstreamResp.status,
        statusText: upstreamResp.statusText,
        headers: upstreamResp.headers,
      });
    }

    const response = await env.ASSETS.fetch(request);
    const contentType = response.headers.get('content-type') || '';

    if (!contentType.includes('text/html')) {
      return response;
    }

    const origin = requestUrl.origin;
    const pageUrl = `${origin}${pathname}`;
    const absoluteOgImage = `${origin}/og-preview.jpg?v=2`;

    return new HTMLRewriter()
      .on('meta[property="og:url"]', {
        element(el) {
          el.setAttribute('content', pageUrl);
        },
      })
      .on(
        'meta[property="og:image"], meta[property="og:image:secure_url"], meta[name="twitter:image"]',
        {
          element(el) {
            el.setAttribute('content', absoluteOgImage);
          },
        }
      )
      .on('link[rel="image_src"]', {
        element(el) {
          el.setAttribute('href', absoluteOgImage);
        },
      })
      .on('link[rel="canonical"]', {
        element(el) {
          el.setAttribute('href', pageUrl);
        },
      })
      .transform(response);
  },
};
