import { TESTIMONIALS } from '@/lib/constants';
import { SectionTitle } from './About';

interface TestimonialCardProps {
  text: string;
  author: string;
  role: string;
}

function TestimonialCard({ text, author, role }: TestimonialCardProps) {
  return (
    <div className="bg-white p-8 rounded-3xl shadow-lg transition-all duration-300 hover:shadow-2xl hover:-translate-y-1.5 relative">
      <div className="text-8xl text-yellow-600 opacity-20 absolute top-4 left-6 font-serif">
        "
      </div>
      <p className="italic mb-6 relative z-10 text-gray-700">{text}</p>
      <p className="font-bold text-red-800 text-lg">{author}</p>
      <p className="text-gray-600 text-sm">{role}</p>
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 px-4 lg:px-8 max-w-7xl mx-auto">
      <SectionTitle
        title="What Parents & Students Say"
        subtitle="Hear from our Baraka Academy family"
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {TESTIMONIALS.map((testimonial) => (
          <TestimonialCard
            key={testimonial.id}
            text={testimonial.text}
            author={testimonial.author}
            role={testimonial.role}
          />
        ))}
      </div>
    </section>
  );
}
