// Eigener Mini-Proxy für den Binance-Abruf im Web/iOS (Cloudflare Worker, kostenlos).
// Er leitet nur lesende Binance-Anfragen weiter und speichert nichts.
// Das Secret verlässt dein Gerät nie: signiert wird in der App.
export default {
  async fetch(req) {
    const cors = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Headers': 'X-MBX-APIKEY',
      'Access-Control-Allow-Methods': 'GET,OPTIONS',
      'Access-Control-Expose-Headers': 'x-mbx-used-weight-1m,retry-after'
    };
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
    const u = new URL(req.url);
    if (req.method !== 'GET' || !/^\/(api|sapi)\//.test(u.pathname))
      return new Response('nicht erlaubt', { status: 403, headers: cors });
    const r = await fetch('https://api.binance.com' + u.pathname + u.search,
      { headers: { 'X-MBX-APIKEY': req.headers.get('X-MBX-APIKEY') || '' } });
    const h = new Headers(r.headers);
    for (const k in cors) h.set(k, cors[k]);
    return new Response(r.body, { status: r.status, headers: h });
  }
};
