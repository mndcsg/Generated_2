export default function TeamMemberCard({ name, role, bio, tags = [] }) {
  return (
    <article className="rounded-2xl border border-line bg-surface p-6 shadow-sm">
      <h3 className="text-lg font-bold text-ink">{name}</h3>
      <p className="text-sm font-medium text-primary">{role}</p>
      <p className="mt-3 text-sm text-muted">{bio}</p>
      {tags.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {tags.map((t) => (
            <span key={t} className="rounded-full bg-lavender px-3 py-1 text-xs font-medium text-ink">
              {t}
            </span>
          ))}
        </div>
      )}
    </article>
  );
}
