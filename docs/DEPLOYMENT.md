# Déploiement — Vercel, Resend et variables d’environnement

## 1. Préparer Resend

1. Créez un compte sur [Resend](https://resend.com).
2. Ajoutez et vérifiez le domaine d’envoi `phanerooventures.com`.
3. Configurez les enregistrements DNS demandés : SPF/DKIM et, si proposé, DMARC.
4. Créez une clé API limitée à l’envoi.
5. Utilisez une adresse d’expédition vérifiée, par exemple :
   `Phaneroo Renovation <contact@phanerooventures.com>`.

Les demandes sont envoyées à `BOOKING_TO_EMAIL` (par défaut `contact@phanerooventures.com`) et un accusé de réception part vers le client.

## 2. Variables à configurer

Copiez `.env.example` vers `.env.local` en développement. Sur Vercel, ajoutez les variables dans **Project → Settings → Environment Variables** pour Production, Preview et Development selon le besoin.

| Variable | Obligatoire | Exposition | Rôle |
|---|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Non | Publique | URL canonique, sitemap, OpenGraph. Défaut : `https://www.phaneroorenovation.com`. Toute valeur contenant `phanerooventures` est ignorée. |
| `CSP_NONCE_ENABLED` | Recommandé pour CSP stricte | Serveur | Nonce par requête + `strict-dynamic`; active le rendu dynamique |
| `CSP_REPORT_URI` | Optionnel | Serveur | Endpoint de rapports CSP, ex. `/api/csp-report` |
| `CSP_REPORTS_ENABLED` | Optionnel | Serveur | Active l’endpoint de collecte |
| `UPSTASH_REDIS_REST_URL` | Recommandé en production | **Serveur seulement** | Rate limiting distribué |
| `UPSTASH_REDIS_REST_TOKEN` | Recommandé en production | **Serveur seulement** | Jeton Upstash |
| `SECURITY_RATE_LIMIT_DISTRIBUTED_REQUIRED` | Recommandé | Serveur | Refuse les requêtes si Redis n’est pas configuré |
| `SECURITY_RATE_LIMIT_FAIL_CLOSED` | Recommandé | Serveur | Refuse les requêtes si Redis est indisponible |
| `TRUST_PROXY_HEADERS` | Selon hébergeur | Serveur | Fait confiance à X-Forwarded-For/X-Real-IP derrière un proxy sûr |
| `RESEND_API_KEY` | Oui pour les soumissions | **Serveur seulement** | Envoi des courriels |
| `RESEND_FROM_EMAIL` | Oui pour les soumissions | Serveur | Expéditeur vérifié |
| `BOOKING_TO_EMAIL` | Recommandé | Serveur | Destination des demandes |
| `GOOGLE_PLACES_API_KEY` | Optionnel | **Serveur seulement** | Avis Google |
| `GOOGLE_PLACE_ID` | Optionnel | Serveur | Fiche Google Business |
| `GOOGLE_REVIEW_URL` | Optionnel | Serveur | Lien « Laisser un avis » |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Optionnel | Publique | Widget Turnstile |
| `TURNSTILE_SECRET_KEY` | Optionnel | **Serveur seulement** | Vérification Turnstile |

**Important :** ne mettez jamais une clé Resend, Google Places ou Turnstile secrète dans une variable `NEXT_PUBLIC_`.

## 3. Déployer sur Vercel

1. Poussez le projet vers GitHub/GitLab/Bitbucket.
2. Dans Vercel, choisissez **Add New → Project** et importez le dépôt.
3. Framework détecté : Next.js. Build : `npm run build`. Output : valeur par défaut.
4. Ajoutez les variables d’environnement.
5. Déployez, puis vérifiez `/` (redirection vers `/en` ou `/fr`), `/en`, `/fr`, `/sitemap.xml`, `/robots.txt` et `/en/booking`.
6. Ajoutez le domaine personnalisé et configurez le DNS.
7. Le domaine canonique par défaut est `https://www.phaneroorenovation.com`. Si `NEXT_PUBLIC_SITE_URL` est absent ou pointe encore vers un autre domaine de marque, le code utilise ce défaut.

### CSP stricte et nonce

- Mode par défaut : SSG + SRI SHA-256 (expérimental) sans `unsafe-eval`. À conserver si la performance CDN prime.
- Mode nonce : définissez `CSP_NONCE_ENABLED=true` dans les variables Vercel **avant le build**, puis redéployez. Les pages localisées deviennent dynamiques ; `script-src` ne contient alors ni `'unsafe-inline'` ni `'unsafe-eval'`.
- Ne changez pas cette variable uniquement au runtime : un build statique n’injecte pas de nonce par requête.

### Rate limiting distribué

1. Créez une base Upstash Redis (ou Vercel KV compatible) et copiez l’URL/le jeton REST.
2. Ajoutez `UPSTASH_REDIS_REST_URL` et `UPSTASH_REDIS_REST_TOKEN` côté serveur.
3. En production, activez `SECURITY_RATE_LIMIT_DISTRIBUTED_REQUIRED=true` et `SECURITY_RATE_LIMIT_FAIL_CLOSED=true`.
4. Sur un hébergeur avec proxy explicitement configuré, activez `TRUST_PROXY_HEADERS=true`; sur Vercel, l’IP plateforme est gérée automatiquement.
5. Vérifiez `X-RateLimit-Source: upstash` sur les réponses de limite.

## 4. Vérifications après déploiement

- Les en-têtes HTTP incluent CSP, HSTS, X-Frame-Options, nosniff, Referrer-Policy et Permissions-Policy.
- Le formulaire envoie un courriel avec photos nettoyées et un accusé client.
- Les avis Google restent en mode repli tant que la fiche n’est pas connectée.
- Les pages EN/FR, canonicals et hreflang sont cohérents.
- Le site n’affiche aucun faux badge, avis, chiffre ou projet.

## 5. Supabase (optionnel)

Le formulaire fonctionne sans base de données. Si vous ajoutez Supabase pour la conservation des demandes :

- activez RLS sur chaque table ;
- refusez tout accès anonyme aux demandes ;
- utilisez uniquement la clé service role côté serveur ;
- créez un bucket privé, sans politique publique ;
- utilisez des liens signés de courte durée ;
- ajoutez les variables au `.env.example` sans jamais exposer la clé service role.