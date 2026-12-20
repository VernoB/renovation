import type { Project, ProjectPhoto } from "@/types/content";

/**
 * Real Phaneroo project photography from a recent New Brunswick basement suite.
 * Before/after pairs live in /public/images/before-after/.
 * Supporting craftsmanship photos live in /public/images/projects/.
 * Only publish work with client permission and accurate bilingual alt text.
 */
export const projects: Project[] = [
  {
    id: "basement-bathroom",
    title: {
      en: "Complete Basement Bathroom Renovation",
      fr: "Rénovation complète d’une salle de bain au sous-sol",
    },
    location: {
      en: "Greater Moncton, New Brunswick",
      fr: "Grand Moncton, Nouveau-Brunswick",
    },
    service: "renovation-turnovers",
    serviceLabel: {
      en: "Complete basement renovation",
      fr: "Rénovation complète de sous-sol",
    },
    summary: {
      en: "A basement bathroom taken from rough-in plumbing and unfinished drywall to a finished glass shower, vanity and tiled floor.",
      fr: "Une salle de bain de sous-sol passée de la plomberie brute et du gypse non fini à une douche vitrée, une vanité et un plancher carrelé.",
    },
    beforeImage: "/images/before-after/basement-bathroom-renovation-before-moncton-nb.webp",
    afterImage: "/images/before-after/basement-bathroom-renovation-after-moncton-nb.webp",
    beforeAlt: {
      en: "Before photo of a basement bathroom renovation in Greater Moncton, New Brunswick: rough-in PEX plumbing, unfinished drywall walls and a circular saw on the tiled floor during framing and plumbing prep.",
      fr: "Photo avant d’une rénovation de salle de bain au sous-sol dans le Grand Moncton, au Nouveau-Brunswick : plomberie PEX brute, murs de gypse non finis et scie circulaire sur le plancher pendant la préparation.",
    },
    afterAlt: {
      en: "After photo of a complete basement bathroom renovation near Moncton, New Brunswick: corner glass shower enclosure, white vanity and sink, toilet, tiled floor and finished white walls. Phaneroo also serves Halifax, Nova Scotia.",
      fr: "Photo après d’une rénovation complète de salle de bain au sous-sol près de Moncton, au Nouveau-Brunswick : douche en coin vitrée, vanité et lavabo blancs, toilette, plancher carrelé et murs blancs finis. Phaneroo dessert aussi Halifax, en Nouvelle-Écosse.",
    },
    width: 1600,
    height: 1200,
    status: "published",
  },
  {
    id: "basement-kitchen-cabinets",
    title: {
      en: "Basement Suite Kitchen & Cabinet Installation",
      fr: "Cuisine de logement au sous-sol et installation d’armoires",
    },
    location: {
      en: "Greater Moncton, New Brunswick",
      fr: "Grand Moncton, Nouveau-Brunswick",
    },
    service: "renovation-turnovers",
    serviceLabel: {
      en: "Kitchen cabinet installation",
      fr: "Installation d’armoires de cuisine",
    },
    summary: {
      en: "Cabinet, countertop, sink and drywall transformation in a basement suite kitchen under a sloped staircase ceiling. Shown honestly at the countertop and taping stage.",
      fr: "Transformation des armoires, du comptoir, de l’évier et du gypse dans une cuisine de logement au sous-sol sous un plafond d’escalier en pente. Présentée honnêtement à l’étape du comptoir et du tirage de joints.",
    },
    beforeImage: "/images/before-after/basement-suite-kitchen-cabinets-before-moncton-nb.webp",
    afterImage: "/images/before-after/basement-suite-kitchen-cabinets-after-moncton-nb.webp",
    beforeAlt: {
      en: "Before photo of basement suite kitchen cabinet installation in Greater Moncton, New Brunswick: white upper and lower cabinet boxes under a sloped staircase ceiling, with an open drywall channel before taping and mudding.",
      fr: "Photo avant de l’installation d’armoires de cuisine dans un logement au sous-sol du Grand Moncton, au Nouveau-Brunswick : caissons hauts et bas blancs sous un plafond d’escalier en pente, avec une ouverture de gypse avant le tirage de joints.",
    },
    afterAlt: {
      en: "Progress photo of basement suite kitchen cabinet installation near Moncton, New Brunswick: grey countertop and stainless double sink on white cabinets, with drywall taped and mudded across the backsplash wall. Available for projects in Halifax, Nova Scotia as well.",
      fr: "Photo d’avancement de l’installation d’armoires de cuisine au sous-sol près de Moncton, au Nouveau-Brunswick : comptoir gris et évier double en inox sur armoires blanches, gypse tiré et plâtré sur le mur de dosseret. Service aussi offert à Halifax, en Nouvelle-Écosse.",
    },
    width: 1600,
    height: 1200,
    status: "published",
  },
];

