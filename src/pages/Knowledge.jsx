import HeroSection from '../components/HeroSection.jsx';
import KnowledgeArticleCard from '../components/KnowledgeArticleCard.jsx';
import SidebarTagsAndCallout from '../components/SidebarTagsAndCallout.jsx';
import { publicImage } from '../utils/publicImage.js';

const articles = [
  {
    meta: '20 nov 2025 · 5 min',
    title: 'Cómo se construye tu reputación crediticia',
    excerpt: 'Factores que mueven el score y hábitos que lo fortalecen sin sorpresas.',
    tags: ['Crédito', 'Destacado'],
  },
  {
    meta: '15 nov 2025 · 7 min',
    title: 'Calendario típico de una solicitud',
    excerpt: 'Qué esperar entre la carga de datos y la respuesta formal del acreditante.',
    tags: ['Trámites', 'Destacado'],
  },
  {
    meta: '8 nov 2025 · 10 min',
    title: 'Mapa de fuentes para pymes',
    excerpt: 'Cuándo conviene banca, SOFOM u otros esquemas según etapa y ticket.',
    tags: ['Empresas'],
  },
];

export default function Knowledge() {
  return (
    <div className="space-y-section">
      <HeroSection
        eyebrow="Biblioteca"
        title="Educación financiera"
        highlight="en lenguaje sencillo"
        description="Textos breves para decidir con más contexto: crédito, ahorro y alertas de fraude."
        imageSrc={publicImage('3c74342e2976cf948748f6b27e27266f.jpg')}
        imageAlt="Estudio"
      />
      <SidebarTagsAndCallout
        tags={['Score', 'Presupuesto', 'Estafa', 'PYME', 'Deuda', 'Tasas', 'Buró']}
        noticeBody="Material divulgativo; para casos puntuales solicita asesoría formal con la institución."
      />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {articles.map((a) => (
          <KnowledgeArticleCard key={a.title} {...a} />
        ))}
      </div>
    </div>
  );
}
