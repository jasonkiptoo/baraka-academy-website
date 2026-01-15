import Card from '@/components/common/Card';
import { ABOUT_CARDS } from '@/lib/constants';

interface SectionTitleProps {
  title: string;
  subtitle: string;
}

export function SectionTitle({ title, subtitle }: SectionTitleProps) {
  return (
    <div className="text-center mb-16">
      <h2 className="text-5xl font-bold text-red-800 mb-4">{title}</h2>
      <p className="text-xl text-gray-600 max-w-2xl mx-auto">{subtitle}</p>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="py-24 px-4 lg:px-8 max-w-7xl mx-auto">
      <SectionTitle
        title="About Baraka Academy"
        subtitle="Building a foundation of excellence, character, and faith in the heart of Baringo County"
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {ABOUT_CARDS.map((cardData) => (
          <Card
            key={cardData.id}
            icon={cardData.icon}
            title={cardData.title}
            description={cardData.description}
          />
        ))}
      </div>
    </section>
  );
}
