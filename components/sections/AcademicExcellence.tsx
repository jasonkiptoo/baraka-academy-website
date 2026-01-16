import { ACADEMIC_FEATURES } from '@/lib/constants';
import { SectionTitle } from './About';

interface FeatureBoxProps {
  icon: string;
  title: string;
  description: string;
}

function FeatureBox({ icon, title, description }: FeatureBoxProps) {
  return (
    <div className="h-full bg-gradient-to-br from-red-800 to-red-900 text-white p-8 sm:p-10 rounded-2xl text-center transition-all duration-300 hover:-translate-y-4 hover:shadow-2xl shadow-xl shadow-red-900/40 border border-red-700 hover:border-red-500 flex flex-col justify-center">
      <div className="mb-4 inline-flex justify-center">
        <span className="text-4xl sm:text-5xl">{icon}</span>
      </div>
      <h3 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6">
        {title}
      </h3>
      <p className="text-white/95 leading-relaxed text-sm sm:text-base">{description}</p>
    </div>
  );
}

export default function AcademicExcellence() {
  return (
    <section id="academics" className="py-20 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white via-amber-50/40 to-amber-50/20">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          title="Academic Excellence"
          subtitle="A robust CBC curriculum delivered by qualified, passionate teachers"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 auto-rows-fr">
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
