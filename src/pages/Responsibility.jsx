import HeroSection from '../components/HeroSection.jsx';
import SectionEyebrowHeading from '../components/SectionEyebrowHeading.jsx';
import StatGrid from '../components/StatGrid.jsx';
import ServiceShowcaseCard from '../components/ServiceShowcaseCard.jsx';
import ESGPillarGrid from '../components/ESGPillarGrid.jsx';
import { publicImage } from '../utils/publicImage.js';

const pillars = [
  {
    letter: 'A',
    title: 'Ambiente',
    items: ['Líneas verdes priorizadas', 'Huella contenida', 'Oficinas eficientes'],
  },
  {
    letter: 'S',
    title: 'Sociedad',
    items: ['Becas', 'Inclusión financiera', 'Derechos laborales'],
  },
  {
    letter: 'G',
    title: 'Gobierno',
    items: ['Normativa', 'Transparencia', 'Comités independientes'],
  },
];

export default function Responsibility() {
  return (
    <div className="space-y-section">
      <HeroSection
        eyebrow="México"
        title="Compromiso social"
        highlight="con métricas públicas"
        description="Vinculamos colocación con programas educativos, equidad e iniciativas ambientales."
        imageSrc={publicImage('071f5242e223794ab126c976563d8a44.jpg')}
        imageAlt="Comunidad"
      />
      <StatGrid
        items={[
          { value: '$80M+', label: 'Inversión social' },
          { value: '1M+', label: 'Beneficiarios' },
          { value: '15k t', label: 'CO₂ compensado' },
          { value: '2,000+', label: 'Proyectos locales' },
        ]}
      />
      <SectionEyebrowHeading eyebrow="Programas" title="Líneas de acción" />
      <div className="grid gap-8 md:grid-cols-2">
        <ServiceShowcaseCard
          imageSrc={publicImage('ff89136e3ea609ed007953d90c60afe1.jpg')}
          kicker="Educación"
          title="Apoyo escolar integral"
          description="Becas, tutorías y prácticas para romper brechas de acceso."
        />
        <ServiceShowcaseCard
          imageSrc={publicImage('c8d1237988527934727a1b29be7a6235.jpg')}
          kicker="Inclusión"
          title="Formalización financiera"
          description="Capacitación y productos accesibles en comunidades alejadas."
        />
      </div>
      <SectionEyebrowHeading eyebrow="ESG" title="Compromisos ESG" />
      <ESGPillarGrid pillars={pillars} />
    </div>
  );
}
