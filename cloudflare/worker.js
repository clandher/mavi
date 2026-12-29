// Solo recibe `/backend/*` (ver `run_worker_first` en wrangler.jsonc); lo demás son los
// archivos de la app, que Cloudflare sirve sin pasar por aquí.
const PREFIX = '/backend';

export default {
  fetch(request, env) {
    const url = new URL(request.url);
    if (!url.pathname.startsWith(`${PREFIX}/`)) return env.ASSETS.fetch(request);
    url.pathname = url.pathname.slice(PREFIX.length);
    return env.API.fetch(new Request(url, request));
  },
};
