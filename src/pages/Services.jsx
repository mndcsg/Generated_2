import HeroSection from '../components/HeroSection.jsx';
import SectionEyebrowHeading from '../components/SectionEyebrowHeading.jsx';
import StatGrid from '../components/StatGrid.jsx';
import ServiceShowcaseCard from '../components/ServiceShowcaseCard.jsx';
import ProcessSteps from '../components/ProcessSteps.jsx';
import CtaStrip from '../components/CtaStrip.jsx';
import { publicImage } from '../utils/publicImage.js';

export default function Services() {
  return (
    <div className="space-y-section">
      <StatGrid
        items={[
          { value: '1.2M+', label: 'Relaciones PF' },
          { value: '8,500+', label: 'Clientes PM' },
          { value: '28', label: 'Presencia estatal' },
          { value: '18', label: 'Años regulados' },
        ]}
      />
      <HeroSection
        eyebrow="Visión 360"
        title="Servicios bajo"
        highlight="un mismo estándar"
        description="Integramos personas y empresas con procesos paralelos pero control de riesgo homogéneo."
        imageSrc={publicImage('4a5a9a217fe8cdb7252bf2245b444fd9.jpg')}
        imageAlt="Servicios financieros"
      />
      <SectionEyebrowHeading eyebrow="Verticales" title="Dos motores de negocio" />
      <div className="grid gap-8 md:grid-cols-2">
        <ServiceShowcaseCard
          imageSrc={publicImage('11e3e03254eb0a4ba1b631e6522f84ef.jpg')}
          kicker="Personas"
          title="Crédito al consumidor y patrimonio"
          description="Escenarios cotidianos con evaluación proporcional y acompañamiento humano."
          to="/personal-loan"
          linkLabel="Ir a personas"
        />
        <ServiceShowcaseCard
          imageSrc={publicImage('c8d1237988527934727a1b29be7a6235.jpg')}
          kicker="Empresas"
          title="Estructuras para crecer"
          description="Capital de giro, proyectos y proveeduría con reporting claro."
          to="/business-loan"
          linkLabel="Ir a empresas"
        />
      </div>
      <SectionEyebrowHeading eyebrow="Proceso" title="Etapas visibles" />
      <ProcessSteps
        steps={[
          { title: 'Entendimiento', body: 'Alineamos meta y restricciones reales.' },
          { title: 'Documentación', body: 'Lista corta y revisión asistida.' },
          { title: 'Análisis', body: 'Modelos cuantitativos + juicio experto.' },
          { title: 'Propuesta', body: 'Condiciones legibles y comparables.' },
          { title: 'Entrega', body: 'Dispersión según contrato firmado.' },
        ]}
      />
      <CtaStrip title="Hablemos de tu caso" description="Te orientamos sin compromiso inicial." />
    </div>
  );
}
