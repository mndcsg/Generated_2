import HeroSection from '../components/HeroSection.jsx';
import SectionEyebrowHeading from '../components/SectionEyebrowHeading.jsx';
import TeamMemberCard from '../components/TeamMemberCard.jsx';
import BlockquoteStatement from '../components/BlockquoteStatement.jsx';
import FeatureGlassCard from '../components/FeatureGlassCard.jsx';
import { publicImage } from '../utils/publicImage.js';

export default function Team() {
  return (
    <div className="space-y-section">
      <HeroSection
        eyebrow="Gente"
        title="Liderazgo cercano"
        highlight="con visión de largo plazo"
        description="Integramos experiencia en mercados formales y cultura de cumplimiento compartida."
        imageSrc={publicImage('2e2365f89c29fea2b126dc07e5688017.jpg')}
        imageAlt="Equipo"
      />
      <SectionEyebrowHeading eyebrow="Directivos" title="Quienes encabezan" />
      <div className="grid gap-6 md:grid-cols-2">
        <TeamMemberCard
          name="Jorge Luis Leal Cárcamo"
          role="Administrador único"
          bio="Ha impulsado colocación empresarial y gobierno corporativo alineado a supervisores."
          tags={['Estrategia', 'Crédito', 'Gobierno']}
        />
        <TeamMemberCard
          name="Jorge Luis Leal Cárcamo"
          role="Representante legal"
          bio="Enfocado en activos, riesgo operativo y relación con contrapartes."
          tags={['Legal', 'Activos', 'Alianzas']}
        />
      </div>
      <BlockquoteStatement
        quote="La confianza se gaña con hechos repetidos: transparencia, norma y empatía con quien confía en nosotros."
        name="Jorge Luis Leal Cárcamo"
        role="Administrador único y representante legal"
      />
      <SectionEyebrowHeading eyebrow="Cultura" title="Principios compartidos" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <FeatureGlassCard tone="mint" title="Honestidad" description="Decimos lo esencial sin adornos." />
        <FeatureGlassCard tone="lavender" title="Rigor" description="Estándares altos en cada dictamen." />
        <FeatureGlassCard tone="mint" title="Trabajo conjunto" description="Menos silos, más resultados." />
        <FeatureGlassCard tone="lavender" title="Impacto" description="Compromiso con clientes y comunidad." />
      </div>
    </div>
  );
}
