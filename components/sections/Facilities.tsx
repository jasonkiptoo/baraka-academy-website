import { FACILITIES } from '@/lib/constants';
import { SectionTitle } from './About';

interface FacilityCardProps {
  icon: string;
  title: string;
  description: string;
}

function FacilityCard({ icon, title, description }: FacilityCardProps) {
  return (
    <div className="h-full bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-4 border border-gray-200 hover:border-red-200 flex flex-col">
      <div className="h-40 sm:h-48 lg:h-56 bg-gradient-to-br from-red-800 via-red-700 to-red-900 flex items-center justify-center text-5xl sm:text-6xl lg:text-7xl hover:scale-110 transition-transform duration-300">
        {icon}
      </div>
      <div className="p-6 sm:p-8 lg:p-10 flex-1 flex flex-col justify-center">
        <h3 className="text-red-800 text-lg sm:text-xl lg:text-2xl font-bold mb-3 sm:mb-4">{title}</h3>
        <p className="text-gray-700 text-sm sm:text-base leading-relaxed">{description}</p>
      </div>
    </div>
  );
}

export default function Facilities() {
  return (
    <section id="facilities" className="py-20 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white via-amber-50/30 to-white">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          title="World-Class Facilities"
          subtitle="A safe, clean, and inspiring learning environment"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 lg:gap-12 auto-rows-fr">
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
