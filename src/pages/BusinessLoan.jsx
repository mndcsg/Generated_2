import { Link } from 'react-router-dom';
import HeroSection from '../components/HeroSection.jsx';
import SectionEyebrowHeading from '../components/SectionEyebrowHeading.jsx';
import StatGrid from '../components/StatGrid.jsx';
import RiskDisclaimerCallout from '../components/RiskDisclaimerCallout.jsx';
import CtaStrip from '../components/CtaStrip.jsx';
import Button from '../components/Button.jsx';
import { publicImage } from '../utils/publicImage.js';

const solutions = [
  { t: 'Capital de giro', d: 'Liquidez diaria sin frenar operación.', chips: ['Corto', 'Revolvente'] },
  { t: 'Activos', d: 'Equipos e infraestructura productiva.', chips: ['Mediano plazo'] },
  { t: 'Proveeduría', d: 'Apoyo a cadena con documentos de respaldo.', chips: ['Factura', 'PO'] },
  { t: 'Tech', d: 'Startups con garantías alternativas.', chips: ['PI', 'Venture'] },
  { t: 'Comercio global', d: 'Import/export con cobertura medida.', chips: ['FX'] },
  { t: 'Sostenible', d: 'Proyectos con impacto ambiental positivo.', chips: ['Verde'] },
];

export default function BusinessLoan() {
  return (
    <div className="space-y-section">
      <HeroSection
        eyebrow="Empresas"
        title="Financiamiento"
        highlight="alineado a tu ciclo"
        description="Diseñamos covenants y calendarios que respetan estacionalidad sectorial."
        imageSrc={publicImage('c8d1237988527934727a1b29be7a6235.jpg')}
        imageAlt="Negocios"
      >
        <Button as={Link} to="/services" variant="outline">
          Volver al panorama
        </Button>
      </HeroSection>
      <StatGrid
        items={[
          { value: '8,500+', label: 'Empresas' },
          { value: '32', label: 'Estados' },
          { value: '96%', label: 'Satisfacción' },
          { value: 'AAA', label: 'Rating ref.' },
        ]}
      />
      <SectionEyebrowHeading eyebrow="Líneas" title="Seis soluciones típicas" />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {solutions.map((s) => (
          <article key={s.t} className="rounded-2xl border border-line bg-surface p-6 shadow-sm">
            <h3 className="text-lg font-bold text-ink">{s.t}</h3>
            <p className="mt-2 text-sm text-muted">{s.d}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {s.chips.map((c) => (
                <span key={c} className="rounded-full bg-lavender px-2 py-0.5 text-[0.65rem] font-medium text-ink">
                  {c}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
      <section className="grid gap-8 rounded-2xl bg-mint/30 p-8 lg:grid-cols-2 lg:items-center">
        <div>
          <h2 className="text-2xl font-bold text-ink">Consultores de negocio</h2>
          <p className="mt-3 text-muted">
            Entienden estados, flujo y riesgos sectoriales antes de proponer estructura.
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-muted">
            <li>Diagnóstico conjunto con dirección.</li>
            <li>Equipo fijo post-colocación.</li>
            <li>Calendarios negociables.</li>
          </ul>
        </div>
        <img
          src={publicImage('7bc9badaed3264ac03735df9cd612863.jpg')}
          alt="Reunión"
          className="h-56 w-full rounded-2xl object-cover lg:h-72"
        />
      </section>
      <RiskDisclaimerCallout>
        Los ciclos económicos afectan cobertura de deuda; dimensiona el ticket al flujo libre y destina el recurso al fin declarado.
      </RiskDisclaimerCallout>
      <CtaStrip title="Agenda revisión empresarial" description="Cuéntanos sector, ticket tentativo y plazo deseado." />
    </div>
  );
}
