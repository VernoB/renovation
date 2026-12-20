# Sécurité — revue renforcée et exploitation

## Contrôles implémentés

### En-têtes HTTP

- HSTS `max-age=63072000; includeSubDomains; preload`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` restrictive.
- En-têtes supplémentaires : `Cross-Origin-Opener-Policy: same-origin`, `Cross-Origin-Resource-Policy: same-site`, `Origin-Agent-Cluster: ?1`, `X-DNS-Prefetch-Control: off`, `X-Permitted-Cross-Domain-Policies: none`, `X-XSS-Protection: 0`.
- CSP centralisée dans `src/lib/csp.ts`, appliquée par le proxy `src/proxy.ts` et par `next.config.ts`.
- Routes `/api/*`, `/robots.txt` et `/sitemap.xml` : CSP minimale `default-src 'none'; frame-ancestors 'none'` (pas de scripts nécessaires).

### CSP : deux modes

- **Mode par défaut (SSG/SRI)** : SRI SHA-256 expérimental activé par `next.config.ts` pour les bundles Next.js. `script-src` conserve `'unsafe-inline'` pour les scripts de démarrage Next.js ; `unsafe-eval` est absent. Ce mode préserve le prérendu, le cache CDN et les performances.
- **Mode nonce strict** : avec `CSP_NONCE_ENABLED=true`, le proxy émet un nonce aléatoire par requête et applique `script-src 'nonce-…' 'strict-dynamic'`, sans `'unsafe-inline'` ni `'unsafe-eval'`. Les layouts deviennent dynamiques via `connection()` et le nonce est ajouté aux scripts Next.js, JSON-LD et Turnstile. **Le build doit aussi être exécuté avec la variable activée** : les pages prérendues au build ne peuvent pas recevoir un nonce par requête.
- `style-src-attr 'unsafe-inline'` reste requis par les attributs `style` de React (délais d’animation) ; `script-src-attr 'none'` bloque les handlers inline. Le mode nonce limite `style-src` aux feuilles de style noncées.
- `upgrade-insecure-requests` est activé uniquement pour une URL publique HTTPS, afin de ne pas bloquer les tests locaux HTTP.

### Rate limiting distribué

- `src/lib/rate-limit.ts` utilise **Upstash Redis** (`@upstash/ratelimit`, fenêtre glissante) dès que `UPSTASH_REDIS_REST_URL` et `UPSTASH_REDIS_REST_TOKEN` sont configurés.
- Repli en mémoire uniquement pour le développement ou si Redis est absent/indisponible. Le mode mémoire est borné à 10 000 entrées.
- `SECURITY_RATE_LIMIT_DISTRIBUTED_REQUIRED=true` refuse les requêtes si Redis n’est pas configuré.
- `SECURITY_RATE_LIMIT_FAIL_CLOSED=true` répond `503 RATE_LIMIT_UNAVAILABLE` si Redis est indisponible, plutôt que de contourner silencieusement la protection.
- `TRUST_PROXY_HEADERS=true` doit être activé uniquement derrière un proxy de confiance qui réécrit `X-Forwarded-For`/`X-Real-IP`. Sur Vercel (`VERCEL=1`), l’IP plateforme est utilisée automatiquement.
- Limites actuelles : réservation 5 / 15 min / IP ; avis 30 / 15 min / IP ; rapports CSP 60 / 15 min / IP. Les réponses de limite sont `no-store` et incluent `Retry-After` et `RateLimit-*`.
- Les réponses de succès de l’API avis restent cacheables six heures ; les erreurs transitoires Google ne sont pas mises en cache.

### Validation, origine et contenu

- API de réservation : POST uniquement, vérification `Origin`/`Referer` en production, limite de taille de requête, validation Zod, consentement obligatoire, honeypot et Turnstile optionnel.
- Échappement HTML dans les courriels, suppression des CRLF dans les sujets, expéditeur serveur, pièces jointes générées côté serveur.
- Images : JPEG/PNG/WEBP uniquement, vérification MIME et magic bytes, 5 Mo maximum, 5 images maximum, noms `crypto.randomUUID()`, réencodage Sharp pour retirer les métadonnées, aucune écriture publique.
- Avis Google : appel serveur uniquement, clé jamais exposée, cache de six heures, repli sans avis fictif si la fiche est absente ou l’API indisponible.
- Rapports CSP : endpoint `/api/csp-report` disponible seulement si `CSP_REPORTS_ENABLED=true`, taille limitée, champs tronqués et journalisation sans query string.
- Aucun secret privé dans les variables `NEXT_PUBLIC_`.

## Configuration recommandée en production

```env
CSP_NONCE_ENABLED=true
CSP_REPORT_URI=/api/csp-report
CSP_REPORTS_ENABLED=true
UPSTASH_REDIS_REST_URL=https://…upstash.io
UPSTASH_REDIS_REST_TOKEN=…
SECURITY_RATE_LIMIT_DISTRIBUTED_REQUIRED=true
SECURITY_RATE_LIMIT_FAIL_CLOSED=true
```

Sur Vercel, définissez `CSP_NONCE_ENABLED=true` **avant le build** puis redéployez. `next.config.ts` fige un marqueur de build serveur (`CSP_NONCE_BUILD_ENABLED`) : activer la variable uniquement au runtime sur un build statique ne produira pas de nonce et ne cassera donc pas les pages. Si vous préférez conserver le SSG/CDN, laissez le nonce désactivé : le mode SRI reste sans `unsafe-eval`, mais conserve la compatibilité des scripts inline Next.js.

## Limites à connaître

1. **Nonce et performance** : le nonce impose le rendu dynamique de toutes les pages localisées. Le mode SRI par défaut préserve le prérendu et le cache CDN.
2. **SRI expérimental** : si une version future de Next.js pose problème, définissez `CSP_SRI_DISABLED=true` puis redéployez. Le mode nonce reste l’option la plus stricte.
3. **Redis** : le rate limiting en mémoire ne protège pas efficacement un déploiement multi-instance. Upstash est requis pour une protection cohérente sur Vercel.
4. **Origine** : les requêtes sans `Origin` ni `Referer` sont refusées en production. `NEXT_PUBLIC_SITE_URL` doit correspondre au domaine final.
5. **Images** : le réencodage retire les métadonnées mais ne remplace pas un antivirus. Ne jamais élargir les formats acceptés sans analyse supplémentaire.
6. **Rapports CSP** : activez-les progressivement et surveillez les journaux pour éviter le bruit des extensions navigateur.

## Tests recommandés

```bash
npm audit
npm run lint
npx tsc --noEmit
npm run build
```

- POST sans origine en production → 403 ;
- charge utile invalide → 422 ;
- 6e image ou image > 5 Mo → rejet ;
- faux JPEG avec MIME image/jpeg → rejet par magic bytes ;
- honeypot rempli → réponse générique sans envoi ;
- 31 requêtes avis depuis la même IP → 429 à la 31e ; autre IP → 200 ;
- 6 soumissions rapides depuis la même IP → 429 ;
- absence de `RESEND_API_KEY` → 503 propre, sans fausse confirmation ;
- `CSP_REPORTS_ENABLED=false` → endpoint de rapport inactif (204) ;
- panne Redis avec `SECURITY_RATE_LIMIT_FAIL_CLOSED=true` → 503 `RATE_LIMIT_UNAVAILABLE`.