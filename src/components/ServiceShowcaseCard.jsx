import TextLink from './TextLink.jsx';

export default function ServiceShowcaseCard({ imageSrc, imageAlt, kicker, title, description, to, linkLabel }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-sm">
      <div className="h-48 overflow-hidden bg-lavender">
        {imageSrc ? (
          <img src={imageSrc} alt={imageAlt || ''} className="h-full w-full object-cover" />
        ) : null}
      </div>
      <div className="flex flex-1 flex-col p-6">
        {kicker && <p className="text-xs font-semibold uppercase tracking-widest text-primary">{kicker}</p>}
        <h3 className="mt-2 text-xl font-bold text-ink">{title}</h3>
        {description && <p className="mt-3 flex-1 text-sm text-muted">{description}</p>}
        {to && linkLabel && (
          <div className="mt-4">
            <TextLink to={to}>{linkLabel}</TextLink>
          </div>
        )}
      </div>
    </article>
  );
}
