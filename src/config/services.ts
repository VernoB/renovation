import type { Locale, Service, ServiceSlug } from "@/types/content";
import { cities } from "./locations";

const faq = (enQ: string, frQ: string, enA: string, frA: string) => ({
  question: { en: enQ, fr: frQ }, answer: { en: enA, fr: frA },
});

export const services: Service[] = [
  {
    slug: "basement-renovation",
    slugs: { en: "basement-renovation", fr: "renovation-sous-sol" },
    title: { en: "Complete basement renovation", fr: "Rénovation complète de sous-sol" },
    short: { en: "Turn an unfinished or dated basement into usable living space, including bathrooms, kitchens and finishing.", fr: "Transformez un sous-sol inachevé ou daté en espace habitable, y compris salle de bain, cuisine et finition." },
    description: { en: "A complete basement renovation is a sequence, not a single trade. We review moisture, layout, mechanicals, bathrooms, kitchens, drywall, doors and finishes so the scope is clear before work starts. Recent Greater Moncton work includes a finished basement bathroom and a basement-suite kitchen with cabinets, countertop and sink.", fr: "Une rénovation complète de sous-sol est une séquence, pas un seul métier. Nous examinons l’humidité, l’aménagement, les installations, la salle de bain, la cuisine, le gypse, les portes et les finis pour clarifier la portée avant de commencer. Des travaux récents dans le Grand Moncton comprennent une salle de bain de sous-sol finie et une cuisine de logement avec armoires, comptoir et évier." },
    seoTitle: { en: "Complete Basement Renovation in Moncton, NB & Halifax, NS", fr: "Rénovation complète de sous-sol à Moncton, N.-B. et Halifax, N.-É." },
    seoDescription: { en: "Plan a complete basement renovation with Phaneroo Renovation Inc. Bathrooms, kitchens, drywall and finishing for homes in Moncton, Dieppe, Riverview and Halifax. Request a free estimate.", fr: "Planifiez une rénovation complète de sous-sol avec Phaneroo Renovation Inc. Salles de bain, cuisines, gypse et finition à Moncton, Dieppe, Riverview et Halifax. Demandez une soumission gratuite." },
    includes: {
      en: ["Basement layout and finishing sequence", "Basement bathroom renovation", "Basement suite kitchen and cabinet installation", "Drywall hanging, taping and paint-ready finishing", "Interior doors, trim and transitions", "Photo-based preliminary review before a visit"],
      fr: ["Aménagement et séquence de finition du sous-sol", "Rénovation de salle de bain au sous-sol", "Cuisine de logement et installation d’armoires", "Pose de gypse, tirage de joints et finition prête à peindre", "Portes intérieures, moulures et transitions", "Examen préliminaire à partir de photos avant une visite"],
    },
    keywords: { en: ["complete basement renovation", "basement finishing", "basement suite renovation"], fr: ["rénovation complète de sous-sol", "finition de sous-sol", "logement au sous-sol"] },
    faq: [
      faq("What should I check before finishing a basement?", "Que dois-je vérifier avant de finir un sous-sol?", "Start with moisture, drainage, ceiling height, mechanical access and how the space will be used. Photos of the current condition help us prepare questions, but concealed issues still need an on-site look.", "Commencez par l’humidité, le drainage, la hauteur, l’accès aux installations et l’usage prévu. Les photos aident à préparer les questions, mais les problèmes cachés demandent encore un examen sur place."),
      faq("Can a basement renovation include a bathroom and kitchen?", "Une rénovation de sous-sol peut-elle inclure salle de bain et cuisine?", "Yes. Recent work in Greater Moncton included a complete basement bathroom and a basement-suite kitchen with cabinets, countertop and sink. Tell us which rooms are in scope.", "Oui. Des travaux récents dans le Grand Moncton comprenaient une salle de bain de sous-sol complète et une cuisine de logement avec armoires, comptoir et évier. Indiquez les pièces concernées."),
      faq("Do you serve Halifax as well as Moncton?", "Desservez-vous Halifax en plus de Moncton?", "Yes. Phaneroo Renovation Inc. reviews basement projects in Greater Moncton, Dieppe, Riverview and Halifax. Share the city, photos and the rooms involved.", "Oui. Phaneroo Renovation Inc. examine les projets de sous-sol dans le Grand Moncton, Dieppe, Riverview et Halifax. Indiquez la ville, des photos et les pièces concernées."),
    ],
    related: ["bathroom-renovation", "kitchen-cabinet-installation", "drywall", "trim-carpentry"],
    photoIds: ["cabinet-assembly", "laser-door"],
    projectIds: ["basement-bathroom", "basement-kitchen-cabinets"],
  },
  {
    slug: "kitchen-cabinet-installation",
    slugs: { en: "kitchen-cabinet-installation", fr: "pose-armoires-cuisine" },
    title: { en: "Kitchen cabinet installation", fr: "Pose d’armoires de cuisine" },
    short: { en: "On-site cabinet assembly, leveling, countertop and sink fitting, plus the drywall work around the kitchen.", fr: "Assemblage d’armoires sur place, mise à niveau, pose de comptoir et d’évier, et gypse autour de la cuisine." },
    description: { en: "Kitchen cabinet installation depends on a level layout, solid fastening, aligned doors and a clean relationship to the countertop, sink and walls. Recent Greater Moncton work shows on-site assembly of white cabinets, a grey countertop with a stainless double sink, and drywall taped around the backsplash wall.", fr: "La pose d’armoires de cuisine dépend d’un tracé de niveau, d’une fixation solide, de portes alignées et d’un lien propre avec le comptoir, l’évier et les murs. Des travaux récents dans le Grand Moncton montrent l’assemblage sur place d’armoires blanches, un comptoir gris avec évier double en inox et le gypse tiré autour du dosseret." },
    seoTitle: { en: "Kitchen Cabinet Installation in Moncton, NB & Halifax, NS", fr: "Pose d’armoires de cuisine à Moncton, N.-B. et Halifax, N.-É." },
    seoDescription: { en: "Kitchen cabinet installation, countertop and sink fitting for homes in Moncton, Dieppe, Riverview and Halifax. See real project photos and request a free estimate.", fr: "Pose d’armoires de cuisine, comptoir et évier pour les maisons de Moncton, Dieppe, Riverview et Halifax. Voyez de vraies photos de projet et demandez une soumission." },
    includes: {
      en: ["On-site cabinet assembly and installation", "Leveling, fastening and door alignment", "Countertop and sink fitting when included in scope", "Drywall repair or taping around cabinets and backsplash openings", "Coordination with plumbing and finishing trades", "Photo review of the existing kitchen before the estimate"],
      fr: ["Assemblage et pose d’armoires sur place", "Mise à niveau, fixation et alignement des portes", "Pose de comptoir et d’évier si prévue", "Réparation ou tirage de joints autour des armoires et du dosseret", "Coordination avec plomberie et finition", "Examen photo de la cuisine existante avant la soumission"],
    },
    keywords: { en: ["kitchen cabinet installation", "cabinet installer", "kitchen renovation"], fr: ["pose d’armoires de cuisine", "installation d’armoires", "rénovation de cuisine"] },
    faq: [
      faq("Do you assemble cabinets on site?", "Assemblez-vous les armoires sur place?", "Yes. Recent Greater Moncton work included on-site assembly of white kitchen cabinet boxes before installation. Share the cabinet brand or a photo of the boxes so we can review the scope.", "Oui. Des travaux récents dans le Grand Moncton comprenaient l’assemblage sur place de caissons d’armoires blancs avant la pose. Indiquez la marque ou une photo des caissons pour examiner la portée."),
      faq("Can you install a countertop and sink with the cabinets?", "Pouvez-vous poser le comptoir et l’évier avec les armoires?", "This can be included when it fits the project. Recent work shows a grey countertop and stainless double sink fitted on white cabinets. Plumbing connections are confirmed during the estimate.", "Cela peut être inclus lorsque cela convient au projet. Des travaux récents montrent un comptoir gris et un évier double en inox posés sur des armoires blanches. Les raccordements de plomberie sont confirmés lors de l’estimation."),
      faq("Should drywall be finished before cabinets go in?", "Le gypse doit-il être fini avant la pose des armoires?", "Walls should be sound and reasonably true. Some taping, patching or backsplash-wall finishing may still happen around the cabinet run. We review the wall condition from photos and, if needed, a visit.", "Les murs doivent être sains et assez droits. Du tirage de joints, des reprises ou la finition du dosseret peuvent encore se faire autour des armoires. Nous examinons l’état des murs à partir de photos et, au besoin, d’une visite."),
    ],
    related: ["basement-renovation", "bathroom-renovation", "drywall", "trim-carpentry"],
    photoIds: ["cabinet-assembly", "sink-detail", "drywall-kitchen"],
    projectIds: ["basement-kitchen-cabinets"],
  },
  {
    slug: "bathroom-renovation",
    slugs: { en: "bathroom-renovation", fr: "renovation-salle-de-bain" },
    title: { en: "Bathroom renovation", fr: "Rénovation de salle de bain" },
    short: { en: "Bathroom remodeling from rough-in and unfinished walls to a finished shower, vanity, toilet and tiled floor.", fr: "Rénovation de salle de bain, de la plomberie brute et des murs non finis jusqu’à la douche, la vanité, la toilette et le plancher carrelé." },
    description: { en: "A bathroom renovation needs a dry, planned sequence: plumbing rough-in, wall and floor preparation, fixtures, glass, vanity and finishing. A recent Greater Moncton basement bathroom went from exposed PEX and unfinished drywall to a corner glass shower, white vanity, toilet and tiled floor.", fr: "Une rénovation de salle de bain demande une séquence sèche et planifiée : plomberie brute, préparation des murs et du plancher, appareils, verre, vanité et finition. Une salle de bain de sous-sol récente dans le Grand Moncton est passée du PEX apparent et du gypse non fini à une douche en coin vitrée, une vanité blanche, une toilette et un plancher carrelé." },
    seoTitle: { en: "Bathroom Renovation in Moncton, NB & Halifax, NS", fr: "Rénovation de salle de bain à Moncton, N.-B. et Halifax, N.-É." },
    seoDescription: { en: "Bathroom remodeling and basement bathroom renovation for homes in Moncton, Dieppe, Riverview and Halifax. See a real before-and-after project and request a free estimate.", fr: "Rénovation de salle de bain et de salle de bain au sous-sol à Moncton, Dieppe, Riverview et Halifax. Voyez un vrai projet avant-après et demandez une soumission." },
    includes: {
      en: ["Bathroom layout review and finishing sequence", "Shower, vanity, toilet and fixture installation coordination", "Drywall, moisture-aware wall preparation and paint-ready finishing", "Floor preparation and tile or finished flooring as scoped", "Basement bathroom renovations", "Before-and-after photo review of similar work"],
      fr: ["Examen de l’aménagement et séquence de finition", "Coordination de la pose de douche, vanité, toilette et appareils", "Gypse, préparation des murs attentive à l’humidité et finition prête à peindre", "Préparation du plancher et carrelage ou revêtement selon la portée", "Rénovation de salles de bain au sous-sol", "Examen de photos avant-après de travaux similaires"],
    },
    keywords: { en: ["bathroom renovation", "bathroom remodeling", "basement bathroom renovation"], fr: ["rénovation de salle de bain", "salle de bain sous-sol", "rénovation salle de bain"] },
    faq: [
      faq("Can you renovate a basement bathroom?", "Pouvez-vous rénover une salle de bain au sous-sol?", "Yes. A recent Greater Moncton project took a basement bathroom from rough-in plumbing and unfinished drywall to a finished glass shower, vanity and tiled floor. Share photos of the current room.", "Oui. Un projet récent dans le Grand Moncton a fait passer une salle de bain de sous-sol de la plomberie brute et du gypse non fini à une douche vitrée, une vanité et un plancher carrelé. Envoyez des photos de la pièce actuelle."),
      faq("Do I need to choose fixtures before the estimate?", "Dois-je choisir les appareils avant la soumission?", "It helps, but it is not required to start. Tell us what is already purchased and what still needs to be selected. Fixture sizes affect the layout and the finishing sequence.", "Cela aide, sans être obligatoire pour commencer. Indiquez ce qui est déjà acheté et ce qui reste à choisir. Les dimensions des appareils influencent l’aménagement et la séquence de finition."),
      faq("How do I request a similar bathroom estimate?", "Comment demander une soumission pour une salle de bain semblable?", "Use the estimate form, choose Bathroom Renovation, add the city and a short description, and attach photos if you have them. We follow up to clarify the next step.", "Utilisez le formulaire, choisissez Rénovation de salle de bain, indiquez la ville et une courte description, et joignez des photos si possible. Nous ferons le suivi pour clarifier la prochaine étape."),
    ],
    related: ["basement-renovation", "kitchen-cabinet-installation", "drywall", "painting"],
    photoIds: ["laser-door"],
    projectIds: ["basement-bathroom"],
  },
  {
    slug: "drywall",
    slugs: { en: "drywall", fr: "drywall" },
    title: { en: "Drywall installation & taping", fr: "Pose et tirage de joints de gypse" },
    short: { en: "Hanging, taping, finishing and thoughtful repairs for clean, paint-ready walls.", fr: "Pose, tirage de joints, finition et réparations soignées, prêtes à peindre." },
    description: { en: "From a single damaged ceiling to a full interior fit-out, we plan each drywall stage around a tidy site and a consistent finish. That includes basement suite walls taped and mudded around new kitchen cabinets and backsplash openings.", fr: "D’un plafond endommagé à l’aménagement intérieur complet, chaque étape est planifiée pour un chantier ordonné et une finition uniforme. Cela comprend les murs de logement au sous-sol tirés et plâtrés autour des nouvelles armoires de cuisine et des ouvertures de dosseret." },
    seoTitle: { en: "Drywall & Taping in Moncton, NB & Halifax, NS", fr: "Gypse et tirage de joints à Moncton, N.-B. et Halifax, N.-É." },
    seoDescription: { en: "Drywall hanging, taping and repair for homes in Moncton, Dieppe, Riverview and Halifax. Paint-ready finishing and basement suite drywall. Request a free estimate.", fr: "Pose, tirage de joints et réparation de gypse à Moncton, Dieppe, Riverview et Halifax. Finition prête à peindre et gypse de logement au sous-sol. Demandez une soumission." },
    includes: {
      en: ["Drywall hanging and boarding", "Taping and joint finishing", "Hole, crack and ceiling repairs", "Water-damage patching after the source is resolved", "Paint-ready surface preparation"],
      fr: ["Pose de panneaux de gypse", "Tirage de joints et finition", "Réparation de trous, fissures et plafonds", "Reprise après dégât d’eau une fois la source réglée", "Préparation des surfaces avant peinture"],
    },
    keywords: { en: ["drywall contractor", "drywall taping", "drywall repair"], fr: ["pose de gypse", "tirage de joints", "réparation de gypse"] },
    faq: [
      faq("Can you repair a ceiling after a leak?", "Pouvez-vous réparer un plafond après une infiltration?", "Yes, once the moisture source has been corrected and the area is dry. Share photos and dimensions so we can assess the repair.", "Oui, une fois la source d’humidité corrigée et la zone sèche. Envoyez des photos et les dimensions pour nous permettre d’évaluer les travaux."),
      faq("Do you prepare surfaces for painting?", "Préparez-vous les surfaces pour la peinture?", "Yes. Scope can include sanding, surface preparation and coordination with the painting stage.", "Oui. La portée peut comprendre le ponçage, la préparation et la coordination avec l’étape de peinture."),
    ],
    related: ["painting", "basement-renovation", "bathroom-renovation", "renovation-turnovers"],
    photoIds: ["drywall-kitchen"],
    projectIds: ["basement-kitchen-cabinets"],
  },
  {
    slug: "painting",
    slugs: { en: "painting", fr: "painting" },
    title: { en: "Interior painting & finishing", fr: "Peinture intérieure et finition" },
    short: { en: "Careful preparation, crisp lines and durable interior finishes.", fr: "Préparation minutieuse, lignes nettes et finis intérieurs durables." },
    description: { en: "A well-prepared surface is the difference between paint that merely covers and a finish that lasts. We align protection, preparation and application before work begins.", fr: "Une surface bien préparée fait toute la différence. Nous planifions protection, préparation et application avant de commencer." },
    seoTitle: { en: "Interior Painting in Moncton, NB & Halifax, NS", fr: "Peinture intérieure à Moncton, N.-B. et Halifax, N.-É." },
    seoDescription: { en: "Interior painting and finishing for homes in Moncton, Dieppe, Riverview and Halifax. Preparation, walls, ceilings and trim. Request a free estimate.", fr: "Peinture intérieure et finition à Moncton, Dieppe, Riverview et Halifax. Préparation, murs, plafonds et moulures. Demandez une soumission." },
    includes: { en: ["Walls, ceilings and trim", "Surface preparation and minor patching", "Residential repainting", "Turnover and rental refreshes", "Clean, protected work areas"], fr: ["Murs, plafonds et boiseries", "Préparation et petites retouches", "Repeinture résidentielle", "Remise à neuf de logements", "Zones de travail propres et protégées"] },
    keywords: { en: ["interior painter", "residential painting", "ceiling painting"], fr: ["peintre intérieur", "peinture résidentielle", "peinture de plafond"] },
    faq: [faq("Can painting be combined with drywall repairs?", "Peut-on combiner peinture et réparations de gypse?", "Yes. A combined scope reduces hand-offs and helps produce a consistent finished surface.", "Oui. Une portée combinée réduit les transitions et aide à obtenir une surface uniforme.")],
    related: ["drywall", "trim-carpentry", "renovation-turnovers", "bathroom-renovation"],
    photoIds: [],
    projectIds: [],
  },
  {
    slug: "flooring",
    slugs: { en: "flooring", fr: "flooring" },
    title: { en: "Flooring installation", fr: "Installation de planchers" },
    short: { en: "Hardwood, vinyl and laminate flooring with detail-focused installation.", fr: "Bois franc, vinyle et stratifié avec une pose attentive aux détails." },
    description: { en: "We review the product, subfloor conditions, transitions and room usage before proposing an installation plan suited to your space.", fr: "Nous examinons le produit, le support, les transitions et l’usage des pièces avant de proposer une installation adaptée." },
    seoTitle: { en: "Flooring Installation in Moncton, NB & Halifax, NS", fr: "Installation de planchers à Moncton, N.-B. et Halifax, N.-É." },
    seoDescription: { en: "Hardwood, vinyl and laminate flooring installation in Moncton, Dieppe, Riverview and Halifax. Request a free estimate.", fr: "Pose de bois franc, vinyle et stratifié à Moncton, Dieppe, Riverview et Halifax. Demandez une soumission." },
    includes: { en: ["Hardwood flooring", "Vinyl plank installation", "Laminate flooring", "Transitions and finishing details", "Removal planning when included in scope"], fr: ["Planchers de bois franc", "Pose de vinyle", "Planchers stratifiés", "Transitions et finitions", "Planification du retrait si prévue"] },
    keywords: { en: ["flooring installer", "vinyl plank flooring", "laminate installation"], fr: ["pose de plancher", "plancher de vinyle", "plancher stratifié"] },
    faq: [faq("Do you install customer-supplied flooring?", "Installez-vous les matériaux du client?", "This can be discussed during the estimate. Product specifications, acclimation and site conditions are reviewed first.", "Nous pouvons en discuter lors de l’estimation. Les spécifications, l’acclimatation et les conditions du site sont d’abord examinées.")],
    related: ["trim-carpentry", "basement-renovation", "renovation-turnovers", "painting"],
    photoIds: [],
    projectIds: [],
  },
  {
    slug: "trim-carpentry",
    slugs: { en: "trim-carpentry", fr: "trim-carpentry" },
    title: { en: "Doors, trim & interior finishing", fr: "Portes, moulures et finition intérieure" },
    short: { en: "Clean transitions, precise trim, laser-level door installation and the details that complete a room.", fr: "Transitions soignées, moulures précises, pose de portes au laser et détails qui complètent une pièce." },
    description: { en: "Interior finishing brings every trade together. We install and adjust doors and trim with attention to reveals, alignment and the final painted finish, including prehung interior doors set with a laser and spirit level.", fr: "La finition intérieure relie tous les corps de métier. Nous posons et ajustons portes et moulures en portant attention aux alignements et au fini final, y compris les portes intérieures prémontées réglées au laser et au niveau." },
    seoTitle: { en: "Interior Doors & Trim in Moncton, NB & Halifax, NS", fr: "Portes intérieures et moulures à Moncton, N.-B. et Halifax, N.-É." },
    seoDescription: { en: "Interior door installation, trim and finishing carpentry in Moncton, Dieppe, Riverview and Halifax. See real on-site photos and request an estimate.", fr: "Pose de portes intérieures, moulures et finition à Moncton, Dieppe, Riverview et Halifax. Voyez de vraies photos de chantier et demandez une soumission." },
    includes: { en: ["Interior door installation and adjustment", "Laser-level prehung door fitting", "Baseboards and casing", "Interior trim and finishing carpentry", "Transitions between rooms and finishes", "Punch-list and turnover details"], fr: ["Pose et ajustement de portes intérieures", "Ajustement de portes prémontées au laser", "Plinthes et cadrages", "Moulures et finition intérieure", "Transitions entre pièces et finis", "Listes de déficiences et finition"] },
    keywords: { en: ["trim carpenter", "interior door installation", "baseboard installation", "prehung door installation"], fr: ["pose de moulures", "porte intérieure", "plinthes", "porte prémontée"] },
    faq: [faq("Can you handle a finishing punch list?", "Pouvez-vous traiter une liste de finition?", "Yes, send the list and photos. We will identify which items fit our scope and flag anything requiring another trade.", "Oui, envoyez la liste et des photos. Nous identifierons les éléments qui correspondent à notre portée et signalerons les autres corps de métier requis.")],
    related: ["basement-renovation", "bathroom-renovation", "painting", "renovation-turnovers"],
    photoIds: ["laser-door"],
    projectIds: [],
  },
  {
    slug: "renovation-turnovers",
    slugs: { en: "renovation-turnovers", fr: "renovation-turnovers" },
    title: { en: "Interior renovation & rental turnovers", fr: "Rénovation intérieure et remise à neuf" },
    short: { en: "Coordinated refreshes for homes, rentals, turnovers and property transitions.", fr: "Travaux coordonnés pour maisons, logements, rotations et transitions immobilières." },
    description: { en: "We help owners and property professionals organize the finishing scope, sequence the work and keep the next steps clear. Your estimate follows an actual review of photos, rooms and access.", fr: "Nous aidons propriétaires et gestionnaires à organiser la portée, séquencer les travaux et clarifier les prochaines étapes. L’estimation suit un examen réel des photos, des pièces et de l’accès." },
    seoTitle: { en: "Interior Renovation & Turnovers in Moncton & Halifax", fr: "Rénovation intérieure et remise à neuf à Moncton et Halifax" },
    seoDescription: { en: "Residential interior renovation and rental turnovers in Moncton, Dieppe, Riverview and Halifax. Drywall, paint, flooring and trim coordination. Request an estimate.", fr: "Rénovation intérieure et remise à neuf de logements à Moncton, Dieppe, Riverview et Halifax. Coordination gypse, peinture, plancher et moulures. Demandez une soumission." },
    includes: { en: ["Multi-room residential refreshes", "Rental and unit turnovers", "Drywall, paint, flooring and trim coordination", "Pre-sale and property-transition scopes", "Photo-based preliminary review"], fr: ["Remise à neuf de plusieurs pièces", "Rotation et remise à neuf de logements", "Coordination gypse, peinture, plancher et moulures", "Préparation à la vente et transition immobilière", "Examen préliminaire à partir de photos"] },
    keywords: { en: ["residential renovation", "rental turnover contractor", "interior renovation"], fr: ["rénovation résidentielle", "remise à neuf de logement", "rénovation intérieure"] },
    faq: [faq("Can I start with photos instead of a site visit?", "Puis-je commencer avec des photos plutôt qu’une visite?", "Yes. Photos help us understand the request, but they do not replace an assessment when concealed conditions need to be checked.", "Oui. Les photos aident à comprendre la demande, sans remplacer une évaluation lorsque des conditions cachées doivent être vérifiées.")],
    related: ["basement-renovation", "drywall", "painting", "flooring"],
    photoIds: ["cabinet-assembly"],
    projectIds: ["basement-bathroom", "basement-kitchen-cabinets"],
  },
  {
    slug: "gc-commercial",
    slugs: { en: "gc-commercial", fr: "gc-commercial" },
    title: { en: "GC & commercial subcontracting", fr: "Sous-traitance pour entrepreneurs généraux" },
    short: { en: "Responsive finishing capacity for general contractors and commercial teams.", fr: "Capacité de finition réactive pour entrepreneurs généraux et équipes commerciales." },
    description: { en: "Send plans, scope and schedule expectations. We respond with fit, availability and the information needed for a clear subcontracting discussion.", fr: "Envoyez plans, portée et échéancier. Nous répondrons sur l’adéquation, les disponibilités et les informations nécessaires à une discussion claire." },
    seoTitle: { en: "GC & Commercial Finishing in NB & NS", fr: "Sous-traitance EG et finition commerciale au N.-B. et en N.-É." },
    seoDescription: { en: "Drywall, paint, flooring and trim packages for general contractors in New Brunswick and Nova Scotia. Send plans for review.", fr: "Forfaits gypse, peinture, plancher et moulures pour entrepreneurs généraux au Nouveau-Brunswick et en Nouvelle-Écosse. Envoyez vos plans." },
    includes: { en: ["Drywall, paint, flooring and trim packages", "Commercial and multi-unit finishing", "Bilingual site communication", "WHMIS, Fall Protection and Aerial Lift certifications", "Plan review by email"], fr: ["Forfaits gypse, peinture, plancher et moulures", "Finition commerciale et multilogement", "Communication bilingue sur chantier", "Certifications SIMDUT, protection contre les chutes et nacelle", "Examen des plans par courriel"] },
    keywords: { en: ["drywall subcontractor", "commercial finishing contractor", "renovation subcontractor"], fr: ["sous-traitant gypse", "finition commerciale", "sous-traitance rénovation"] },
    faq: [faq("How do I send plans for review?", "Comment envoyer des plans pour examen?", "Email the plan set or a secure link to support@phanerooventures.com with the location, scope and target dates.", "Envoyez les plans ou un lien sécurisé à support@phanerooventures.com avec le lieu, la portée et les dates visées.")],
    related: ["drywall", "painting", "flooring", "trim-carpentry"],
    photoIds: [],
    projectIds: [],
  },
];

