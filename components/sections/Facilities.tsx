import { FACILITIES } from '@/lib/constants';
import { SectionTitle } from './About';

interface FacilityCardProps {
  icon: string;
  title: string;
  description: string;
}

function FacilityCard({ icon, title, description }: FacilityCardProps) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-lg transition-all duration-300 hover:-translate-y-2.5 hover:shadow-2xl">
      <div className="h-48 bg-gradient-to-br from-red-800 to-gray-700 flex items-center justify-center text-6xl">
        {icon}
      </div>
      <div className="p-8">
        <h3 className="text-red-800 text-2xl font-bold mb-3">{title}</h3>
        <p className="text-gray-700 leading-relaxed">{description}</p>
      </div>
    </div>
  );
}

export default function Facilities() {
  return (
    <section id="facilities" className="py-24 px-4 lg:px-8 bg-amber-50">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          title="World-Class Facilities"
          subtitle="A safe, clean, and inspiring learning environment"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {FACILITIES.map((facility) => (
            <FacilityCard
              key={facility.id}
              icon={facility.icon}
              title={facility.title}
              description={facility.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
