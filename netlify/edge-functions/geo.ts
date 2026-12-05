// Returns only the visitor's two-letter country code (from Netlify's edge location data) so daily activity
// can be counted by country. The IP address is never returned or stored.
export default (_req: Request, context: { geo?: { country?: { code?: string } } }) =>
  new Response(JSON.stringify({ country: context.geo?.country?.code || null }), {
    headers: { 'content-type': 'application/json', 'cache-control': 'private, no-store' },
  });

export const config = { path: '/api/geo' };
