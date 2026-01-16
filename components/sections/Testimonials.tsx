import { TESTIMONIALS } from '@/lib/constants';
import { SectionTitle } from './About';

interface TestimonialCardProps {
  text: string;
  author: string;
  role: string;
}

function TestimonialCard({ text, author, role }: TestimonialCardProps) {
  return (
    <div className="h-full bg-white p-8 sm:p-10 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-4 relative border-2 border-gray-200 hover:border-yellow-500 flex flex-col justify-between">
      <div className="absolute top-4 sm:top-6 right-6 sm:right-8 text-6xl sm:text-7xl text-yellow-600 opacity-10 font-serif leading-none">
        "
      </div>
      <p className="italic mb-6 sm:mb-8 relative z-10 text-gray-700 text-sm sm:text-base leading-relaxed">{text}</p>
      <div className="mt-6 sm:mt-8 border-t-2 border-gray-200 pt-6 sm:pt-8">
        <p className="font-bold text-red-800 text-base sm:text-lg">{author}</p>
        <p className="text-gray-600 text-sm">{role}</p>
      </div>
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-amber-50/40 via-white to-white">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          title="What Parents & Students Say"
          subtitle="Hear from our Baraka Academy family"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 lg:gap-12 auto-rows-fr">
          {TESTIMONIALS.map((testimonial) => (
            <TestimonialCard
              key={testimonial.id}
              text={testimonial.text}
              author={testimonial.author}
              role={testimonial.role}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
