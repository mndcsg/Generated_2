import { Link } from 'react-router-dom';
import SectionEyebrowHeading from '../components/SectionEyebrowHeading.jsx';
import HeroSection from '../components/HeroSection.jsx';
import StatGrid from '../components/StatGrid.jsx';
import ServiceShowcaseCard from '../components/ServiceShowcaseCard.jsx';
import FeatureGlassCard from '../components/FeatureGlassCard.jsx';
import CtaStrip from '../components/CtaStrip.jsx';
import Button from '../components/Button.jsx';
import ProcessSteps from '../components/ProcessSteps.jsx';
import { publicImage } from '../utils/publicImage.js';

const heroImg = publicImage('home.jpg');

export default function Home() {
  return (
    <div className="space-y-section">
      <section className="-mx-gutter rounded-2xl bg-primary px-gutter py-14 text-white">
        <SectionEyebrowHeading dark eyebrow="Metodología" title="Explorar, ejecutar, mejorar" subtitle="Un ciclo visible para alinear expectativas con resultados." />
        <ProcessSteps
          dark
          steps={[
            { title: 'Explorar', body: 'Definimos necesidad y contexto con datos mínimos.' },
            { title: 'Ejecutar', body: 'Operamos con controles y comunicación frecuente.' },
            { title: 'Mejorar', body: 'Ajustamos con base en desempeño y feedback.' },
          ]}
        />
      </section>

      <HeroSection
        eyebrow="Identidad regional"
        title="Financiamiento con criterio"
        highlight="para familias y empresas"
        description="Respaldamos decisiones con experiencia acumulada, tecnología de soporte y cumplimiento normativo constante en México."
        imageSrc={heroImg}
        imageAlt="Ciudad y finanzas"
      >
        <Button as={Link} to="/services" variant="primary">
          Conocer servicios
        </Button>
      </HeroSection>

      <StatGrid
        items={[
          { value: '18', label: 'Años activos' },
          { value: '114k+', label: 'Usuarios atendidos' },
          { value: '475M+', label: 'Colocación acumulada' },
        ]}
        columns="grid-cols-3"
      />

      <section>
        <SectionEyebrowHeading eyebrow="Oferta" title="Dos familias de producto" subtitle="Misma rigurosidad, distintos perfiles." />
        <div className="grid gap-8 md:grid-cols-2">
          <ServiceShowcaseCard
            imageSrc={publicImage('11e3e03254eb0a4ba1b631e6522f84ef.jpg')}
            kicker="Personas"
            title="Líneas personales"
            description="Vivienda, salud, educación y consumo planificado con calendarios transparentes."
            to="/personal-loan"
            linkLabel="Detalle de crédito PF"
          />
          <ServiceShowcaseCard
            imageSrc={publicImage('c8d1237988527934727a1b29be7a6235.jpg')}
            kicker="Empresas"
            title="Líneas corporativas"
            description="Capital de trabajo, proyectos y cadena con seguimiento después del recurso."
            to="/business-loan"
            linkLabel="Detalle de crédito PM"
          />
        </div>
      </section>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <FeatureGlassCard tone="lavender" title="Cumplimiento" description="Marcos internos alineados a regulación vigente." />
        <FeatureGlassCard tone="mint" title="Talento mixto" description="Finanzas, legal y datos en un mismo equipo." />
        <FeatureGlassCard tone="lavender" title="Automatización prudente" description="Menos fricción sin sacrificar validaciones." />
        <FeatureGlassCard tone="mint" title="Claridad" description="Lenguaje directo en cada entrega." />
      </div>

      <CtaStrip
        title="¿Quieres aprender antes de solicitar?"
        description="Visita nuestro hub educativo con artículos breves y neutrales."
        actions={
          <Button as={Link} to="/knowledge" variant="onDark">
            Abrir educación financiera
          </Button>
        }
      />
    </div>
  );
}