export const projectPhotos: ProjectPhoto[] = [
  {
    id: "cabinet-assembly",
    src: "/images/projects/brown-verno-onsite-kitchen-cabinet-assembly-moncton-nb.webp",
    width: 1080,
    height: 1920,
    title: {
      en: "On-site kitchen cabinet assembly",
      fr: "Assemblage d’armoires de cuisine sur place",
    },
    caption: {
      en: "Brown Verno assembling white kitchen cabinets on site during a basement suite renovation in Greater Moncton, New Brunswick.",
      fr: "Brown Verno assemble des armoires de cuisine blanches sur place pendant la rénovation d’un logement au sous-sol dans le Grand Moncton, au Nouveau-Brunswick.",
    },
    alt: {
      en: "Brown Verno of Phaneroo Group assembling white kitchen cabinet boxes on site in a New Brunswick basement suite, with tools and cabinet parts on the floor.",
      fr: "Brown Verno de Phaneroo Group assemble des caissons d’armoires de cuisine blancs sur place dans un logement au sous-sol au Nouveau-Brunswick, avec outils et pièces au sol.",
    },
  },
  {
    id: "laser-door",
    src: "/images/projects/interior-prehung-door-laser-level-installation-moncton-nb.webp",
    width: 1080,
    height: 1920,
    title: {
      en: "Laser-level interior door installation",
      fr: "Pose de porte intérieure au laser",
    },
    caption: {
      en: "Precision interior prehung door installation using a pink laser level and yellow spirit level.",
      fr: "Pose précise d’une porte intérieure prémontée à l’aide d’un laser rose et d’un niveau à bulle jaune.",
    },
    alt: {
      en: "Interior prehung door installation in New Brunswick using a pink laser level on the jamb and a yellow spirit level, part of Phaneroo trim and carpentry work serving Moncton and Halifax.",
      fr: "Pose d’une porte intérieure prémontée au Nouveau-Brunswick à l’aide d’un laser rose sur le cadrage et d’un niveau à bulle jaune, dans le cadre des travaux de moulures et de menuiserie de Phaneroo à Moncton et Halifax.",
    },
  },
  {
    id: "drywall-kitchen",
    src: "/images/before-after/basement-suite-kitchen-cabinets-after-moncton-nb.webp",
    width: 1600,
    height: 1200,
    title: {
      en: "Basement kitchen drywall taping",
      fr: "Tirage de joints dans la cuisine du sous-sol",
    },
    caption: {
      en: "Drywall taped and mudded across the backsplash wall after cabinet, countertop and sink installation in a Greater Moncton basement suite.",
      fr: "Gypse tiré et plâtré sur le mur de dosseret après la pose des armoires, du comptoir et de l’évier dans un logement au sous-sol du Grand Moncton.",
    },
    alt: {
      en: "Basement suite kitchen in Greater Moncton, New Brunswick with white cabinets, grey countertop, stainless double sink and drywall taped and mudded on the backsplash wall.",
      fr: "Cuisine de logement au sous-sol dans le Grand Moncton, au Nouveau-Brunswick, avec armoires blanches, comptoir gris, évier double en inox et gypse tiré et plâtré sur le mur de dosseret.",
    },
  },
  {
    id: "sink-detail",
    src: "/images/projects/kitchen-countertop-stainless-double-sink-installation-moncton-nb.webp",
    width: 1920,
    height: 1080,
    title: {
      en: "Countertop and stainless sink detail",
      fr: "Détail du comptoir et de l’évier en inox",
    },
    caption: {
      en: "Close-up of the grey kitchen countertop and stainless double sink installed on white cabinets.",
      fr: "Gros plan du comptoir de cuisine gris et de l’évier double en inox installés sur les armoires blanches.",
    },
    alt: {
      en: "Close-up of a grey kitchen countertop and stainless double sink installed on white cabinets during a basement suite kitchen renovation in Greater Moncton, New Brunswick.",
      fr: "Gros plan d’un comptoir de cuisine gris et d’un évier double en inox installés sur des armoires blanches pendant la rénovation d’une cuisine de sous-sol dans le Grand Moncton, au Nouveau-Brunswick.",
    },
  },
];

export const publishedProjects = projects.filter((project) => project.status === "published" && project.beforeImage && project.afterImage);

export function getProjectPhoto(id: string) {
  return projectPhotos.find((photo) => photo.id === id);
}
