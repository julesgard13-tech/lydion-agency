# Lydion — site de l'agence

Maquette premium du site de **Lydion**, agence de création de sites web pour commerces
locaux (restaurants, cafés, pilates/bien-être, artisans/BTP) autour de Marseille.
Offre de lancement portfolio : site vitrine à **200 €** pour les premiers clients.

## Architecture 100 % gratuite

- **Site statique** : HTML + CSS + JavaScript vanilla, aucun framework, aucun build.
- **Code** : hébergé gratuitement sur GitHub (`julesgard13-tech/lydion-agency`, dossier `site/`).
  L'ancien site React+Vite est conservé intact dans le dossier `lydion-agency/` du dépôt.
- **Hébergement** : Cloudflare Workers (plan gratuit), assets statiques.
  URL : https://lydion-agency.julesgard13.workers.dev
- **Aucune API payante**, aucune base de données, aucun abonnement.
  Le seul coût possible pour un client : son propre nom de domaine, acheté à son nom.
- **Formulaire** : maquette côté navigateur uniquement. Il compose la demande et permet
  de la copier ; les coordonnées de réception restent à brancher (aucun envoi simulé).

## Structure

```
site/
├── index.html            # page principale (hero, offre 200 €, avant/après, FAQ…)
├── mentions-legales.html # mentions honnêtes, à compléter avant publication commerciale
├── styles.css            # palette crème / caramel / brun-noir (inspirée de Solo Pa&Ti)
├── script.js             # curseur avant/après, révélations, formulaire-maquette
├── worker.js             # Worker Cloudflare servant les assets statiques
└── assets/               # images générées, optimisées pour le web
    ├── hero-cafe.webp
    ├── restaurant.webp
    ├── pilates.webp
    └── artisan.webp
```

## Déploiement

Le site est déployé sur le Worker Cloudflare existant `lydion-agency` via l'API
Cloudflare (assets statiques du plan gratuit). Pour redéployer après une modification :
ré-uploader les fichiers modifiés comme assets du Worker, ou brancher le dépôt GitHub
à Cloudflare Pages/Workers Builds (gratuit) pour un déploiement automatique à chaque push.

Note : les images binaires vivent dans `site/assets/` en local et côté Cloudflare.
Le connecteur GitHub utilisé pour le push ne gère que les fichiers texte UTF-8 ;
les images devront être ajoutées au dépôt par un push Git classique si on veut les versionner.

## À compléter avant ouverture commerciale

- Coordonnées officielles de réception des demandes (brancher le formulaire).
- Mentions légales complètes (forme juridique, immatriculation, adresse).
- Éventuel nom de domaine propre à Lydion.

## Anti-page-blanche (correctif du 2026-12-13)

- Contenu visible par défaut sans JavaScript : l'état masqué des animations
  `.reveal` n'est activé que si `IntersectionObserver` est disponible
  (`html.js-reveal`), avec filet de sécurité JS (1,5 s) et CSS (2,5 s).
- Cache : HTML toujours revalidé (`no-cache, must-revalidate`) via `worker.js` ;
  CSS/JS/images versionnés dans le HTML (`?v=20261213-2`, à incrémenter à chaque
  modification) et mis en cache long en `immutable`.
