export type GoogleReview = {
  authorName: string;
  authorUri: string;
  authorPhoto: string;
  rating: number;
  text: string;
  relativeTime: string;
  publishTime: string;
};

export type ReviewsResult = {
  configured: boolean;
  rating: number | null;
  total: number;
  reviews: GoogleReview[];
  mapsUri: string;
  error?: boolean;
};

type PlacesResponse = {
  rating?: number;
  userRatingCount?: number;
  googleMapsUri?: string;
  reviews?: {
    rating?: number;
    text?: { text?: string };
    relativePublishTimeDescription?: string;
    publishTime?: string;
    authorAttribution?: { displayName?: string; uri?: string; photoUri?: string };
  }[];
};

export async function getGoogleReviews(): Promise<ReviewsResult> {
  const key = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = process.env.GOOGLE_PLACE_ID;
  const empty = { configured: Boolean(key && placeId), rating: null, total: 0, reviews: [], mapsUri: "" };
  if (!key || !placeId) return { ...empty, configured: false };
  try {
    const fields = "id,displayName,rating,userRatingCount,reviews,googleMapsUri";
    const response = await fetch(`https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}?fields=${encodeURIComponent(fields)}`, {
      headers: { "X-Goog-Api-Key": key, "X-Goog-FieldMask": fields, "Accept-Language": "en-CA" },
      next: { revalidate: 21600, tags: ["google-reviews"] },
      signal: AbortSignal.timeout(7000),
    });
    if (!response.ok) return { ...empty, configured: true, error: true };
    const data = await response.json() as PlacesResponse;
    return {
      configured: true,
      rating: typeof data.rating === "number" ? data.rating : null,
      total: typeof data.userRatingCount === "number" ? data.userRatingCount : 0,
      mapsUri: data.googleMapsUri ?? "",
      reviews: (data.reviews ?? []).slice(0, 5).map((review) => ({
        authorName: review.authorAttribution?.displayName?.slice(0, 120) || "Google user",
        authorUri: review.authorAttribution?.uri ?? "",
        authorPhoto: review.authorAttribution?.photoUri ?? "",
        rating: Math.max(1, Math.min(5, Math.round(review.rating ?? 5))),
        text: (review.text?.text ?? "").slice(0, 5000),
        relativeTime: review.relativePublishTimeDescription ?? "",
        publishTime: review.publishTime ?? "",
      })).filter((review) => review.text.length > 0),
    };
  } catch { return { ...empty, configured: true, error: true }; }
}

export function reviewUrlFromData(data: ReviewsResult) {
  return process.env.GOOGLE_REVIEW_URL || data.mapsUri || "";
}