import type { Project } from "@/types/content";

/**
 * BEFORE / AFTER PHOTO GUIDE — AVANT / APRÈS
 * 1. Export optimized WEBP images (recommended 1600 × 1200, same framing for both).
 * 2. Place them in /public/images/before-after/ using names such as:
 *    projet-1-avant.webp and projet-1-apres.webp
 * 3. Set beforeImage/afterImage to "/images/before-after/projet-1-avant.webp" etc.
 * 4. Only publish real Phaneroo work, with client permission. Change status to
 *    "published" when BOTH photos and accurate bilingual alt text are available.
 *
 * Entries marked TODO_PHOTO intentionally show an honest empty state; there are
 * no stock or fabricated project photos on this site.
 */
export const projects: Project[] = [
  {
    id: "projet-1",
    title: { en: "Your next finished space", fr: "Votre prochain espace fini" },
    location: "Greater Moncton, NB",
    service: "drywall",
    beforeImage: null,
    afterImage: null,
    beforeAlt: { en: "Before renovation — real project photo to be added", fr: "Avant rénovation — vraie photo de projet à ajouter" },
    afterAlt: { en: "After renovation — real project photo to be added", fr: "Après rénovation — vraie photo de projet à ajouter" },
    status: "placeholder",
  },
  {
    id: "projet-2",
    title: { en: "Real work. Clear transformation.", fr: "Du vrai travail. Une transformation claire." },
    location: "Halifax Regional Municipality, NS",
    service: "painting",
    beforeImage: null,
    afterImage: null,
    beforeAlt: { en: "Before painting — real project photo to be added", fr: "Avant peinture — vraie photo de projet à ajouter" },
    afterAlt: { en: "After painting — real project photo to be added", fr: "Après peinture — vraie photo de projet à ajouter" },
    status: "placeholder",
  },
  {
    id: "projet-3",
    title: { en: "Details that bring a room together", fr: "Les détails qui unifient une pièce" },
    location: "Dieppe, NB",
    service: "trim-carpentry",
    beforeImage: null,
    afterImage: null,
    beforeAlt: { en: "Before finishing work — real project photo to be added", fr: "Avant les travaux de finition — vraie photo à ajouter" },
    afterAlt: { en: "After finishing work — real project photo to be added", fr: "Après les travaux de finition — vraie photo à ajouter" },
    status: "placeholder",
  },
];

export const publishedProjects = projects.filter((project) => project.status === "published" && project.beforeImage && project.afterImage);