export const serviceMap = Object.fromEntries(services.map((service) => [service.slug, service])) as Record<ServiceSlug, Service>;

export function getService(slug: string) {
  return services.find((service) => service.slug === slug || service.slugs.en === slug || service.slugs.fr === slug);
}

export function serviceSlug(service: Service, locale: Locale) {
  return service.slugs[locale];
}

export function isCanonicalServiceSlug(service: Service, locale: Locale, slug: string) {
  return service.slugs[locale] === slug;
}

export function serviceStaticParams(locale?: Locale) {
  if (locale) return services.map((service) => ({ slug: service.slugs[locale] }));
  return [...new Set(services.flatMap((service) => [service.slugs.en, service.slugs.fr]))].map((slug) => ({ slug }));
}

export function localServiceStaticParams(locale?: Locale) {
  return cities.flatMap((city) => services.map((service) => ({
    city: city.slug,
    service: locale ? service.slugs[locale] : service.slug,
  })));
}

export function serviceTitle(slug: ServiceSlug, locale: Locale) { return serviceMap[slug].title[locale]; }

export const featuredServices = services.filter((service) =>
  ["basement-renovation", "kitchen-cabinet-installation", "bathroom-renovation", "drywall", "painting", "renovation-turnovers"].includes(service.slug),
);
