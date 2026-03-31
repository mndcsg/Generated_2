export default function ProcessSteps({ steps = [], dark = false }) {
  const card = dark
    ? 'border border-white/30 bg-white/10 text-white'
    : 'border border-primary/30 bg-primary/5 text-ink';
  const num = dark ? 'bg-white text-primary' : 'bg-primary text-white';
  const desc = dark ? 'text-white/80' : 'text-muted';
  return (
    <div className="flex flex-col gap-6 md:flex-row md:flex-wrap md:justify-center">
      {steps.map((s, i) => (
        <div
          key={i}
          className={`flex flex-1 flex-col items-center rounded-2xl px-6 py-8 text-center md:min-w-[140px] md:max-w-[200px] ${card}`}
        >
          <span className={`flex h-12 w-12 items-center justify-center rounded-full text-sm font-bold ${num}`}>{i + 1}</span>
          <h4 className={`mt-4 text-sm font-semibold ${dark ? 'text-white' : 'text-ink'}`}>{s.title}</h4>
          <p className={`mt-2 text-xs ${desc}`}>{s.body}</p>
        </div>
      ))}
    </div>
  );
}
