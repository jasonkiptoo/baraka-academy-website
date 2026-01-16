import Card from '@/components/common/Card';
import { ABOUT_CARDS } from '@/lib/constants';

interface SectionTitleProps {
  title: string;
  subtitle: string;
}

export function SectionTitle({ title, subtitle }: SectionTitleProps) {
  return (
    <div className="text-center mb-12 sm:mb-16">
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-red-800 mb-3 sm:mb-4">{title}</h2>
      <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-2xl mx-auto px-4">{subtitle}</p>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white via-amber-50/30 to-white">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          title="About Baraka Academy"
          subtitle="Building a foundation of excellence, character, and faith in the heart of Baringo County"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 lg:gap-12">
          {ABOUT_CARDS.map((cardData) => (
            <div key={cardData.id} className="flex justify-center">
              <div className="w-full">
                <Card
                  icon={cardData.icon}
                  title={cardData.title}
                  description={cardData.description}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
