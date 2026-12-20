# Guide — Ajouter de vraies photos Avant / Après

Les photos publiées doivent être de vraies réalisations Phaneroo, avec l’autorisation du client. Ne jamais présenter des images génériques comme des travaux de l’entreprise.

## Photos actuellement en ligne

Paires avant / après dans `public/images/before-after/` :

- `basement-bathroom-renovation-before-moncton-nb.webp`
- `basement-bathroom-renovation-after-moncton-nb.webp`
- `basement-suite-kitchen-cabinets-before-moncton-nb.webp`
- `basement-suite-kitchen-cabinets-after-moncton-nb.webp`

Photos de chantier dans `public/images/projects/` :

- `brown-verno-onsite-kitchen-cabinet-assembly-moncton-nb.webp`
- `interior-prehung-door-laser-level-installation-moncton-nb.webp`
- `kitchen-countertop-stainless-double-sink-installation-moncton-nb.webp`

La configuration se trouve dans `src/config/projects.ts`.

## 1. Préparer les images

- Utilisez uniquement de vraies photos Phaneroo, avec l’autorisation du client.
- Idéalement, gardez le même cadrage et la même lumière pour l’avant et l’après.
- Exportez en **WEBP**, sans métadonnées EXIF/GPS.
- Paires avant / après : 1600 × 1200 px, ratio 4:3. Portraits de chantier : environ 1080 × 1920 px.
- Visez un fichier léger, sans sacrifier la lisibilité.
- Retirez plaques, documents et renseignements personnels visibles.

## 2. Déposer les fichiers

```txt
public/images/before-after/
public/images/projects/
```

## 3. Mettre à jour la configuration

Ouvrez `src/config/projects.ts`. Pour chaque projet avant / après :

```ts
beforeImage: "/images/before-after/basement-bathroom-renovation-before-moncton-nb.webp",
afterImage: "/images/before-after/basement-bathroom-renovation-after-moncton-nb.webp",
status: "published",
```

Renseignez aussi :

- `title.en` et `title.fr` : description réelle et non trompeuse ;
- `location.en` / `location.fr` : ville et province réelles ;
- `service` : un des slugs de `src/config/services.ts` ;
- `beforeAlt` / `afterAlt` : textes alternatifs bilingues décrivant ce qui est visible.

## 4. Vérifier

- Le statut doit être `published` **et** les deux images renseignées pour activer le slider.
- Testez au clavier : le curseur invisible est un véritable `input type="range"` sous le comparateur.
- Testez le glissement tactile sur mobile.
- Lancez `npm run build` après ajout des photos.

## Réinitialiser un emplacement

Pour masquer un projet sans supprimer ses fichiers, remettez `status: "placeholder"` ou retirez les chemins d’images.
