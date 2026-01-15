import { SectionTitle } from './About';

export default function CTA() {
  return (
    <section
      id="enroll"
      className="py-24 px-4 lg:px-8 bg-gradient-to-r from-red-800 to-gray-700 text-white text-center relative overflow-hidden"
    >
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 1200 600%22%3E%3Ccircle cx=%22100%22 cy=%22100%22 r=%22150%22 fill=%22white%22 opacity=%220.05%22/%3E%3Ccircle cx=%221000%22 cy=%22400%22 r=%22200%22 fill=%22white%22 opacity=%220.05%22/%3E%3Ccircle cx=%22600%22 cy=%22300%22 r=%22100%22 fill=%22white%22 opacity=%220.05%22/%3E%3C/svg%3E")',
        }}
      ></div>

      <div className="max-w-3xl mx-auto relative z-10">
        <h2 className="text-5xl font-bold mb-6">Give Your Child the Gift of Excellence</h2>
        <p className="text-xl mb-10 opacity-95">
          Join Baraka Academy and watch your child soar high. Admissions are now open for the new
          academic year.
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <a
            href="#contact"
            className="px-12 py-4 bg-yellow-600 text-red-800 rounded-full font-bold text-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
          >
            Enroll Now
          </a>
          <a
            href="#contact"
            className="px-12 py-4 bg-white/15 text-white border-2 border-white backdrop-blur-lg rounded-full font-bold text-lg transition-all duration-300 hover:bg-white hover:text-red-800"
          >
            Schedule a Visit
          </a>
        </div>
      </div>
    </section>
  );
}
