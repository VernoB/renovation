# Checklist Google Business Profile & SEO local — Phaneroo Renovation Inc.

Objectif : relier une fiche Google Business Profile (GBP) réelle et vérifiée au site, puis afficher de vrais avis sans jamais inventer de preuve sociale.

## 1. Créer ou revendiquer la fiche

1. Connectez-vous à [Google Business Profile](https://www.google.com/business/) avec le compte qui restera propriétaire de l’entreprise.
2. Recherchez **Phaneroo Renovation Inc.** pour éviter un doublon.
3. Si la fiche existe, demandez-en la propriété. Sinon, créez-la.
4. Utilisez le nom réel : **Phaneroo Renovation Inc.** Ne pas ajouter de mots-clés dans le nom.
5. Choisissez le type de fiche adapté :
   - entreprise desservant des clients à leur adresse, sans adresse d’accueil publique : configurez une **zone de service** et masquez l’adresse si Google le permet ;
   - si un atelier/bureau reçoit réellement des clients : utilisez l’adresse exacte et vérifiable.
6. Téléphone : **(506) 871-6122**. Site : URL finale du site.
7. Ajoutez uniquement les zones réellement desservies : Moncton, Dieppe, Riverview, Saint John, Fredericton, Halifax/HRM, Dartmouth et Bedford.
8. Complétez la vérification demandée par Google (vidéo, téléphone, courriel ou courrier selon l’éligibilité).

## 2. Catégories et services

- Catégorie principale : choisissez la plus proche de l’activité réelle, par exemple **Entrepreneur en rénovation** / **Remodeler** ou **Entrepreneur en construction** selon les options proposées.
- Catégories secondaires pertinentes seulement : peinture, cloisons sèches/gypse, revêtements de sol si disponibles et réellement offerts.
- Ajoutez les six services du site avec descriptions naturelles, sans bourrage de mots-clés.
- Ne créez pas de fausse adresse à Moncton, Halifax ou ailleurs pour « ranker ».

## 3. Optimiser la fiche

- Ajoutez une description factuelle : rénovation résidentielle et commerciale, gypse, peinture, planchers, moulures, sous-traitance pour EG, service bilingue.
- Ajoutez les certifications réelles seulement si vous pouvez les documenter : WHMIS, Fall Protection, Aerial Lift.
- Téléversez de vraies photos : équipe, véhicule, outils, préparation de chantier et réalisations autorisées.
- Ajoutez les mêmes photos avant/après que le site, sans montage trompeur.
- Renseignez les heures réelles. Ne pas activer « ouvert 24 h » si ce n’est pas exact.
- Gardez les informations identiques au site : nom, téléphone, courriel, zones de service.

## 4. Récupérer le Place ID

1. Utilisez l’outil officiel [Place ID Finder](https://developers.google.com/maps/documentation/javascript/examples/places-placeid-finder).
2. Recherchez la fiche vérifiée **Phaneroo Renovation Inc.**
3. Copiez le Place ID (souvent commençant par `ChIJ...`).
4. Sur Vercel, ajoutez :

```env
GOOGLE_PLACE_ID=le_place_id
GOOGLE_PLACES_API_KEY=la_cle_api_serveur
GOOGLE_REVIEW_URL=https://search.google.com/local/writereview?placeid=le_place_id
```

5. Redéployez. La section avis passera automatiquement du mode repli aux avis réels.

## 5. Restreindre la clé Google Cloud

1. Dans Google Cloud Console, activez **Places API (New)**.
2. Créez une clé API dédiée au site.
3. Restreignez-la à **Places API (New)**.
4. Ajoutez une restriction applicative compatible avec l’hébergement serveur (IP si possible). Ne l’utilisez jamais dans le navigateur.
5. Activez la facturation et définissez des alertes/quotas raisonnables.

## 6. Google Search Console

1. Ajoutez la propriété de domaine ou de préfixe d’URL.
2. Vérifiez le domaine via DNS (recommandé) ou la balise HTML.
3. Soumettez `https://votre-domaine.ca/sitemap.xml`.
4. Utilisez l’inspection d’URL pour `/en`, `/fr`, les pages de services et les principales pages locales.
5. Vérifiez les rapports Pages, Core Web Vitals et Expérience.
6. Contrôlez que les canonicals et hreflang EN/FR ne génèrent pas de doublons.

## 7. Collecter les premiers avis

- Demandez un avis après un travail réellement terminé, sans récompense conditionnée à une note positive.
- Utilisez le lien direct `GOOGLE_REVIEW_URL` dans les courriels de suivi.
- Demandez un commentaire honnête sur la communication, la préparation et le résultat.
- Ne créez pas de faux comptes, n’achetez pas d’avis et ne publiez pas de témoignages inventés sur le site.
- Répondez aux avis de façon professionnelle, sans divulguer d’adresse ni de détails privés du chantier.

## 8. Suivi mensuel

- Vérifier les catégories, services, photos et coordonnées.
- Répondre aux avis et questions.
- Ajouter de vraies photos récentes.
- Contrôler Search Console et les pages locales prioritaires.
- Comparer les appels/demandes reçus par source, sans inventer de chiffres sur le site.