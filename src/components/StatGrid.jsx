export default function StatGrid({ items = [], columns = 'grid-cols-2 md:grid-cols-4' }) {
  return (
    <div className={`grid gap-4 rounded-2xl bg-primary p-8 text-white ${columns}`}>
      {items.map((item, i) => (
        <div key={i} className="text-center">
          <p className="text-2xl font-bold md:text-3xl">{item.value}</p>
          <p className="mt-2 text-xs font-medium uppercase tracking-wider text-white/75">{item.label}</p>
        </div>
      ))}
    </div>
  );
}
