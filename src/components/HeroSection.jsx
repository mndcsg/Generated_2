/**
 * Layout centrado: titular arriba, imagen ancha abajo (contrasta con Generated_1).
 */
export default function HeroSection({ eyebrow, title, highlight, description, imageSrc, imageAlt = '', children }) {
  return (
    <section className="mb-section">
      <div className="mx-auto max-w-4xl text-center">
        {eyebrow && <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">{eyebrow}</p>}
        <h1 className="mt-4 text-4xl font-bold leading-tight text-ink md:text-5xl">
          {title}
          {highlight && (
            <>
              <br />
              <span className="text-primary">{highlight}</span>
            </>
          )}
        </h1>
        {description && <p className="mx-auto mt-6 max-w-2xl text-muted">{description}</p>}
        {children && <div className="mt-8 flex flex-wrap justify-center gap-4">{children}</div>}
      </div>
      <div className="mt-12 overflow-hidden rounded-2xl shadow-sm ring-1 ring-line">
        {imageSrc ? (
          <img src={imageSrc} alt={imageAlt} className="h-64 w-full object-cover object-center md:h-80" />
        ) : (
          <div className="h-64 bg-lavender md:h-80" />
        )}
      </div>
    </section>
  );
}
