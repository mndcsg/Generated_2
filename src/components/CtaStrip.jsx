export default function CtaStrip({ title, description, actions }) {
  return (
    <section className="my-section rounded-2xl bg-primary px-6 py-14 text-center text-white">
      {title && <h2 className="text-2xl font-bold md:text-3xl">{title}</h2>}
      {description && <p className="mx-auto mt-4 max-w-xl text-white/85">{description}</p>}
      {actions && <div className="mt-8 flex flex-wrap justify-center gap-4">{actions}</div>}
    </section>
  );
}
