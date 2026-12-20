import type { City, Locale, Service } from "@/types/content";

type Faq = { question: string; answer: string };

const cityLead: Record<string, { en: string; fr: string }> = {
  moncton: {
    en: "In Moncton, basement suites, family bathrooms and kitchen updates are common requests. We review how the lower level is used today, whether plumbing is already roughed in, and how work can proceed in an occupied house.",
    fr: "À Moncton, les logements au sous-sol, les salles de bain familiales et les mises à jour de cuisine sont des demandes fréquentes. Nous examinons l’usage actuel du niveau inférieur, si la plomberie est déjà en place, et comment travailler dans une maison habitée.",
  },
  dieppe: {
    en: "Dieppe homeowners often want the same finishing quality with project updates in French or English. A basement, bathroom or cabinet project starts with a bilingual scope so decisions stay clear.",
    fr: "Les propriétaires de Dieppe veulent souvent la même qualité de finition avec un suivi en français ou en anglais. Un projet de sous-sol, de salle de bain ou d’armoires commence par une portée bilingue pour que les décisions restent claires.",
  },
  riverview: {
    en: "Riverview projects are usually residential. We look at occupied-home protection, lower-level moisture and whether the work is a personal update, a rental refresh or preparation for a sale.",
    fr: "Les projets à Riverview sont surtout résidentiels. Nous examinons la protection d’une maison habitée, l’humidité du niveau inférieur et s’il s’agit d’une mise à jour personnelle, d’un logement ou d’une préparation à la vente.",
  },
  shediac: {
    en: "In Shediac, seasonal occupancy and coastal humidity can affect basement and bathroom work. We ask when the home needs to be ready and whether it sits vacant between visits.",
    fr: "À Shediac, l’occupation saisonnière et l’humidité côtière peuvent influencer les travaux de sous-sol et de salle de bain. Nous demandons quand la maison doit être prête et si elle reste vacante entre les séjours.",
  },
  "saint-john": {
    en: "Saint John houses can hide older framing, previous patches or uneven basement floors. We document what is visible and flag anything that needs a closer look before finishes are closed in.",
    fr: "Les maisons de Saint John peuvent cacher une ossature plus ancienne, d’anciennes reprises ou des planchers de sous-sol inégaux. Nous documentons ce qui est visible et signalons ce qui demande un examen plus poussé avant de fermer les finis.",
  },
  fredericton: {
    en: "Fredericton work often needs a tidy schedule around family homes or rental turnover dates. We sequence drywall, cabinets, bathrooms and paint so the next trade is not waiting on an unclear hand-off.",
    fr: "Les travaux à Fredericton demandent souvent un échéancier rangé autour d’une maison familiale ou d’une date de rotation locative. Nous séquençons gypse, armoires, salles de bain et peinture pour éviter une transition floue.",
  },
  halifax: {
    en: "Halifax projects need extra attention to access: stairs, parking, building rules and whether a basement suite stays occupied. Photos and measurements help us prepare the first conversation.",
    fr: "Les projets à Halifax demandent une attention particulière à l’accès : escaliers, stationnement, règles de l’immeuble et occupation d’un logement au sous-sol. Photos et mesures aident à préparer la première conversation.",
  },
  dartmouth: {
    en: "In Dartmouth we often see a mix of owner-occupied updates and rental finishing. A written package for cabinets, bathrooms or drywall keeps the scope from drifting once work starts.",
    fr: "À Dartmouth, nous voyons souvent un mélange de mises à jour pour propriétaires et de finition locative. Un forfait écrit pour armoires, salles de bain ou gypse empêche la portée de dériver une fois les travaux commencés.",
  },
  bedford: {
    en: "Bedford renovations are frequently in occupied family homes. Daily cleanup, protected floors and a realistic finish window matter as much as the bathroom, kitchen or basement details.",
    fr: "Les rénovations à Bedford se font souvent dans des maisons familiales habitées. Le rangement quotidien, les planchers protégés et une fenêtre de fin réaliste comptent autant que les détails de salle de bain, cuisine ou sous-sol.",
  },
};

