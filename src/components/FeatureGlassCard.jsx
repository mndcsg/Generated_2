export default function FeatureGlassCard({ title, description, tone = 'lavender' }) {
  const bg = tone === 'mint' ? 'bg-mint' : 'bg-lavender';
  return (
    <div className={`rounded-2xl ${bg} p-6 ring-1 ring-line`}>
      <h4 className="text-sm font-semibold text-ink">{title}</h4>
      {description && <p className="mt-2 text-sm text-muted">{description}</p>}
    </div>
  );
}
