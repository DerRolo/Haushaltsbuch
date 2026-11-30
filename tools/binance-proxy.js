// Eigener Mini-Proxy für den Binance-Abruf im Web/iOS (Cloudflare Worker, kostenlos).
// Er leitet nur lesende Binance-Anfragen weiter und speichert nichts.
// Das Secret verlässt dein Gerät nie: signiert wird in der App.
// Binance (CloudFront) blockt manche Hosts für Cloudflare-Adressen: daher User-Agent
// und mehrere Hosts nacheinander (api-gcp.binance.com liegt nicht hinter CloudFront).
const HOSTS = ['api-gcp.binance.com', 'api.binance.com', 'api1.binance.com', 'api2.binance.com', 'api3.binance.com', 'api4.binance.com'];
export default {
  async fetch(req) {
    const cors = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Headers': 'X-MBX-APIKEY',
      'Access-Control-Allow-Methods': 'GET,OPTIONS',
      'Access-Control-Expose-Headers': 'x-mbx-used-weight-1m,retry-after,x-proxy-host'
    };
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
    const u = new URL(req.url);
    if (req.method !== 'GET' || !/^\/(api|sapi)\//.test(u.pathname))
      return new Response('nicht erlaubt', { status: 403, headers: cors });
    const hd = {
      'X-MBX-APIKEY': req.headers.get('X-MBX-APIKEY') || '',
      'User-Agent': 'Mozilla/5.0 (compatible; Krypto-Buch)',
      'Accept': 'application/json'
    };
    let last = null, notes = [];
    for (const host of HOSTS) {
      try {
        const r = await fetch('https://' + host + u.pathname + u.search, { headers: hd });
        const json = (r.headers.get('content-type') || '').includes('json');
        if (json || (r.status !== 403 && r.status !== 451)) {
          const h = new Headers(r.headers);
          for (const k in cors) h.set(k, cors[k]);
          h.set('x-proxy-host', host);
          return new Response(r.body, { status: r.status, headers: h });
        }
        notes.push(host + ' ' + r.status);
      } catch (e) { notes.push(host + ' Fehler'); }
    }
    return new Response('Binance blockt diesen Proxy auf allen Hosts: ' + notes.join(' · '), { status: 502, headers: cors });
  }
};
