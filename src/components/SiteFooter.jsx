export default function SiteFooter() {
  return (
    <footer className="mt-section border-t border-line bg-surface px-gutter py-12">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="text-sm font-semibold text-ink">J&amp;J Beyond, SOFOM, E.N.R.</p>
          <p className="mt-3 max-w-sm text-sm text-muted">
            Av. Gómez Morin 955, int. 403, Fracc. Punto Central, C.P. 66279, San Pedro Garza García, Nuevo León.
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">Servicios</p>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            <li>
              <a className="hover:text-ink" href="#/services">
                Panorama
              </a>
            </li>
            <li>
              <a className="hover:text-ink" href="#/personal-loan">
                Personas
              </a>
            </li>
            <li>
              <a className="hover:text-ink" href="#/business-loan">
                Empresas
              </a>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">Legal</p>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            <li>
              <a href="#/" className="hover:text-ink">
                Privacidad
              </a>
            </li>
            <li>
              <a href="#/" className="hover:text-ink">
                Términos
              </a>
            </li>
            <li>
              <a href="#/" className="hover:text-ink">
                Riesgos
              </a>
            </li>
          </ul>
        </div>
      </div>
      <p className="mx-auto mt-10 max-w-6xl text-center text-xs text-muted">
        © 2026 J&amp;J Beyond, S.A. de C.V., SOFOM, E.N.R. El contenido es informativo y no constituye asesoría personalizada.
      </p>
    </footer>
  );
}
