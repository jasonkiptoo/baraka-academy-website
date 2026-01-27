import Card from '@/components/common/Card';
import { ABOUT_CARDS } from '@/lib/constants';

interface SectionTitleProps {
  title: string;
  subtitle: string;
}

export function SectionTitle({ title, subtitle }: SectionTitleProps) {
  return (
    <div className="text-center mb-14 sm:mb-20">
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-red-800">
        {title}
      </h2>

      {/* Accent divider */}
      <div className="mt-4 flex justify-center">
        <span className="h-1 w-20 rounded-full bg-amber-500"></span>
      </div>

      <p className="mt-6 text-base sm:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto px-4 leading-relaxed">
        {subtitle}
      </p>
    </div>
  );
}

export default function About() {
  return (
    <section
      id="about"
      className="relative w-full py-20 sm:py-28 bg-gradient-to-b from-white via-amber-50/40 to-white"
    >
      {/* Centered content container */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="About Baraka Academy"
          subtitle="Building a foundation of excellence, character, and faith in the heart of Baringo County"
        />

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 place-items-center">
          {ABOUT_CARDS.map((cardData) => (
            <div
              key={cardData.id}
              className="w-full max-w-sm"
            >
              <Card
                icon={cardData.icon}
                title={cardData.title}
                description={cardData.description}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
