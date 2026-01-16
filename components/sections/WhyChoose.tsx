import Card from '@/components/common/Card';
import { BENEFITS } from '@/lib/constants';
import { SectionTitle } from './About';

export default function WhyChoose() {
  return (
    <section className="py-20 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-amber-50/40 via-white to-white">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          title="Why Choose Baraka Academy"
          subtitle="What sets us apart as Baringo County's premier primary school"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 lg:gap-12">
          {BENEFITS.map((benefit) => (
            <div
              key={benefit.id}
              className="text-center p-8 sm:p-10 rounded-2xl bg-gradient-to-br from-white to-gray-50 border-2 border-gray-200 transition-all duration-300 hover:shadow-2xl hover:-translate-y-4 hover:border-red-200 hover:bg-gradient-to-br hover:from-white hover:to-red-50"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br from-red-50 to-amber-50 text-5xl sm:text-6xl mb-6">
                {benefit.icon}
              </div>
              <h3 className="text-red-800 font-bold text-lg sm:text-xl lg:text-2xl mb-3 sm:mb-4">
                {benefit.title}
              </h3>
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
