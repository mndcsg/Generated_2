export default function SectionEyebrowHeading({ eyebrow, title, subtitle, dark = false }) {
  return (
    <div className="mb-10 max-w-3xl">
      {eyebrow && (
        <p
          className={`mb-2 text-xs font-semibold uppercase tracking-[0.2em] ${dark ? 'text-white/80' : 'text-primary'}`}
        >
          {eyebrow}
        </p>
      )}
      {title && (
        <h2 className={`text-3xl font-bold leading-tight md:text-4xl ${dark ? 'text-white' : 'text-ink'}`}>{title}</h2>
      )}
      {subtitle && (
        <p className={`mt-4 text-base leading-relaxed ${dark ? 'text-white/80' : 'text-muted'}`}>{subtitle}</p>
      )}
    </div>
  );
}
