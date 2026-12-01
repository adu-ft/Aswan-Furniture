// @ts-nocheck
/**
 * Cloudflare Worker entry for Aswan Furniture & Interiors.
 * Serves static assets from ./dist and rewrites Open Graph, Twitter Card,
 * and canonical URLs in HTML responses to absolute HTTPS URLs so WhatsApp,
 * iMessage, Facebook, LinkedIn, and X reliably render the link preview card
 * on any workers.dev or custom domain.
 */
export default {
  async fetch(request, env) {
    const response = await env.ASSETS.fetch(request);
    const contentType = response.headers.get('content-type') || '';

    if (!contentType.includes('text/html')) {
      return response;
    }

    const requestUrl = new URL(request.url);
    const origin = requestUrl.origin;
    const pageUrl = `${origin}${requestUrl.pathname}`;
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
