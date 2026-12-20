import type { Guide } from "@/types/content";

const p = (en: string, fr: string) => ({ en, fr });

export const guides: Guide[] = [
  {
    slug: "drywall-repair-after-water-damage",
    title: { en: "Drywall repair after water damage: what to do first", fr: "Réparer le gypse après un dégât d’eau : quoi faire en premier" },
    excerpt: { en: "A practical sequence for homeowners in NB and NS before planning a clean drywall repair.", fr: "Une séquence pratique pour les propriétaires du N.-B. et de la N.-É. avant de planifier une réparation." },
    publishedAt: "2026-12-17", readingMinutes: 5,
    sections: [
      { heading: { en: "Stop the source and dry the area", fr: "Arrêtez la source et séchez la zone" }, paragraphs: [
        p("A plumbing leak, roof issue or condensation problem must be addressed before closing a wall or ceiling. Drying and investigating the cause come before cosmetic repairs.", "Une fuite de plomberie, un problème de toit ou de condensation doit être réglé avant de fermer un mur ou un plafond. Le séchage et la recherche de la cause précèdent les réparations."),
        p("If you suspect contamination, mould, electrical involvement or structural damage, use the appropriate qualified professional. A drywall contractor should not conceal unresolved conditions.", "Si vous soupçonnez une contamination, de la moisissure, un enjeu électrique ou structural, faites appel au professionnel qualifié. Un entrepreneur ne doit pas masquer un problème non résolu."),
      ] },
      { heading: { en: "Document before removing material", fr: "Documentez avant de retirer" }, paragraphs: [
        p("Take wide and close-up photos, note when the leak occurred and keep relevant reports. These details help define the visible repair and identify questions that need answers.", "Prenez des photos d’ensemble et rapprochées, notez le moment de la fuite et conservez les rapports. Ces détails aident à définir la réparation et les questions à clarifier."),
      ] },
      { heading: { en: "Plan the finish, not just the patch", fr: "Planifiez la finition, pas seulement le trou" }, paragraphs: [
        p("Texture, paint sheen, lighting and the surrounding area affect how visible a patch will be. Discuss whether the scope should include a full wall or ceiling finish rather than assuming a small patch will disappear.", "La texture, le lustre, l’éclairage et la zone environnante influencent la visibilité d’une reprise. Discutez de la possibilité de finir un mur ou un plafond complet plutôt que de supposer qu’une petite retouche disparaîtra."),
      ] },
    ],
  },
  {
    slug: "renovation-budget-new-brunswick-nova-scotia",
    title: { en: "How to plan a renovation budget in NB or NS", fr: "Comment planifier un budget de rénovation au N.-B. ou en N.-É." },
    excerpt: { en: "Scope, site conditions, material choices and allowances—without made-up price tables.", fr: "Portée, conditions du site, matériaux et provisions, sans tableau de prix inventé." },
    publishedAt: "2026-12-17", readingMinutes: 6,
    sections: [
      { heading: { en: "Define the work before comparing totals", fr: "Définissez les travaux avant de comparer les totaux" }, paragraphs: [
        p("Two estimates can differ because they do not include the same preparation, protection, disposal, trim or finishing work. Ask for inclusions and exclusions in writing.", "Deux estimations peuvent différer parce qu’elles n’incluent pas la même préparation, protection, élimination, moulure ou finition. Demandez les inclusions et exclusions par écrit."),
      ] },
      { heading: { en: "Separate known work from unknowns", fr: "Séparez le connu de l’inconnu" }, paragraphs: [
        p("Concealed water damage, uneven substrates and electrical or plumbing changes can alter a scope. A responsible estimate identifies assumptions instead of hiding them behind a low headline number.", "Les dommages d’eau cachés, les supports inégaux et les modifications électriques ou de plomberie peuvent changer la portée. Une estimation responsable indique ses hypothèses."),
      ] },
      { heading: { en: "Choose where detail matters most", fr: "Choisissez où les détails comptent le plus" }, paragraphs: [
        p("Flooring transitions, paint preparation, natural light and daily wear all affect product and labour choices. Bring product specifications to the estimate conversation and confirm who supplies each item.", "Les transitions de plancher, la préparation de peinture, la lumière naturelle et l’usure influencent les choix. Apportez les fiches de produits et confirmez qui fournit chaque article."),
      ] },
    ],
  },
  {
    slug: "rental-turnover-renovation-checklist",
    title: { en: "A practical rental turnover checklist", fr: "Liste pratique pour la remise à neuf d’un logement" },
    excerpt: { en: "How owners and property managers can organize photos, scope and priorities.", fr: "Comment propriétaires et gestionnaires peuvent organiser photos, portée et priorités." },
    publishedAt: "2026-12-17", readingMinutes: 4,
    sections: [
      { heading: { en: "Walk the unit in the same order every time", fr: "Inspectez le logement dans le même ordre" }, paragraphs: [
        p("Start at the entry and move room by room. Capture walls, ceilings, floors, doors, trim and any moisture evidence. Consistent documentation makes it easier to compare units and clarify priorities.", "Commencez à l’entrée et avancez pièce par pièce. Photographiez murs, plafonds, planchers, portes, moulures et tout indice d’humidité. Une documentation constante facilite la priorisation."),
      ] },
      { heading: { en: "Separate make-ready work from upgrades", fr: "Distinguez la remise en état des améliorations" }, paragraphs: [
        p("Repairs, cleaning, paint and flooring may belong in the make-ready scope. Optional upgrades should be listed separately so you can decide without confusing the base work.", "Réparations, nettoyage, peinture et plancher peuvent faire partie de la remise en état. Les améliorations optionnelles devraient être listées séparément."),
      ] },
      { heading: { en: "Share constraints before requesting dates", fr: "Partagez les contraintes avant de demander des dates" }, paragraphs: [
        p("Vacancy date, access, elevator bookings, material lead times and other trades all affect scheduling. No schedule is confirmed until both sides agree.", "Date de vacance, accès, réservations d’ascenseur, délais de matériaux et autres corps de métier influencent l’échéancier. Aucun horaire n’est confirmé sans entente des deux parties."),
      ] },
    ],
  },
];

export function getGuide(slug: string) { return guides.find((guide) => guide.slug === slug); }