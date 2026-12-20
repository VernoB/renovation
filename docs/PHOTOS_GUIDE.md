# Guide — Ajouter de vraies photos Avant / Après

Aucune photo de chantier n’est incluse dans cette version. Les cartes `TODO_PHOTO` sont volontaires : ne les remplacez jamais par des images génériques présentées comme des réalisations Phaneroo.

## 1. Préparer les images

- Utilisez uniquement de vraies photos Phaneroo, avec l’autorisation du client.
- Idéalement, gardez le même cadrage et la même lumière pour l’avant et l’après.
- Exportez en **WEBP** (ou convertissez ensuite), environ **1600 × 1200 px**, ratio 4:3.
- Visez moins de 300–500 Ko par image si possible, sans sacrifier la lisibilité.
- Retirez les personnes, plaques, documents et renseignements personnels.

## 2. Déposer les fichiers

Placez-les dans :

```txt
public/images/before-after/
```

Exemple :

```txt
projet-1-avant.webp
projet-1-apres.webp
projet-2-avant.webp
projet-2-apres.webp
```

## 3. Mettre à jour la configuration

Ouvrez `src/config/projects.ts`. Pour chaque projet :

```ts
beforeImage: "/images/before-after/projet-1-avant.webp",
afterImage: "/images/before-after/projet-1-apres.webp",
status: "published",
```

Renseignez aussi :

- `title.en` et `title.fr` : description réelle et non trompeuse ;
- `location` : ville/province réelle ;
- `service` : un des slugs de `src/config/services.ts` ;
- `beforeAlt` / `afterAlt` : textes alternatifs bilingues décrivant ce qui est visible.

## 4. Vérifier

- Le statut doit être `published` **et** les deux images renseignées pour activer le slider.
- Testez au clavier : le curseur invisible est un véritable `input type="range"` sous le comparateur.
- Testez le glissement tactile sur mobile.
- Lancez `npm run build` après ajout des photos.

## Réinitialiser un emplacement

Pour masquer un projet sans supprimer ses fichiers, remettez `status: "placeholder"` ou retirez les chemins d’images. L’emplacement `TODO_PHOTO` réapparaîtra automatiquement.