export default function Button({ children, as: Comp = 'button', to, variant = 'primary', className = '', ...rest }) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors';
  const variants = {
    primary: 'bg-primary text-white hover:bg-primary/90',
    ghost: 'border border-line bg-surface text-ink hover:border-primary',
    outline: 'border-2 border-ink text-ink hover:bg-ink hover:text-white',
    onDark: 'border border-white/80 bg-transparent text-white hover:bg-white hover:text-primary',
  };
  const props = Comp === 'button' ? { type: 'button', ...rest } : { to, ...rest };
  return (
    <Comp className={`${base} ${variants[variant] ?? variants.primary} ${className}`} {...props}>
      {children}
    </Comp>
  );
}
