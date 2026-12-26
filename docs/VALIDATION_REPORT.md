# Validation finale — Phaneroo Renovation Inc.

Date : 17 décembre 2026

## Build et qualité

- `npm run build` : **succès**, 152 pages générées.
- `npx tsc --noEmit` : **succès**, zéro erreur TypeScript.
- `npm run lint` : **0 erreur**. Un avertissement subsiste pour les aperçus locaux `blob:` des photos (`<img>`), volontairement non optimisés par `next/image`.
- `npm audit` : **0 vulnérabilité**.
- Encodage source : **UTF-8 sans BOM**, aucun mojibake détecté.

## Correctif important

La configuration PostCSS de Tailwind v4 était absente (`postcss.config.mjs`). Les classes utilitaires comme `hidden`, `lg:flex` ou `md:grid-cols-3` n’étaient pas générées. Le fichier a été ajouté avec `@tailwindcss/postcss`, ce qui a rétabli le responsive mobile-first et amélioré fortement les scores.

## Lighthouse mobile mesuré

| Page | Performance | Accessibilité | Bonnes pratiques | SEO |
|---|---:|---:|---:|---:|
| `/en` | 97 | 100 | 100 | 100 |
| `/fr` | 97 | 100 | 100 | 100 |
| `/en/booking` | 97 | 100 | 100 | 100 |
| `/fr/privacy` | 98 | 100 | 100 | 100 |
| `/fr/locations/moncton/drywall` | 98 | 100 | 100 | 100 |
| `/en/guides/drywall-repair-after-water-damage` | 98 | 100 | 100 | 100 |

Tests réalisés sur un serveur de production local (`npm start`), Lighthouse 12.8.2, émulation mobile. Les scores peuvent varier selon l’hébergement, le réseau et les données réelles ajoutées plus tard.

## Fonctionnalités vérifiées

- Routes EN/FR, `hreflang`, canonicals, OpenGraph, JSON-LD.
- `<html lang="en-CA">` / `<html lang="fr-CA">` au prérendu.
- Sitemap : 144 URL avec alternates EN/FR.
- 96 pages Service × Ville générées (6 services × 8 villes × 2 langues).
- Slider Avant/Après prêt avec emplacements `TODO_PHOTO` honnêtes.
- Mode de repli Google Reviews sans avis fictifs.
- Formulaire multi-étapes avec validation, photos, consentement et créneau Atlantique.
- API `/api/booking` : origine interdite → 403, Zod invalide → 422, faux JPEG → 422, honeypot générique, GET → 405, absence Resend → 503 propre.
- En-têtes HTTP : CSP sans `unsafe-eval`, HSTS, X-Frame-Options DENY, nosniff, Referrer-Policy, Permissions-Policy.
- Aucun secret privé trouvé dans les bundles JavaScript client.

## Optimisations appliquées

- Tailwind v4 correctement configuré via PostCSS.
- Hero en animations CSS GPU sans bloquer le LCP.
- Header et menu mobile sans Framer Motion critique.
- GSAP/ScrollTrigger chargé à l’approche du viewport et au repos du navigateur.
- `prefers-reduced-motion` respecté.
- Contraste WCAG AA corrigé sur les textes et bandeaux.
- Cibles tactiles d’au moins 44 px.
- Nom accessible du logo cohérent avec le texte visible.

## Limites restantes

1. **LCP ~2,5 s** : le score Performance est de 97, mais le LCP reste perfectible. Les polices, le CSS critique et les animations d’entrée peuvent être affinés davantage.
2. **Rate limiting en mémoire** : pour un déploiement multi-instances, brancher un store distribué (Upstash Redis, Vercel KV).
3. **CSP** : `script-src` conserve `'unsafe-inline'` pour compatibilité Next.js. Une CSP à nonce peut être ajoutée, mais nécessite des tests spécifiques.
4. **Resend non configuré** : l’envoi réel doit être testé après ajout de `RESEND_API_KEY` et `RESEND_FROM_EMAIL`.
5. **Google Reviews désactivé** : ajouter les identifiants Google Places pour activer les vrais avis.
6. **Photos Avant/Après non fournies** : les emplacements restent volontairement vides.

## Commandes de vérification

```bash
npm run lint
npx tsc --noEmit
npm run build
npm audit
```

## Variables à configurer pour la production

Voir `.env.example` et `docs/DEPLOYMENT.md`. Les clés essentielles sont :

- `NEXT_PUBLIC_SITE_URL`
- `RESEND_API_KEY` (serveur seulement)
- `RESEND_FROM_EMAIL`
- `BOOKING_TO_EMAIL`
- `GOOGLE_PLACES_API_KEY` (serveur seulement, optionnel)
- `GOOGLE_PLACE_ID`
- `GOOGLE_REVIEW_URL`
- `NEXT_PUBLIC_TURNSTILE_SITE_KEY` et `TURNSTILE_SECRET_KEY` (optionnels)