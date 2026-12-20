# Revue de sécurité renforcée — 17 décembre 2026

Périmètre : CSP, rate limiting distribué, en-têtes HTTP, API publiques et exposition des secrets.

## Résultat

| Contrôle | Résultat |
|---|---|
| TypeScript | 0 erreur |
| ESLint | 0 erreur (1 avertissement `<img>` pour aperçu local) |
| Dépendances | `npm audit` : 0 vulnérabilité |
| CSP production | `unsafe-eval` absent dans les deux modes |
| CSP nonce | nonce par requête, `strict-dynamic`, `unsafe-inline` retiré de `script-src` |
| SRI | attributs `integrity` présents sur les bundles Next.js couverts |
| En-têtes | HSTS, CSP, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy, COOP, CORP, Origin-Agent-Cluster, X-DNS-Prefetch-Control, X-Permitted-Cross-Domain-Policies, X-XSS-Protection |
| Rate limiting distribué | Upstash validé : 30 requêtes avis autorisées, 31e → 429 ; isolation par IP |
| Réservation | 5 requêtes autorisées puis 429 à la 6e |
| Fail-closed | Redis injoignable → 503 `RATE_LIMIT_UNAVAILABLE`, `no-store` |
| Secrets | aucun nom de clé privée serveur détecté dans les bundles client |

## Correctifs majeurs

1. **CSP centralisée** (`src/lib/csp.ts`, `src/proxy.ts`, `next.config.ts`) :
   - directives `object-src`, `base-uri`, `frame-ancestors`, `form-action`, `script-src-attr`, `worker-src`, `manifest-src` ;
   - mode SSG/SRI par défaut et mode nonce strict documenté ;
   - nonce appliqué aux scripts Next.js, JSON-LD et Turnstile ;
   - rapports CSP bornés et sans query string (`/api/csp-report`).
2. **Rate limiting distribué** (`src/lib/rate-limit.ts`) :
   - Upstash Redis avec fenêtre glissante ;
   - mode `DISTRIBUTED_REQUIRED` et mode `FAIL_CLOSED` ;
   - cache de limiteurs borné par couple limite/fenêtre, mémoire locale plafonnée ;
   - en-têtes `RateLimit-*` et `Retry-After` sur les refus.
3. **IP et origine** :
   - `X-Forwarded-For` n’est cru qu’avec `TRUST_PROXY_HEADERS=true` ou sur Vercel ;
   - URL de site invalide ne fait plus échouer l’initialisation du contrôle d’origine.
4. **En-têtes** :
   - ajout de `X-XSS-Protection: 0`, `X-Permitted-Cross-Domain-Policies: none`, `Origin-Agent-Cluster` ;
   - `Reporting-Endpoints` cohérent entre proxy et configuration Next.
5. **Google Reviews** :
   - les erreurs transitoires Google ne sont plus mises en cache CDN ;
   - le mode repli continue de ne jamais afficher d’avis fictifs.

## Validation navigateur

Chrome headless, build de production en mode nonce :

- pages testées : `/en`, `/fr`, `/en/locations/moncton/drywall`, `/en/booking`, `/en/guides/drywall-repair-after-water-damage` ;
- nonce de l’en-tête CSP = nonce des scripts et du JSON-LD ;
- nonce différent à chaque requête ;
- aucun nonce exposé dans une balise méta ou dans le HTML statique ;
- CSP API minimaliste (`default-src 'none'`) et CSP dédiée pour robots/sitemap ;
- `unsafe-inline` absent de `script-src`, `unsafe-eval` absent ;
- 0 violation CSP, 0 erreur console, 0 exception JavaScript ;
- menu mobile ouvert et formulaire détecté.

## Mode à activer en production

Pour la CSP la plus stricte :

```env
CSP_NONCE_ENABLED=true
```

À définir **au build** sur Vercel, puis redéployer. Ce mode rend les pages localisées dynamiques. Sinon, le mode SSG/SRI reste le meilleur compromis performance/CDN et ne contient pas `unsafe-eval`.

Pour le rate limiting distribué :

```env
UPSTASH_REDIS_REST_URL=…
UPSTASH_REDIS_REST_TOKEN=…
SECURITY_RATE_LIMIT_DISTRIBUTED_REQUIRED=true
SECURITY_RATE_LIMIT_FAIL_CLOSED=true
```

## Risques résiduels et limites

- SRI est expérimental dans Next.js 16.5 ; surveiller les montées de version.
- Le mode nonce désactive le prérendu des pages localisées.
- Le mode fail-closed privilégie la sécurité à la disponibilité ; le mode par défaut retombe sur la mémoire locale avec un niveau de protection inférieur.
- `TRUST_PROXY_HEADERS` ne doit être activé que si le proxy réécrit réellement les en-têtes, sinon les clients peuvent usurper leur IP.
- Les rapports CSP peuvent contenir du bruit d’extensions navigateur.
- Les tests Redis utilisent un serveur REST simulé ; à refaire avec les identifiants Upstash réels avant la mise en ligne.

Voir `docs/SECURITY.md` pour l’exploitation et `docs/DEPLOYMENT.md` pour les variables.