export default function ESGPillarGrid({ pillars = [] }) {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {pillars.map((p) => (
        <div key={p.letter} className="rounded-2xl border border-line bg-surface p-6 shadow-sm">
          <span className="text-4xl font-bold text-primary/40">{p.letter}</span>
          <h3 className="mt-2 text-base font-semibold text-ink">{p.title}</h3>
          <ul className="mt-4 space-y-2 text-sm text-muted">
            {p.items.map((item) => (
              <li key={item} className="flex gap-2">
                <span className="text-primary">•</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
