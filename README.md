# Phaneroo Renovation Inc. — Website

Bilingual (English default / French) Next.js website for residential and commercial renovation services in New Brunswick and Nova Scotia.

## Quick start

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000/` (redirects to `/en` or `/fr`), `http://localhost:3000/en` (English), or `http://localhost:3000/fr` (French).

## Production checks

```bash
npm run lint
npx tsc --noEmit
npm run build
npm audit
```

## Configuration

- Business identity, contact details, service areas, certifications and compliance flags: `src/config/site.ts`
- Services and localized service content: `src/config/services.ts`
- Cities and local context: `src/config/locations.ts`
- Before/after gallery: `src/config/projects.ts`
- Portfolio page: `/en/portfolio` and `/fr/portfolio`
- Guides: `src/config/guides.ts`
- Markdown blog: `content/blog/en/*.md` and `content/blog/fr/*.md`
- UI translations: `src/messages/en.ts` and `src/messages/fr.ts`
- Optional GA4: set `NEXT_PUBLIC_GA_MEASUREMENT_ID` to enable `phone_click`, `estimate_form_submit` and `cta_estimate_click`

## Non-negotiable compliance

No stock photos presented as completed work, fake reviews, fake ratings, invented numbers, or unverified insurance/WCB badges. Keep `showInsuranceBadge`, `showWcbBadge` and `googlePlaceId` disabled/empty until verified. Published gallery photos must remain real Phaneroo work.

## Documentation

- `docs/PHOTOS_GUIDE.md` — add real before/after photos
- `docs/DEPLOYMENT.md` — Vercel, Resend, environment variables
- `docs/GOOGLE_BUSINESS_SEO_CHECKLIST.md` — Google Business Profile, Search Console and reviews
- `docs/VALIDATION_REPORT.md` — résultats mesurés build, sécurité, Lighthouse

## Stack

Next.js App Router, TypeScript, Tailwind CSS v4, Framer Motion, GSAP ScrollTrigger, Zod, Resend, Sharp.
# renovation
