import Card from '@/components/common/Card';
import { BENEFITS } from '@/lib/constants';
import { SectionTitle } from './About';

export default function WhyChoose() {
  return (
    <section className="py-24 px-4 lg:px-8 bg-amber-50">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          title="Why Choose Baraka Academy"
          subtitle="What sets us apart as Baringo County's premier primary school"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {BENEFITS.map((benefit) => (
            <div key={benefit.id} className="text-center p-6 transition-all duration-300 hover:scale-105">
              <div className="text-6xl mb-4">{benefit.icon}</div>
              <h3 className="text-red-800 font-bold text-2xl mb-2">{benefit.title}</h3>
              <p className="text-gray-700">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
