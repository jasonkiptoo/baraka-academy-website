import { ACADEMIC_FEATURES } from '@/lib/constants';
import { SectionTitle } from './About';

interface FeatureBoxProps {
  icon: string;
  title: string;
  description: string;
}

function FeatureBox({ icon, title, description }: FeatureBoxProps) {
  return (
    <div className="bg-gradient-to-br from-red-800 to-red-900 text-white p-8 rounded-3xl text-center transition-all duration-300 hover:-translate-y-2.5 hover:shadow-2xl relative overflow-hidden group">
      <div className="absolute inset-0 bg-radial-gradient opacity-0 group-hover:opacity-10 transition-opacity duration-500"></div>
      <h3 className="text-2xl font-bold mb-4 relative z-10">{icon} {title}</h3>
      <p className="text-white/95 leading-relaxed relative z-10">{description}</p>
    </div>
  );
}

export default function AcademicExcellence() {
  return (
    <section id="academics" className="py-24 px-4 lg:px-8 bg-amber-50">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          title="Academic Excellence"
          subtitle="A robust CBC curriculum delivered by qualified, passionate teachers"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {ACADEMIC_FEATURES.map((feature) => (
            <FeatureBox
              key={feature.id}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
