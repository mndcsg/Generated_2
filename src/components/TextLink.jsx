import { Link } from 'react-router-dom';

export default function TextLink({ to, children, className = '' }) {
  return (
    <Link to={to} className={`inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline ${className}`}>
      {children}
      <span aria-hidden>→</span>
    </Link>
  );
}
