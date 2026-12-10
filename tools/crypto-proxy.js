// Eigener Mini-Proxy für den Börsen-Abruf im Web/iOS (Cloudflare Worker, kostenlos).
// Er leitet nur lesende (GET) Anfragen weiter und speichert nichts. Das Secret verlässt dein Gerät nie:
// signiert wird in der App. Version 4 (neu: GET /version meldet die Version, damit die App prüfen kann, ob der Worker aktuell ist): Binance (/api, /sapi), KuCoin (/kc/...), Gate.io (/gt/...), Gate.io EU (/ge/...), Crypto.com (/cd/..., nur lesende private/get-* und private/user-balance per POST).
const BINANCE = ['api-gcp.binance.com', 'api.binance.com', 'api1.binance.com', 'api2.binance.com', 'api3.binance.com', 'api4.binance.com'];
const OTHER = { '/kc/': 'api.kucoin.com', '/gt/': 'api.gateio.ws', '/ge/': 'api.gateeu.com', '/cd/': 'api.crypto.com' };
const VERSION = 4;
const PASS = ['X-MBX-APIKEY', 'KC-API-KEY', 'KC-API-SIGN', 'KC-API-TIMESTAMP', 'KC-API-PASSPHRASE', 'KC-API-KEY-VERSION', 'KEY', 'Timestamp', 'SIGN'];
export default {
  async fetch(req) {
    const cors = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Headers': PASS.concat(['Content-Type']).join(','),
      'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
      'Access-Control-Expose-Headers': 'x-mbx-used-weight-1m,retry-after,x-proxy-host'
    };
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
    const u = new URL(req.url);
    if (req.method === 'GET' && u.pathname === '/version') return new Response(JSON.stringify({ ver: VERSION }), { headers: Object.assign({ 'Content-Type': 'application/json' }, cors) });
    if (req.method === 'POST') {
      // Nur Crypto.com und nur lesende Methoden. Der Rest bleibt gesperrt.
      const m = /^\/cd\/exchange\/v1\/(private\/(get-[a-z-]+|user-balance))$/.exec(u.pathname);
      if (!m) return new Response('nicht erlaubt', { status: 403, headers: cors });
      try {
        const r = await fetch('https://api.crypto.com/exchange/v1/' + m[1], { method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json', 'User-Agent': 'Mozilla/5.0 (compatible; Krypto-Buch)' }, body: await req.text() });
        const h = new Headers(r.headers);
        for (const k in cors) h.set(k, cors[k]);
        h.set('x-proxy-host', 'api.crypto.com');
        return new Response(r.body, { status: r.status, headers: h });
      } catch (e) { return new Response('Börse nicht erreichbar', { status: 502, headers: cors }); }
    }
    if (req.method !== 'GET') return new Response('nicht erlaubt', { status: 403, headers: cors });
    const hd = { 'User-Agent': 'Mozilla/5.0 (compatible; Krypto-Buch)', 'Accept': 'application/json' };
    for (const k of PASS) { const v = req.headers.get(k); if (v) hd[k] = v; }
    const pre = Object.keys(OTHER).find(p => u.pathname.startsWith(p));
    if (pre) {
      const path = u.pathname.slice(pre.length - 1);
      if (!/^\/api\//.test(path)) return new Response('nicht erlaubt', { status: 403, headers: cors });
      try {
        const r = await fetch('https://' + OTHER[pre] + path + u.search, { headers: hd });
        const h = new Headers(r.headers);
        for (const k in cors) h.set(k, cors[k]);
        h.set('x-proxy-host', OTHER[pre]);
        return new Response(r.body, { status: r.status, headers: h });
      } catch (e) { return new Response('Börse nicht erreichbar', { status: 502, headers: cors }); }
    }
    if (!/^\/(api|sapi)\//.test(u.pathname)) return new Response('nicht erlaubt', { status: 403, headers: cors });
    let notes = [];
    for (const host of BINANCE) {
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
