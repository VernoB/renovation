import { Star, ArrowUpRight, MessageSquareQuote } from "lucide-react";
import { getMessages } from "@/messages";
import type { Locale } from "@/types/content";
import { getGoogleReviews, reviewUrlFromData } from "@/lib/reviews";

export async function ReviewsSection({ locale }: { locale: Locale }) {
  const m = getMessages(locale);
  const data = await getGoogleReviews();
  const reviewUrl = reviewUrlFromData(data);
  return <section className="section-y bg-paper-light" aria-labelledby="reviews-title"><div className="container-x">
    <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
      <div className="max-w-3xl"><p className="eyebrow mb-5 text-copper-dark">{m.reviews.eyebrow}</p><h2 id="reviews-title" className="display text-4xl leading-tight sm:text-5xl">{m.reviews.title}</h2><p className="mt-6 max-w-2xl leading-8 text-ink/70">{m.reviews.body}</p></div>
      {data.rating !== null && <div className="rounded-2xl border border-ink/10 bg-white px-6 py-5"><div className="flex items-center gap-2"><Star className="fill-copper text-copper" size={21} /><strong className="text-2xl">{data.rating.toFixed(1)}</strong><span className="text-sm text-ink/65">/ 5</span></div><p className="mt-1 text-xs text-ink/65">{data.total} Google reviews</p></div>}
    </div>
    {data.reviews.length > 0 ? <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {data.reviews.map((review, index) => <article key={`${review.publishTime}-${index}`} className="flex flex-col rounded-2xl border border-ink/10 bg-white p-7">
        <div className="flex items-center justify-between"><div className="flex gap-0.5" aria-label={`${review.rating} / 5`}>{Array.from({ length: review.rating }).map((_, i) => <Star key={i} size={15} className="fill-copper text-copper" />)}</div><span className="text-xs text-ink/70">{review.relativeTime}</span></div>
        <blockquote className="mt-5 flex-1 text-sm leading-7 text-ink/70">“{review.text}”</blockquote>
        <footer className="mt-6 flex items-center gap-3 border-t border-ink/10 pt-5"><span className="grid h-9 w-9 place-items-center rounded-full bg-ink text-xs font-bold text-white">{review.authorName.charAt(0)}</span><cite className="text-sm font-bold not-italic">{review.authorUri ? <a href={review.authorUri} target="_blank" rel="noopener noreferrer nofollow" className="hover:text-copper-dark">{review.authorName}</a> : review.authorName}</cite></footer>
      </article>)}
    </div> : <div className="mt-12 flex flex-col items-center rounded-2xl border border-dashed border-ink/20 bg-white/50 px-6 py-14 text-center"><MessageSquareQuote className="h-10 w-10 text-copper" strokeWidth={1.4} /><p className="mt-5 font-bold">{m.reviews.unavailable}</p><p className="mt-2 max-w-lg text-sm leading-7 text-ink/65">{locale === "fr" ? "Aucun avis fictif n’est affiché. Les avis vérifiés apparaîtront automatiquement après la connexion de la fiche Google Business Profile." : "No invented reviews are shown. Verified reviews will appear automatically once the Google Business Profile is connected."}</p></div>}
    {reviewUrl && <div className="mt-8 text-center"><a href={reviewUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-ink/20 px-6 py-3 text-sm font-bold hover:bg-ink hover:text-white">{m.reviews.cta}<ArrowUpRight size={17} /></a></div>}
  </div></section>;
}