// Lydion — Worker Cloudflare (plan gratuit) servant les assets statiques du site.
// Les fichiers statiques sont servis par Cloudflare ; ce code ajoute des en-têtes
// de cache anti-page-blanche et gère les requêtes sans asset (404 propre).
//
// Cache : le HTML est toujours revalidé (jamais une ancienne version servie depuis
// un cache d'aperçu intégré) ; CSS/JS/images sont versionnés dans le HTML (?v=…)
// et peuvent donc être mis en cache longtemps en toute sécurité.
function withCacheHeaders(request, response) {
  const url = new URL(request.url);
  const headers = new Headers(response.headers);
  const type = headers.get("content-type") || "";
  if (type.includes("text/html")) {
    headers.set("cache-control", "no-cache, must-revalidate");
  } else if (url.searchParams.has("v")) {
    headers.set("cache-control", "public, max-age=31536000, immutable");
  } else {
    headers.set("cache-control", "no-cache, must-revalidate");
  }
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

export default {
  async fetch(request, env) {
    if (env.ASSETS) {
      const response = await env.ASSETS.fetch(request);
      if (response.status !== 404) return withCacheHeaders(request, response);
      // Page 404 sobre aux couleurs de Lydion
      if (request.method === "GET" && (request.headers.get("accept") || "").includes("text/html")) {
        return new Response(
          `<!DOCTYPE html><html lang="fr"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Page introuvable — Lydion</title><style>body{margin:0;font-family:Georgia,serif;background:#FBF6EE;color:#221812;display:grid;place-items:center;min-height:100vh;text-align:center;padding:2rem}h1{font-size:2.6rem;margin:0 0 .5rem}em{color:#9A5F1D}a{display:inline-block;margin-top:1.4rem;background:#9A5F1D;color:#fff;padding:.85rem 1.7rem;border-radius:999px;text-decoration:none;font-family:sans-serif;font-weight:700}</style></head><body><main><h1>Cette page s’est <em>égarée</em>.</h1><p>Elle n’existe pas ou plus. Revenons à l’essentiel : votre futur site.</p><a href="/">Retour à l’accueil Lydion</a></main></body></html>`,
          {
            status: 404,
            headers: {
              "content-type": "text/html; charset=UTF-8",
              "cache-control": "no-cache, must-revalidate",
            },
          }
        );
      }
      return withCacheHeaders(request, response);
    }
    return new Response("Lydion", { headers: { "content-type": "text/plain; charset=UTF-8" } });
  },
};
