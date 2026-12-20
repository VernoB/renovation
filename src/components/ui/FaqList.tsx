export function FaqList({ items }: { items: { question: string; answer: string }[] }) {
  return <div className="divide-y divide-ink/10 border-y border-ink/10">
    {items.map((item, index) => {
      const questionId = `faq-question-${index}`;
      const answerId = `faq-answer-${index}`;
      return <details key={item.question} className="group py-5">
        <summary
          id={questionId}
          aria-controls={answerId}
          className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-2 text-left text-lg font-bold marker:hidden [&::-webkit-details-marker]:hidden"
        >
          <h3 className="text-lg font-bold">{item.question}</h3>
          <span aria-hidden="true" className="shrink-0 text-2xl font-normal text-copper transition-transform group-open:rotate-45">+</span>
        </summary>
        <div id={answerId} role="region" aria-labelledby={questionId}>
          <p className="max-w-3xl pb-2 pt-4 leading-8 text-ink/70">{item.answer}</p>
        </div>
      </details>;
    })}
  </div>;
}
