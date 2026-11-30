# ABC Automobile — African Business Company

Site web **statique** (HTML + CSS + JS vanilla + Bootstrap 5.3.3 + Bootstrap Icons, CDN)
pour **ABC Automobile**, filiale d'**African Business Company**. Français (`lang="fr"`).

Aucune étape de build n'est nécessaire : il suffit de servir les fichiers.

## Structure

```
index.html                       Page unique (navbar, hero, carrousel véhicules, à propos, contact, modale, footer)
Style.css                        Styles personnalisés (chargés APRÈS Bootstrap)
Script.js                        Interactions (carrousel, modale, navbar, année) — JS vanilla
robots.txt                       Autorise l'indexation (SEO)
Voiturer ABC/                    Images (logo, photos véhicules, hero, à-propos)
Dockerfile                       Image nginx + template de config
docker/nginx.default.conf.template  Config nginx (écoute $PORT, cache, gzip, en-têtes sécurité)
.dockerignore
render.yaml                      Blueprint Render (runtime Docker)
build.mjs                        Build statique : produit dist/ (assets publics uniquement)
package.json                     Scripts `npm run build` / `npm run serve` (aucune dépendance)
.gitignore
dist/                            Sortie de build (générée, ignorée)
documentation ABC 1.pdf          Document interne (exclu du déploiement)
*.pdf                            PDF internes (exclus du déploiement)
```

> Chemins d'assets : `Voiturer%20ABC/...` avec **slashes `/`** et espace encodé `%20`
> (compatible serveurs Linux sensibles à la casse).

## Tester en local

```bash
python -m http.server 8000      # puis http://localhost:8000
# ou : npx serve .              # Node

# Build statique propre (assets publics uniquement, sans PDF) :
npm run build                   # -> dist/
npx serve dist                  # servir la sortie de build
```

## Déployer

### Option A — Docker (recommandé)

```bash
docker build -t abc-automobile .
docker run -p 8080:8080 abc-automobile
# -> http://localhost:8080
```

- Base `nginx:1.27-alpine`, écoute sur `$PORT` (défaut `8080`, injecté par Render).
- Cache assets, gzip, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`.
- Uniquement les assets publics (`index.html`, `Style.css`, `Script.js`, `robots.txt`, `Voiturer ABC/`) copiés dans `/usr/share/nginx/html` ; PDF/docs exclus.

### Option B — Render

1. Pousser ce dossier sur un dépôt Git (GitHub/GitLab).
2. Sur [Render](https://render.com) : **New -> Blueprint**, sélectionner le dépôt.
3. Render lit `render.yaml`, construit le `Dockerfile` et déploie (`runtime: docker`, `$PORT` injecté).
4. URL publique fournie par Render. (Alternative sans Docker : **New -> Static Site**, `buildCommand: npm run build`, `publishPath: ./dist` -> PDF exclus.)

### Option C — autres hébergeurs statiques / modernes

- **Cloudflare Pages**, **Netlify**, **Vercel**, **GitHub Pages**, **Caddy**, **Firebase Hosting** :
  publier la racine (ou `dist/`), aucune commande de build.
- **Aperçu public temporaire sans compte** (déjà possible) :
  `npx cloudflared@latest tunnel --url http://127.0.0.1:PORT` -> URL `*.trycloudflare.com`
  (pas de garantie de disponibilité, pas pour la production ; pour du persistant, tunnel nommé + compte Cloudflare).
- Formulaire contact indépendant du backend via **Web3Forms** (voir ci-dessous).

## Corrections appliquées (manquements)

- **Casse fichiers** : `style.css` -> `Style.css`, `script.js` -> `Script.js` (serveurs sensibles à la casse).
- **Chemins images** : backslashes Windows `\` -> `/`, espace -> `%20`, noms exacts (`Hyndai Tucson.jpg`, etc.).
- **Favicon** : `type="image/png"`, chemin correct.
- **Ordre CSS** : Bootstrap d'abord, `Style.css` ensuite (nos styles ne sont plus écrasés).
- **JS** : `bootstrap.bundle` chargé avant `Script.js`, `defer`, garde `window.bootstrap`.
- **Formulaire contact** : `<button type="submit">`, suppression du `onclick="location.href='#contactsabcsn@gmail.com'"`,
  champ email ajouté, `name="email"`, anti-spam `botcheck`, labels + `aria`, `tel:` / `mailto:`.
- **Carrousel** : `scrollLeft` recalculé, synchro scroll, pastilles, clavier gauche/droite, pause au survol/focus,
  auto-défilement désactivé si `prefers-reduced-motion`, plus de `setInterval` orphelin.
- **Modale** : `data-bs-dismiss`, `aria-labelledby`, `alt`, « Je suis intéressé » ferme la modale.
- **Navbar** : `fixed-top` + `scroll-margin-top` (ancres visibles), `scrolled`, `noopener noreferrer`, `aria-label`.
- **Accessibilité** : `alt`, `:focus-visible`, lien d'évitement, contraste, `lang="fr"`, `aria-*`, `<main>`, cibles tactiles.
- **Rendu** : `<img object-fit:cover>` au lieu de `background-image`, `loading="lazy"`, responsive,
  `prefers-reduced-motion`, nettoyage classes mortes, `Contactez Nous` `padding-left:300px` supprimé,
  footer corrigé, **année dynamique**, accents & fautes FR, marque unifiée, SEO/OG.
- **Corrections de données** : `data-annee="2018"` (Hyundai Sonata 2018), pas de `style` inline, etc.
- **Déploiement** : `Dockerfile`, `nginx`, `render.yaml`, `.dockerignore`, `README`.

## À vérifier / à renseigner (données non vérifiables)

- **Téléphone** : numéro factice retiré (affiché « sur demande ») -> renseigner le vrai numéro (et un lien `tel:` / WhatsApp `wa.me/<numéro>`).
- **Email** `contactsabcsn@gmail.com` : présent dans l'original ; à confirmer.
- **Web3Forms `access_key`** `e6e0cd1c-fac1-42ad-99fe-8b90d882a675` : clé publique du formulaire ; à remplacer par la vôtre (app.web3forms.com).
- **Devises incohérentes** : certains véhicules en **FCFA TTC**, d'autres en **EUR** -> harmoniser les prix.
- **Champs manquants** : prix / puissance / kilométrage vides affichent « — » -> compléter si disponibles.
- **Réseaux sociaux** : vérifier les URLs Facebook / Instagram / X / TikTok.
- **SEO** : renseigner l'URL publique (`og:url`, `og:image` absolus, `canonical`).
- **PDFs internes** (`documentation ABC 1.pdf`, `RIVELABLE…pdf`) exclus du déploiement public.

## Originaux

Copie des fichiers d'origine sauvegardée hors du projet :
`C:\Users\HP\Desktop\_pricipal_ABC_original\`.
