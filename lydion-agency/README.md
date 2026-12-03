# Lydion Agency — site web

Site vitrine React + Vite, conçu pour être déployé sur Cloudflare Pages.

## Démarrer en local

```bash
npm install
npm run dev
```

## Générer le site de production

```bash
npm run build
```

Le dossier généré est `dist/`.

## Formulaire de contact (Web3Forms)

1. Créer une clé d'accès sur https://web3forms.com/ et configurer l'adresse de réception de Lydion.
2. Copier `.env.example` vers `.env`.
3. Remplacer `YOUR_WEB3FORMS_ACCESS_KEY` par la clé du formulaire.
4. Pour Cloudflare Pages, ajouter la variable `VITE_WEB3FORMS_ACCESS_KEY` dans les variables d'environnement de build, puis redéployer.

Sans cette clé, le formulaire affiche volontairement un message indiquant qu'il reste à connecter : il ne simule pas un envoi réussi.

## Déploiement Cloudflare Pages

- Framework preset : Vite
- Build command : `npm run build`
- Build output directory : `dist`
- Variable d'environnement : `VITE_WEB3FORMS_ACCESS_KEY`

Connecter le dépôt GitHub à Cloudflare Pages pour activer les déploiements automatiques.

## Avant publication

- Confirmer le positionnement et les textes commerciaux.
- Ajouter les coordonnées officielles (email, téléphone, adresse si nécessaire).
- Compléter les mentions légales et la politique de confidentialité avec les informations juridiques réelles de l'entreprise.
- Vérifier le domaine et les paramètres de formulaire.
- Ajouter des réalisations uniquement avec autorisation et informations vérifiables.
