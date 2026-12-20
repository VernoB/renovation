import type { City, Province } from "@/types/content";

export const cities: City[] = [
  {
    slug: "moncton", name: "Moncton", province: "NB",
    provinceName: { en: "New Brunswick", fr: "Nouveau-Brunswick" },
    regionNote: { en: "Serving Moncton and nearby Greater Moncton communities.", fr: "Au service de Moncton et des communautés voisines du Grand Moncton." },
    context: { en: "From established neighbourhoods to rental turnovers and commercial interiors, we adapt the work plan to the building and its occupants.", fr: "Des quartiers établis aux logements locatifs et aux intérieurs commerciaux, nous adaptons le plan de travail au bâtiment et à ses occupants." },
    housingNote: { en: "Moncton homes range from older downtown and west-end houses with finished or partially finished basements to newer suburban builds and rental suites. Access, parking and occupied-home protection matter as much as the finish.", fr: "Les maisons de Moncton vont des résidences plus anciennes du centre et de l’ouest, avec sous-sols finis ou partiellement finis, aux constructions plus récentes et aux logements locatifs. L’accès, le stationnement et la protection d’une maison habitée comptent autant que le fini." },
    planningNote: { en: "Start with photos of the rooms involved, ceiling height in the basement, and whether the home will stay occupied during the work.", fr: "Commencez par des photos des pièces concernées, la hauteur du sous-sol et si la maison restera habitée pendant les travaux." },
  },
  {
    slug: "dieppe", name: "Dieppe", province: "NB",
    provinceName: { en: "New Brunswick", fr: "Nouveau-Brunswick" },
    regionNote: { en: "Bilingual project communication for Dieppe homes and businesses.", fr: "Communication de projet bilingue pour les résidences et entreprises de Dieppe." },
    context: { en: "Bilingual coordination is built into the process, from the initial scope to the final walkthrough.", fr: "La coordination bilingue fait partie du processus, de la portée initiale à la visite finale." },
    housingNote: { en: "Dieppe projects often involve family homes, basement living space and kitchens that need a clear bilingual scope so owners can follow each stage without translation gaps.", fr: "Les projets à Dieppe concernent souvent des maisons familiales, des espaces de vie au sous-sol et des cuisines qui demandent une portée bilingue claire pour suivre chaque étape sans écart de traduction." },
    planningNote: { en: "Tell us whether you prefer French, English or both, and include photos of the basement, bathroom or kitchen.", fr: "Indiquez si vous préférez le français, l’anglais ou les deux, et joignez des photos du sous-sol, de la salle de bain ou de la cuisine." },
  },
  {
    slug: "riverview", name: "Riverview", province: "NB",
    provinceName: { en: "New Brunswick", fr: "Nouveau-Brunswick" },
    regionNote: { en: "Residential and property-turnover renovation support in Riverview.", fr: "Soutien en rénovation résidentielle et remise à neuf de propriétés à Riverview." },
    context: { en: "We coordinate practical finishing scopes for occupied homes, rental properties and pre-listing preparation.", fr: "Nous coordonnons des travaux de finition pratiques pour les maisons habitées, les propriétés locatives et la préparation à la vente." },
    housingNote: { en: "Riverview work is often residential: finishing a lower level, updating a bathroom, or preparing a house between occupants. Driveway access and protecting occupied rooms are part of the plan.", fr: "Les travaux à Riverview sont souvent résidentiels : finir un niveau inférieur, mettre à jour une salle de bain ou préparer une maison entre deux occupants. L’accès et la protection des pièces habitées font partie du plan." },
    planningNote: { en: "Share whether the project is for your own home, a rental, or a sale, plus photos of the current rooms.", fr: "Indiquez s’il s’agit de votre maison, d’un logement ou d’une vente, avec des photos des pièces actuelles." },
  },
  {
    slug: "shediac", name: "Shediac", province: "NB",
    provinceName: { en: "New Brunswick", fr: "Nouveau-Brunswick" },
    regionNote: { en: "Residential renovation support for Shediac homes and seasonal properties.", fr: "Soutien en rénovation résidentielle pour les maisons et propriétés saisonnières de Shediac." },
    context: { en: "Coastal and seasonal occupancy can affect scheduling, moisture and how quickly a home needs to be ready. We plan the scope around access and the intended use of the rooms.", fr: "L’occupation côtière et saisonnière peut influencer l’échéancier, l’humidité et le moment où la maison doit être prête. Nous planifions la portée selon l’accès et l’usage prévu des pièces." },
    housingNote: { en: "Shediac homes may sit vacant for part of the year or host family stays. Basement moisture, bathroom updates and kitchen refreshes should be reviewed with that occupancy pattern in mind.", fr: "Les maisons de Shediac peuvent être vacantes une partie de l’année ou accueillir la famille. L’humidité du sous-sol, la mise à jour d’une salle de bain et le rafraîchissement d’une cuisine doivent être examinés selon ce rythme d’occupation." },
    planningNote: { en: "Note whether the property is occupied year-round, the target ready date, and any known moisture or ventilation issues.", fr: "Indiquez si la propriété est occupée à l’année, la date où elle doit être prête, et tout problème connu d’humidité ou de ventilation." },
  },
  {
    slug: "saint-john", name: "Saint John", province: "NB",
    provinceName: { en: "New Brunswick", fr: "Nouveau-Brunswick" },
    regionNote: { en: "Renovation and finishing services for Saint John projects.", fr: "Services de rénovation et de finition pour les projets de Saint John." },
    context: { en: "Older building stock can reveal unexpected conditions. We document visible assumptions before work and flag concealed issues for review.", fr: "Les bâtiments plus anciens peuvent révéler des conditions inattendues. Nous documentons les hypothèses visibles et signalons les problèmes cachés." },
    housingNote: { en: "Saint John projects often involve older houses where plaster, uneven floors, previous basement work or aging bathrooms need a careful look before a finish is promised.", fr: "Les projets à Saint John concernent souvent des maisons plus anciennes où le plâtre, des planchers inégaux, d’anciens travaux de sous-sol ou des salles de bain vieillissantes demandent un examen attentif avant de promettre un fini." },
    planningNote: { en: "Photos of problem areas, previous repairs and mechanical rooms help us flag questions before a visit.", fr: "Des photos des zones problématiques, des réparations antérieures et des salles mécaniques nous aident à signaler les questions avant une visite." },
  },
  {
    slug: "fredericton", name: "Fredericton", province: "NB",
    provinceName: { en: "New Brunswick", fr: "Nouveau-Brunswick" },
    regionNote: { en: "Interior renovation and finishing services in Fredericton.", fr: "Services de rénovation intérieure et de finition à Fredericton." },
    context: { en: "Project planning accounts for access, sequencing and clear communication whether the work is residential, rental or commercial.", fr: "La planification tient compte de l’accès, du séquençage et d’une communication claire, qu’il s’agisse de résidentiel, de location ou de commercial." },
    housingNote: { en: "Fredericton work can include family homes, student or rental units, and interior refreshes where drywall, paint and trim need to land on a clear schedule.", fr: "Les travaux à Fredericton peuvent comprendre des maisons familiales, des logements étudiants ou locatifs, et des rafraîchissements intérieurs où gypse, peinture et moulures doivent suivre un échéancier clair." },
    planningNote: { en: "Include the occupancy dates, parking or loading notes, and photos of each room in the request.", fr: "Indiquez les dates d’occupation, les notes de stationnement ou de chargement, et des photos de chaque pièce dans la demande." },
  },
  {
    slug: "halifax", name: "Halifax", province: "NS",
    provinceName: { en: "Nova Scotia", fr: "Nouvelle-Écosse" },
    regionNote: { en: "Renovation services across Halifax and Halifax Regional Municipality.", fr: "Services de rénovation à Halifax et dans la municipalité régionale d’Halifax." },
    context: { en: "For HRM projects, photos, measurements and access details help us prepare a focused scope before scheduling the next step.", fr: "Pour les projets de la MRH, les photos, mesures et détails d’accès nous aident à préparer une portée ciblée avant la prochaine étape." },
    housingNote: { en: "Halifax housing includes older peninsula homes, basement suites and suburban houses. Stairs, parking and occupied-building rules often shape how a renovation is sequenced.", fr: "Le parc immobilier d’Halifax comprend des maisons plus anciennes de la péninsule, des logements au sous-sol et des maisons de banlieue. Les escaliers, le stationnement et les règles d’un immeuble habité influencent souvent la séquence des travaux." },
    planningNote: { en: "Send photos, approximate room sizes, building access notes and whether the unit will stay occupied.", fr: "Envoyez des photos, les dimensions approximatives, les notes d’accès à l’immeuble et si le logement restera habité." },
  },
  {
    slug: "dartmouth", name: "Dartmouth", province: "NS",
    provinceName: { en: "Nova Scotia", fr: "Nouvelle-Écosse" },
    regionNote: { en: "Home and commercial finishing projects in Dartmouth.", fr: "Projets de finition résidentielle et commerciale à Dartmouth." },
    context: { en: "We support homeowners, property managers and general contractors with clearly defined interior finishing packages.", fr: "Nous accompagnons propriétaires, gestionnaires et entrepreneurs généraux avec des forfaits de finition intérieure clairement définis." },
    housingNote: { en: "Dartmouth projects often mix owner-occupied homes and rental units. A defined finishing package helps keep drywall, paint, cabinets or bathroom work from overlapping without a sequence.", fr: "Les projets à Dartmouth mêlent souvent maisons occupées et logements locatifs. Un forfait de finition défini évite que gypse, peinture, armoires ou salle de bain se chevauchent sans séquence." },
    planningNote: { en: "Tell us if the work is for a homeowner, a rental turnover or a contractor package, and attach photos.", fr: "Indiquez s’il s’agit d’un propriétaire, d’une remise à neuf locative ou d’un forfait d’entrepreneur, et joignez des photos." },
  },
  {
    slug: "bedford", name: "Bedford", province: "NS",
    provinceName: { en: "Nova Scotia", fr: "Nouvelle-Écosse" },
    regionNote: { en: "Interior renovation and turnover support for Bedford properties.", fr: "Rénovation intérieure et remise à neuf pour les propriétés de Bedford." },
    context: { en: "Whether refreshing a family home or preparing a unit between occupants, we begin with a practical, photo-informed scope.", fr: "Pour rafraîchir une maison familiale ou préparer un logement entre deux occupants, nous commençons par une portée pratique éclairée par des photos." },
    housingNote: { en: "Bedford homes are often occupied family houses where basement, bathroom or kitchen updates need tidy daily shutdowns and a clear finish date.", fr: "Les maisons de Bedford sont souvent des résidences familiales habitées où les mises à jour de sous-sol, salle de bain ou cuisine demandent un chantier rangé chaque jour et une date de fin claire." },
    planningNote: { en: "Share the rooms involved, whether children or pets are in the home, and photos of the current condition.", fr: "Indiquez les pièces concernées, la présence d’enfants ou d’animaux, et des photos de l’état actuel." },
  },
];

export function getCity(slug: string) { return cities.find((city) => city.slug === slug); }
export function citiesByProvince(province: Province) { return cities.filter((city) => city.province === province); }
export const cityMap = Object.fromEntries(cities.map((city) => [city.slug, city]));

export const bookingCities = [
  { name: "Moncton", province: "NB" as const },
  { name: "Dieppe", province: "NB" as const },
  { name: "Riverview", province: "NB" as const },
  { name: "Shediac", province: "NB" as const },
  { name: "Fredericton", province: "NB" as const },
  { name: "Saint John", province: "NB" as const },
  { name: "Halifax", province: "NS" as const },
  { name: "Dartmouth", province: "NS" as const },
];
