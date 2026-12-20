import type { City, Province } from "@/types/content";

export const cities: City[] = [
  {
    slug: "moncton", name: "Moncton", province: "NB",
    provinceName: { en: "New Brunswick", fr: "Nouveau-Brunswick" },
    regionNote: { en: "Serving Moncton and nearby Greater Moncton communities.", fr: "Au service de Moncton et des communautés voisines du Grand Moncton." },
    context: { en: "From established neighbourhoods to rental turnovers and commercial interiors, we adapt the work plan to the building and its occupants.", fr: "Des quartiers établis aux logements locatifs et aux intérieurs commerciaux, nous adaptons le plan de travail au bâtiment et à ses occupants." },
  },
  {
    slug: "dieppe", name: "Dieppe", province: "NB",
    provinceName: { en: "New Brunswick", fr: "Nouveau-Brunswick" },
    regionNote: { en: "Bilingual project communication for Dieppe homes and businesses.", fr: "Communication de projet bilingue pour les résidences et entreprises de Dieppe." },
    context: { en: "Bilingual coordination is built into the process, from the initial scope to the final walkthrough.", fr: "La coordination bilingue fait partie du processus, de la portée initiale à la visite finale." },
  },
  {
    slug: "riverview", name: "Riverview", province: "NB",
    provinceName: { en: "New Brunswick", fr: "Nouveau-Brunswick" },
    regionNote: { en: "Residential and property-turnover renovation support in Riverview.", fr: "Soutien en rénovation résidentielle et remise à neuf de propriétés à Riverview." },
    context: { en: "We coordinate practical finishing scopes for occupied homes, rental properties and pre-listing preparation.", fr: "Nous coordonnons des travaux de finition pratiques pour les maisons habitées, les propriétés locatives et la préparation à la vente." },
  },
  {
    slug: "saint-john", name: "Saint John", province: "NB",
    provinceName: { en: "New Brunswick", fr: "Nouveau-Brunswick" },
    regionNote: { en: "Renovation and finishing services for Saint John projects.", fr: "Services de rénovation et de finition pour les projets de Saint John." },
    context: { en: "Older building stock can reveal unexpected conditions. We document visible assumptions before work and flag concealed issues for review.", fr: "Les bâtiments plus anciens peuvent révéler des conditions inattendues. Nous documentons les hypothèses visibles et signalons les problèmes cachés." },
  },
  {
    slug: "fredericton", name: "Fredericton", province: "NB",
    provinceName: { en: "New Brunswick", fr: "Nouveau-Brunswick" },
    regionNote: { en: "Interior renovation and finishing services in Fredericton.", fr: "Services de rénovation intérieure et de finition à Fredericton." },
    context: { en: "Project planning accounts for access, sequencing and clear communication whether the work is residential, rental or commercial.", fr: "La planification tient compte de l’accès, du séquençage et d’une communication claire, qu’il s’agisse de résidentiel, de location ou de commercial." },
  },
  {
    slug: "halifax", name: "Halifax", province: "NS",
    provinceName: { en: "Nova Scotia", fr: "Nouvelle-Écosse" },
    regionNote: { en: "Renovation services across Halifax and Halifax Regional Municipality.", fr: "Services de rénovation à Halifax et dans la municipalité régionale d’Halifax." },
    context: { en: "For HRM projects, photos, measurements and access details help us prepare a focused scope before scheduling the next step.", fr: "Pour les projets de la MRH, les photos, mesures et détails d’accès nous aident à préparer une portée ciblée avant la prochaine étape." },
  },
  {
    slug: "dartmouth", name: "Dartmouth", province: "NS",
    provinceName: { en: "Nova Scotia", fr: "Nouvelle-Écosse" },
    regionNote: { en: "Home and commercial finishing projects in Dartmouth.", fr: "Projets de finition résidentielle et commerciale à Dartmouth." },
    context: { en: "We support homeowners, property managers and general contractors with clearly defined interior finishing packages.", fr: "Nous accompagnons propriétaires, gestionnaires et entrepreneurs généraux avec des forfaits de finition intérieure clairement définis." },
  },
  {
    slug: "bedford", name: "Bedford", province: "NS",
    provinceName: { en: "Nova Scotia", fr: "Nouvelle-Écosse" },
    regionNote: { en: "Interior renovation and turnover support for Bedford properties.", fr: "Rénovation intérieure et remise à neuf pour les propriétés de Bedford." },
    context: { en: "Whether refreshing a family home or preparing a unit between occupants, we begin with a practical, photo-informed scope.", fr: "Pour rafraîchir une maison familiale ou préparer un logement entre deux occupants, nous commençons par une portée pratique éclairée par des photos." },
  },
];

export function getCity(slug: string) { return cities.find((city) => city.slug === slug); }
export function citiesByProvince(province: Province) { return cities.filter((city) => city.province === province); }
export const cityMap = Object.fromEntries(cities.map((city) => [city.slug, city]));