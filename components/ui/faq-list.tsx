type Item = { question: string; answer: string };

export function FaqList({ items }: { items: Item[] }) {
  return (
    <div className="faq border-t border-line">
      {items.map((item) => (
        <details
          key={item.question}
          className="group border-b border-line transition-colors hover:border-champagne"
        >
          <summary className="flex items-center justify-between gap-6 py-6 font-display text-[1.55rem] leading-snug font-semibold text-ink transition-colors group-open:text-brand md:text-[1.8rem]">
            <span>{item.question}</span>
            <span className="faq-mark" aria-hidden="true" />
          </summary>
          <p className="measure pr-8 pb-7 text-muted">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
