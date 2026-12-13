// Lydion — Worker Cloudflare (plan gratuit) servant les assets statiques du site.
// Les fichiers statiques sont servis par Cloudflare ; ce code ne gère que les
// requêtes sans asset correspondant (404 propre, redirections douces).
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (env.ASSETS) {
      const response = await env.ASSETS.fetch(request);
      if (response.status !== 404) return response;
      // Page 404 sobre aux couleurs de Lydion
      if (request.method === "GET" && (request.headers.get("accept") || "").includes("text/html")) {
        return new Response(
          `<!DOCTYPE html><html lang="fr"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Page introuvable — Lydion</title><style>body{margin:0;font-family:Georgia,serif;background:#FBF6EE;color:#221812;display:grid;place-items:center;min-height:100vh;text-align:center;padding:2rem}h1{font-size:2.6rem;margin:0 0 .5rem}em{color:#9A5F1D}a{display:inline-block;margin-top:1.4rem;background:#9A5F1D;color:#fff;padding:.85rem 1.7rem;border-radius:999px;text-decoration:none;font-family:sans-serif;font-weight:700}</style></head><body><main><h1>Cette page s’est <em>égarée</em>.</h1><p>Elle n’existe pas ou plus. Revenons à l’essentiel : votre futur site.</p><a href="/">Retour à l’accueil Lydion</a></main></body></html>`,
          { status: 404, headers: { "content-type": "text/html; charset=UTF-8" } }
        );
      }
      return response;
    }
    return new Response("Lydion", { headers: { "content-type": "text/plain; charset=UTF-8" } });
  }
};
