import type { Locale, Service, ServiceSlug } from "@/types/content";
import { cities } from "./locations";

const faq = (enQ: string, frQ: string, enA: string, frA: string) => ({
  question: { en: enQ, fr: frQ }, answer: { en: enA, fr: frA },
});

export const services: Service[] = [
  {
    slug: "drywall",
    title: { en: "Drywall installation & repair", fr: "Pose et réparation de gypse" },
    short: { en: "Hanging, taping, finishing and thoughtful repairs for clean, paint-ready walls.", fr: "Pose, tirage de joints, finition et réparations soignées, prêtes à peindre." },
    description: { en: "From a single damaged ceiling to a full interior fit-out, we plan each drywall stage around a tidy site and a consistent finish. That includes basement suite walls taped and mudded around new kitchen cabinets and backsplash openings.", fr: "D’un plafond endommagé à l’aménagement intérieur complet, chaque étape est planifiée pour un chantier ordonné et une finition uniforme. Cela comprend les murs de logement au sous-sol tirés et plâtrés autour des nouvelles armoires de cuisine et des ouvertures de dosseret." },
    includes: {
      en: ["Drywall hanging and boarding", "Taping and joint finishing", "Hole, crack and ceiling repairs", "Water-damage patching after the source is resolved", "Paint-ready surface preparation"],
      fr: ["Pose de panneaux de gypse", "Tirage de joints et finition", "Réparation de trous, fissures et plafonds", "Reprise après dégât d’eau une fois la source réglée", "Préparation des surfaces avant peinture"],
    },
    keywords: { en: ["drywall contractor", "drywall repair", "ceiling repair"], fr: ["pose de gypse", "tirage de joints", "réparation de gypse"] },
    faq: [
      faq("Can you repair a ceiling after a leak?", "Pouvez-vous réparer un plafond après une infiltration?", "Yes, once the moisture source has been corrected and the area is dry. Share photos and dimensions so we can assess the repair.", "Oui, une fois la source d’humidité corrigée et la zone sèche. Envoyez des photos et les dimensions pour nous permettre d’évaluer les travaux."),
      faq("Do you prepare surfaces for painting?", "Préparez-vous les surfaces pour la peinture?", "Yes. Scope can include sanding, surface preparation and coordination with the painting stage.", "Oui. La portée peut comprendre le ponçage, la préparation et la coordination avec l’étape de peinture."),
    ],
  },
  {
    slug: "painting",
    title: { en: "Interior painting & finishing", fr: "Peinture intérieure et finition" },
    short: { en: "Careful preparation, crisp lines and durable interior finishes.", fr: "Préparation minutieuse, lignes nettes et finis intérieurs durables." },
    description: { en: "A well-prepared surface is the difference between paint that merely covers and a finish that lasts. We align protection, preparation and application before work begins.", fr: "Une surface bien préparée fait toute la différence. Nous planifions protection, préparation et application avant de commencer." },
    includes: { en: ["Walls, ceilings and trim", "Surface preparation and minor patching", "Residential repainting", "Turnover and rental refreshes", "Clean, protected work areas"], fr: ["Murs, plafonds et boiseries", "Préparation et petites retouches", "Repeinture résidentielle", "Remise à neuf de logements", "Zones de travail propres et protégées"] },
    keywords: { en: ["interior painter", "residential painting", "ceiling painting"], fr: ["peintre intérieur", "peinture résidentielle", "peinture de plafond"] },
    faq: [faq("Can painting be combined with drywall repairs?", "Peut-on combiner peinture et réparations de gypse?", "Yes. A combined scope reduces hand-offs and helps produce a consistent finished surface.", "Oui. Une portée combinée réduit les transitions et aide à obtenir une surface uniforme.")],
  },
  {
    slug: "flooring",
    title: { en: "Flooring installation", fr: "Installation de planchers" },
    short: { en: "Hardwood, vinyl and laminate flooring with detail-focused installation.", fr: "Bois franc, vinyle et stratifié avec une pose attentive aux détails." },
    description: { en: "We review the product, subfloor conditions, transitions and room usage before proposing an installation plan suited to your space.", fr: "Nous examinons le produit, le support, les transitions et l’usage des pièces avant de proposer une installation adaptée." },
    includes: { en: ["Hardwood flooring", "Vinyl plank installation", "Laminate flooring", "Transitions and finishing details", "Removal planning when included in scope"], fr: ["Planchers de bois franc", "Pose de vinyle", "Planchers stratifiés", "Transitions et finitions", "Planification du retrait si prévue"] },
    keywords: { en: ["flooring installer", "vinyl plank flooring", "laminate installation"], fr: ["pose de plancher", "plancher de vinyle", "plancher stratifié"] },
    faq: [faq("Do you install customer-supplied flooring?", "Installez-vous les matériaux du client?", "This can be discussed during the estimate. Product specifications, acclimation and site conditions are reviewed first.", "Nous pouvons en discuter lors de l’estimation. Les spécifications, l’acclimatation et les conditions du site sont d’abord examinées.")],
  },
  {
    slug: "trim-carpentry",
    title: { en: "Doors, trim & interior finishing", fr: "Portes, moulures et finition intérieure" },
    short: { en: "Clean transitions, precise trim, laser-level door installation and the details that complete a room.", fr: "Transitions soignées, moulures précises, pose de portes au laser et détails qui complètent une pièce." },
    description: { en: "Interior finishing brings every trade together. We install and adjust doors and trim with attention to reveals, alignment and the final painted finish, including prehung interior doors set with a laser and spirit level.", fr: "La finition intérieure relie tous les corps de métier. Nous posons et ajustons portes et moulures en portant attention aux alignements et au fini final, y compris les portes intérieures prémontées réglées au laser et au niveau." },
    includes: { en: ["Interior door installation and adjustment", "Laser-level prehung door fitting", "Baseboards and casing", "Interior trim and finishing carpentry", "Transitions between rooms and finishes", "Punch-list and turnover details"], fr: ["Pose et ajustement de portes intérieures", "Ajustement de portes prémontées au laser", "Plinthes et cadrages", "Moulures et finition intérieure", "Transitions entre pièces et finis", "Listes de déficiences et finition"] },
    keywords: { en: ["trim carpenter", "interior door installation", "baseboard installation", "prehung door installation"], fr: ["pose de moulures", "porte intérieure", "plinthes", "porte prémontée"] },
    faq: [faq("Can you handle a finishing punch list?", "Pouvez-vous traiter une liste de finition?", "Yes, send the list and photos. We will identify which items fit our scope and flag anything requiring another trade.", "Oui, envoyez la liste et des photos. Nous identifierons les éléments qui correspondent à notre portée et signalerons les autres corps de métier requis.")],
  },
  {
    slug: "renovation-turnovers",
    title: { en: "Residential renovation & turnovers", fr: "Rénovation résidentielle et remise à neuf" },
    short: { en: "Coordinated refreshes, kitchen cabinet installation and complete basement renovations for homes, rentals and property transitions.", fr: "Travaux coordonnés, installation d’armoires de cuisine et rénovation complète de sous-sol pour maisons, logements et transitions immobilières." },
    description: { en: "We help owners and property professionals organize the finishing scope, sequence the work and keep the next steps clear. Recent work includes complete basement bathroom renovation and basement suite kitchen cabinet installation in Greater Moncton, with the same coordinated approach available in Halifax, Nova Scotia.", fr: "Nous aidons propriétaires et gestionnaires à organiser la portée, séquencer les travaux et clarifier les prochaines étapes. Les travaux récents comprennent une rénovation complète de salle de bain au sous-sol et l’installation d’armoires de cuisine dans un logement au sous-sol du Grand Moncton, avec la même approche coordonnée offerte à Halifax, en Nouvelle-Écosse." },
    includes: { en: ["Complete basement renovation", "Basement bathroom finishing", "Kitchen cabinet installation", "Countertop and sink fitting", "Multi-room residential refreshes", "Rental and unit turnovers", "Drywall, paint, flooring and trim coordination", "Photo-based preliminary review"], fr: ["Rénovation complète de sous-sol", "Finition de salle de bain au sous-sol", "Installation d’armoires de cuisine", "Pose de comptoir et d’évier", "Remise à neuf de plusieurs pièces", "Rotation et remise à neuf de logements", "Coordination gypse, peinture, plancher et moulures", "Examen préliminaire à partir de photos"] },
    keywords: { en: ["residential renovation", "complete basement renovation", "kitchen cabinet installation", "basement suite renovation", "rental turnover contractor"], fr: ["rénovation résidentielle", "rénovation complète de sous-sol", "installation d’armoires de cuisine", "rénovation de logement au sous-sol", "remise à neuf de logement"] },
    faq: [
      faq("Can I start with photos instead of a site visit?", "Puis-je commencer avec des photos plutôt qu’une visite?", "Yes. Photos help us understand the request, but they do not replace an assessment when concealed conditions need to be checked.", "Oui. Les photos aident à comprendre la demande, sans remplacer une évaluation lorsque des conditions cachées doivent être vérifiées."),
      faq("Do you install kitchen cabinets and renovate basement suites?", "Installez-vous des armoires de cuisine et rénovez-vous des logements au sous-sol?", "Yes. Recent work includes kitchen cabinet installation and complete basement bathroom renovation in Greater Moncton, New Brunswick. Share photos and the rooms involved so we can review the scope for Moncton or Halifax.", "Oui. Des travaux récents comprennent l’installation d’armoires de cuisine et une rénovation complète de salle de bain au sous-sol dans le Grand Moncton, au Nouveau-Brunswick. Envoyez des photos et les pièces concernées pour un examen de la portée à Moncton ou Halifax."),
    ],
  },
  {
    slug: "gc-commercial",
    title: { en: "GC & commercial subcontracting", fr: "Sous-traitance pour entrepreneurs généraux" },
    short: { en: "Responsive finishing capacity for general contractors and commercial teams.", fr: "Capacité de finition réactive pour entrepreneurs généraux et équipes commerciales." },
    description: { en: "Send plans, scope and schedule expectations. We respond with fit, availability and the information needed for a clear subcontracting discussion.", fr: "Envoyez plans, portée et échéancier. Nous répondrons sur l’adéquation, les disponibilités et les informations nécessaires à une discussion claire." },
    includes: { en: ["Drywall, paint, flooring and trim packages", "Commercial and multi-unit finishing", "Bilingual site communication", "WHMIS, Fall Protection and Aerial Lift certifications", "Plan review by email"], fr: ["Forfaits gypse, peinture, plancher et moulures", "Finition commerciale et multilogement", "Communication bilingue sur chantier", "Certifications SIMDUT, protection contre les chutes et nacelle", "Examen des plans par courriel"] },
    keywords: { en: ["drywall subcontractor", "commercial finishing contractor", "renovation subcontractor"], fr: ["sous-traitant gypse", "finition commerciale", "sous-traitance rénovation"] },
    faq: [faq("How do I send plans for review?", "Comment envoyer des plans pour examen?", "Email the plan set or a secure link to support@phanerooventures.com with the location, scope and target dates.", "Envoyez les plans ou un lien sécurisé à support@phanerooventures.com avec le lieu, la portée et les dates visées.")],
  },
];

export const serviceMap = Object.fromEntries(services.map((service) => [service.slug, service])) as Record<ServiceSlug, Service>;
export function getService(slug: string) { return services.find((service) => service.slug === slug); }
export function serviceStaticParams() { return services.map(({ slug }) => ({ slug })); }
export function localServiceStaticParams() { return cities.flatMap((city) => services.map((service) => ({ city: city.slug, service: service.slug }))); }
export function serviceTitle(slug: ServiceSlug, locale: Locale) { return serviceMap[slug].title[locale]; }
