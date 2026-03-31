export default function BlockquoteStatement({ quote, name, role }) {
  return (
    <figure className="mx-auto max-w-3xl rounded-2xl bg-lavender px-8 py-10 text-center">
      <blockquote className="text-lg font-medium leading-relaxed text-ink md:text-xl">&ldquo;{quote}&rdquo;</blockquote>
      <figcaption className="mt-6">
        <p className="font-semibold text-primary">{name}</p>
        {role && <p className="text-sm text-muted">{role}</p>}
      </figcaption>
    </figure>
  );
}