const serviceLead: Record<string, { en: string; fr: string }> = {
  "basement-renovation": {
    en: "A complete basement renovation usually combines layout, moisture checks, a bathroom or kitchen if included, drywall, doors and paint-ready finishing.",
    fr: "Une rénovation complète de sous-sol combine généralement l’aménagement, le contrôle de l’humidité, une salle de bain ou une cuisine si prévue, le gypse, les portes et une finition prête à peindre.",
  },
  "kitchen-cabinet-installation": {
    en: "Cabinet installation depends on wall condition, leveling, fastening and how the countertop, sink and backsplash wall will meet the new boxes.",
    fr: "La pose d’armoires dépend de l’état des murs, de la mise à niveau, de la fixation et de la rencontre du comptoir, de l’évier et du dosseret avec les nouveaux caissons.",
  },
  "bathroom-renovation": {
    en: "Bathroom remodeling follows a dry sequence: plumbing readiness, wall and floor preparation, fixtures, glass and finishing. Basement bathrooms need the same discipline with extra attention to moisture.",
    fr: "La rénovation de salle de bain suit une séquence sèche : plomberie prête, préparation des murs et du plancher, appareils, verre et finition. Les salles de bain de sous-sol demandent la même rigueur, avec une attention accrue à l’humidité.",
  },
  drywall: {
    en: "Drywall and taping set the surface for paint. In basements and kitchens, joints around cabinets, bulkheads and repairs need the same consistent finish as open walls.",
    fr: "Le gypse et le tirage de joints préparent la surface pour la peinture. Au sous-sol et dans la cuisine, les joints autour des armoires, des retombées et des réparations demandent le même fini uniforme que les murs ouverts.",
  },
  painting: {
    en: "Interior painting lasts when the surface is prepared. We look at patches, sheen, trim lines and how occupied rooms will be protected.",
    fr: "La peinture intérieure dure lorsque la surface est préparée. Nous examinons les reprises, le lustre, les lignes de moulures et la protection des pièces habitées.",
  },
  flooring: {
    en: "Flooring installation starts with the product, the subfloor and the transitions at doors and stairs. Basement floors need a dry substrate before a finish is chosen.",
    fr: "La pose de plancher commence par le produit, le support et les transitions aux portes et escaliers. Les planchers de sous-sol demandent un support sec avant de choisir le fini.",
  },
  "trim-carpentry": {
    en: "Doors and trim finish the room. Prehung doors need a level opening, consistent reveals and hardware that operates cleanly after the casing is set.",
    fr: "Les portes et moulures terminent la pièce. Les portes prémontées demandent une ouverture de niveau, des jeux réguliers et une quincaillerie qui fonctionne bien une fois le cadrage posé.",
  },
  "renovation-turnovers": {
    en: "Interior renovation and rental turnovers combine several finishing trades. The useful first step is a room-by-room list with photos, not a vague request to “refresh the unit.”",
    fr: "La rénovation intérieure et la remise à neuf locative combinent plusieurs métiers de finition. La première étape utile est une liste pièce par pièce avec photos, plutôt qu’une demande vague de « rafraîchir le logement ».",
  },
  "gc-commercial": {
    en: "For general contractors, a finishing package needs drawings, a defined scope and target dates. We respond with fit and the questions that still need answers.",
    fr: "Pour les entrepreneurs généraux, un forfait de finition demande des plans, une portée définie et des dates cibles. Nous répondons sur l’adéquation et les questions encore ouvertes.",
  },
};

export function localServiceNarrative(city: City, service: Service, locale: Locale) {
  const cityText = cityLead[city.slug]?.[locale] ?? city.context[locale];
  const serviceText = serviceLead[service.slug]?.[locale] ?? service.description[locale];
  return {
    lead: `${serviceText} ${cityText}`,
    housing: city.housingNote[locale],
    planning: city.planningNote[locale],
  };
}

export function localServiceFaqs(city: City, service: Service, locale: Locale): Faq[] {
  const fr = locale === "fr";
  const cityFaqs: Faq[] = fr ? [
    { question: `Comment démarrer un projet de ${service.title.fr.toLowerCase()} à ${city.name}?`, answer: `Envoyez la ville (${city.name}), des photos et une courte description. ${city.planningNote.fr} Nous confirmerons ensuite si un appel ou une visite est la bonne prochaine étape.` },
    { question: `Les maisons de ${city.name} demandent-elles une approche particulière?`, answer: city.housingNote.fr },
  ] : [
    { question: `How do I start a ${service.title.en.toLowerCase()} project in ${city.name}?`, answer: `Send the city (${city.name}), photos and a short description. ${city.planningNote.en} We will then confirm whether a call or visit is the right next step.` },
    { question: `Do ${city.name} homes need a different approach?`, answer: city.housingNote.en },
  ];
  const serviceFaqs = service.faq.map((item) => ({ question: item.question[locale], answer: item.answer[locale] }));
  return [...cityFaqs, ...serviceFaqs].slice(0, 5);
}

export function localServiceTitle(city: City, service: Service, locale: Locale) {
  return locale === "fr"
    ? `${service.title.fr} à ${city.name}, ${city.province}`
    : `${service.title.en} in ${city.name}, ${city.province}`;
}

export function localServiceDescription(city: City, service: Service, locale: Locale) {
  return locale === "fr"
    ? `${service.short.fr} ${city.regionNote.fr} ${city.planningNote.fr}`
    : `${service.short.en} ${city.regionNote.en} ${city.planningNote.en}`;
}
