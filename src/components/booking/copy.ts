import type { Locale, ServiceSlug } from "@/types/content";

export const bookingCopy = {
  en: {
    next: "Continue", back: "Back", submit: "Send my request", sending: "Sending securely…",
    intro: "No obligation. This sends your request to our team; a visit is confirmed only after we follow up.",
    projectType: "What type of renovation do you need?", propertyType: "Property type", select: "Select", residential: "Home / residential", commercial: "Commercial", rental: "Rental / turnover", province: "Province", city: "City / community", cityOther: "City or community name", other: "Other", nb: "New Brunswick", ns: "Nova Scotia",
    details: "Project description", placeholder: "Rooms, current condition, materials, access notes…", area: "Approximate area (optional)", unit: "Unit", sqft: "sq ft", sqm: "m²",
    budget: "Approximate budget range", budgetOptions: { "under-5k": "Under $5,000", "5-15k": "$5,000 – $15,000", "15-40k": "$15,000 – $40,000", "40k-plus": "$40,000+", unsure: "Not sure yet" },
    startWindow: "Desired start timeframe", startOptions: { asap: "As soon as possible", "1-month": "Within 1 month", "1-3-months": "1–3 months", "3-plus": "More than 3 months", flexible: "Flexible / still planning" },
    photos: "Jobsite photos (optional)", photoHelp: "JPEG, PNG or WEBP · up to 5 MB each · maximum 5. Avoid people and personal documents.", addPhotos: "Add photos", remove: "Remove",
    timing: "How would you like to proceed?", call: "Request an estimate call", visit: "Request a site visit", flexible: "I’m flexible — recommend the next step", date: "Preferred date", time: "Preferred time (Atlantic)", timeNote: "Requested times use Atlantic Time (America/Halifax). Availability is confirmed by email or phone.",
    contact: "Where should we send the confirmation?", name: "Full name", email: "Email", phone: "Phone", consent: "I agree that Phaneroo Renovation Inc. may use these details and photos to respond to my request, as described in the privacy policy.", privacy: "Privacy policy",
    review: "Review your request", project: "Project", timingLabel: "Timing", contactLabel: "Contact", files: "photos attached", reference: "Reference",
    successTitle: "Your request has been sent.", successBody: "A confirmation has been sent to your email. We will review the scope and follow up to confirm the next step.", sendAnother: "Send another request", callNow: "Call now",
    errors: { required: "Please complete the required fields. Project details need at least 20 characters.", photos: "Use JPEG, PNG or WEBP images under 5 MB each (5 maximum).", server: "We could not send your request. Please try again or call us.", unavailable: "Online requests are being configured. Please call or email us and we will help right away." },
  },
  fr: {
    next: "Continuer", back: "Retour", submit: "Envoyer ma demande", sending: "Envoi sécurisé…",
    intro: "Sans obligation. Votre demande est transmise à notre équipe; une visite est confirmée seulement après notre suivi.",
    projectType: "De quel type de rénovation avez-vous besoin?", propertyType: "Type de propriété", select: "Choisir", residential: "Maison / résidentiel", commercial: "Commercial", rental: "Logement / rotation", province: "Province", city: "Ville / communauté", cityOther: "Nom de la ville ou communauté", other: "Autre", nb: "Nouveau-Brunswick", ns: "Nouvelle-Écosse",
    details: "Description du projet", placeholder: "Pièces, état actuel, matériaux, accès…", area: "Surface approximative (facultatif)", unit: "Unité", sqft: "pi²", sqm: "m²",
    budget: "Fourchette de budget approximative", budgetOptions: { "under-5k": "Moins de 5 000 $", "5-15k": "5 000 $ – 15 000 $", "15-40k": "15 000 $ – 40 000 $", "40k-plus": "40 000 $ et plus", unsure: "Je ne sais pas encore" },
    startWindow: "Moment souhaité pour commencer", startOptions: { asap: "Dès que possible", "1-month": "D’ici 1 mois", "1-3-months": "1 à 3 mois", "3-plus": "Plus de 3 mois", flexible: "Flexible / encore en planification" },
    photos: "Photos du chantier (facultatif)", photoHelp: "JPEG, PNG ou WEBP · 5 Mo max chacune · 5 maximum. Évitez les personnes et documents personnels.", addPhotos: "Ajouter des photos", remove: "Retirer",
    timing: "Comment souhaitez-vous procéder?", call: "Demander un appel de soumission", visit: "Demander une visite", flexible: "Je suis flexible — recommandez la prochaine étape", date: "Date souhaitée", time: "Heure souhaitée (Atlantique)", timeNote: "Les heures utilisent l’heure de l’Atlantique (America/Halifax). La disponibilité est confirmée par courriel ou téléphone.",
    contact: "Où envoyer la confirmation?", name: "Nom complet", email: "Courriel", phone: "Téléphone", consent: "J’accepte que Phaneroo Renovation Inc. utilise ces renseignements et photos pour répondre à ma demande, comme décrit dans la politique de confidentialité.", privacy: "Politique de confidentialité",
    review: "Vérifiez votre demande", project: "Projet", timingLabel: "Moment", contactLabel: "Coordonnées", files: "photos jointes", reference: "Référence",
    successTitle: "Votre demande a été envoyée.", successBody: "Une confirmation a été envoyée à votre courriel. Nous examinerons la portée et ferons le suivi pour confirmer la prochaine étape.", sendAnother: "Envoyer une autre demande", callNow: "Appeler",
    errors: { required: "Veuillez remplir les champs obligatoires. Les détails doivent contenir au moins 20 caractères.", photos: "Utilisez des images JPEG, PNG ou WEBP de moins de 5 Mo chacune (5 maximum).", server: "Nous n’avons pas pu envoyer votre demande. Réessayez ou appelez-nous.", unavailable: "Les demandes en ligne sont en cours de configuration. Appelez-nous ou écrivez-nous et nous vous aiderons rapidement." },
  },
} as const;
export type BookingCopy = (typeof bookingCopy)[Locale];
export type BookingPayload = {
  projectType: ServiceSlug; province: "NB" | "NS"; city: string; details: string; area: string;
  areaUnit: "sqft" | "sqm"; propertyType: string; timingType: string; preferredDate: string;
  preferredTime: string; name: string; email: string; phone: string; consent: boolean;
  website: string; turnstileToken: string; locale: Locale;
};
