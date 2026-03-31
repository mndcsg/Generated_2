import HeroSection from '../components/HeroSection.jsx';
import SectionEyebrowHeading from '../components/SectionEyebrowHeading.jsx';
import FeatureGlassCard from '../components/FeatureGlassCard.jsx';
import { publicImage } from '../utils/publicImage.js';

export default function Technology() {
  return (
    <div className="space-y-section">
      <HeroSection
        eyebrow="Plataforma"
        title="Datos y automatización"
        highlight="al servicio del dictamen"
        description="Orquestamos señales internas y externas para acelerar sin relajar el control."
        imageSrc={publicImage('1f03f2d1bc172a00f1f8559a2a79038d.jpg')}
        imageAlt="Innovación"
      />
      <SectionEyebrowHeading eyebrow="Capas" title="Tres capacidades centrales" />
      <div className="grid gap-6 md:grid-cols-3">
        <FeatureGlassCard tone="lavender" title="Modelos de riesgo" description="Señales combinadas y explicabilidad para el analista." />
        <FeatureGlassCard tone="mint" title="Ciberseguridad" description="Cifrado, mínimos privilegios y monitoreo continuo." />
        <FeatureGlassCard tone="lavender" title="Flujos digitales" description="Menos retrabajo entre solicitud y comité." />
      </div>
    </div>
  );
}
