import HeroSection from '../components/HeroSection.jsx';
import SectionEyebrowHeading from '../components/SectionEyebrowHeading.jsx';
import FeatureGlassCard from '../components/FeatureGlassCard.jsx';
import ProcessSteps from '../components/ProcessSteps.jsx';
import RiskDisclaimerCallout from '../components/RiskDisclaimerCallout.jsx';
import CtaStrip from '../components/CtaStrip.jsx';
import { publicImage } from '../utils/publicImage.js';

const lines = [
  { t: 'Hogar', d: 'Remodelación y equipamiento con plazos acordes.' },
  { t: 'Auto', d: 'Esquemas para compra o cambio de unidad.' },
  { t: 'Estudios', d: 'Colegiaturas sin descuidar otros planes.' },
  { t: 'Salud', d: 'Gastos médicos con calendario claro.' },
  { t: 'Negocio propio', d: 'Microcapital para operadores verificados.' },
  { t: 'Consumo', d: 'Eventos y bienes con disciplina de pago.' },
];

export default function PersonalLoan() {
  return (
    <div className="space-y-section">
      <HeroSection
        eyebrow="Personas físicas"
        title="Crédito personal"
        highlight="ordenado y explicado"
        description="Aterrizamos montos y plazos a tu capacidad para evitar sobreesfuerzos."
        imageSrc={publicImage('11e3e03254eb0a4ba1b631e6522f84ef.jpg')}
        imageAlt="Planificación"
      />
      <SectionEyebrowHeading eyebrow="Catálogo" title="Usos frecuentes" />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {lines.map((x, i) => (
          <FeatureGlassCard key={x.t} tone={i % 2 ? 'mint' : 'lavender'} title={x.t} description={x.d} />
        ))}
      </div>
      <SectionEyebrowHeading eyebrow="Valor" title="Por qué elegirnos" />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <FeatureGlassCard tone="lavender" title="Respuesta ágil" description="Menos idas y venidas en trámite." />
        <FeatureGlassCard tone="mint" title="Checklist corto" description="Solo lo indispensable en papel." />
        <FeatureGlassCard tone="lavender" title="Esquemas de pago" description="Ajuste a ingresos variables." />
        <FeatureGlassCard tone="mint" title="Persona de contacto" description="Mismo asesor de punta a punta." />
      </div>
      <SectionEyebrowHeading eyebrow="Ruta" title="Pasos de solicitud" />
      <ProcessSteps
        steps={[
          { title: 'Diagnóstico', body: 'Objetivo y capacidad alineados.' },
          { title: 'Carga', body: 'Documentos con guía paso a paso.' },
          { title: 'Evaluación', body: 'Modelo + revisión humana.' },
          { title: 'Dispersión', body: 'Entrega tras firma electrónica o física.' },
        ]}
      />
      <RiskDisclaimerCallout>
        El crédito obliga a pagar en tiempo y forma; dimensiona el compromiso con realismo y consulta dudas antes de firmar.
      </RiskDisclaimerCallout>
      <CtaStrip title="¿Quieres números preliminares?" description="Agenda una llamada breve con un analista." />
    </div>
  );
}
