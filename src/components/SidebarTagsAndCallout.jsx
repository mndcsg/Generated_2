/**
 * En esta variante los temas van en franja horizontal (no sidebar fijo).
 */
export default function SidebarTagsAndCallout({ tags = [], noticeBody }) {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {tags.map((t) => (
          <span
            key={t}
            className="cursor-default rounded-full border border-line bg-surface px-3 py-1 text-xs font-medium text-muted"
          >
            {t}
          </span>
        ))}
      </div>
      {noticeBody && (
        <div className="rounded-2xl border border-primary/20 bg-lavender/50 p-4 text-sm text-muted">{noticeBody}</div>
      )}
    </div>
  );
}
