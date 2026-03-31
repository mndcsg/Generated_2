export default function KnowledgeArticleCard({ meta, title, excerpt, tags = [] }) {
  return (
    <article className="rounded-2xl border border-line bg-surface p-5 shadow-sm transition-shadow hover:shadow-md">
      <div className="mb-4 flex flex-wrap gap-2">
        {tags.map((t) => (
          <span key={t} className="rounded-full bg-mint px-2 py-0.5 text-[0.65rem] font-medium text-ink">
            {t}
          </span>
        ))}
      </div>
      {meta && <p className="text-xs text-muted">{meta}</p>}
      <h3 className="mt-2 text-lg font-semibold text-ink">{title}</h3>
      {excerpt && <p className="mt-2 text-sm text-muted">{excerpt}</p>}
    </article>
  );
}
