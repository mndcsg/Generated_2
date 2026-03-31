import { NavLink } from 'react-router-dom';

const links = [
  { to: '/', label: 'Inicio' },
  { to: '/services', label: 'Servicios' },
  { to: '/technology', label: 'Tecnología' },
  { to: '/team', label: 'Equipo' },
  { to: '/knowledge', label: 'Educación' },
  { to: '/responsibility', label: 'Responsabilidad' },
  { to: '/personal-loan', label: 'Crédito PF' },
  { to: '/business-loan', label: 'Crédito PM' },
];

export default function SiteHeader() {
  return (
    <header className="border-b border-line bg-surface">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-gutter py-5">
        <span className="text-lg font-semibold text-ink">J&amp;J Beyond</span>
        <nav className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-muted">
          {links.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `transition-colors hover:text-primary ${isActive ? 'text-ink underline decoration-2 underline-offset-8' : ''}`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
