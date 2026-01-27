import { SectionTitle } from './About';

export default function CTA() {
  return (
    <section
      id="enroll"
      className="py-20 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-red-800 via-red-700 to-red-800 text-white relative overflow-hidden"
    >
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 1200 600%22%3E%3Ccircle cx=%22100%22 cy=%22100%22 r=%22150%22 fill=%22white%22 opacity=%220.05%22/%3E%3Ccircle cx=%221000%22 cy=%22400%22 r=%22200%22 fill=%22white%22 opacity=%220.05%22/%3E%3Ccircle cx=%22600%22 cy=%22300%22 r=%22100%22 fill=%22white%22 opacity=%220.05%22/%3E%3C/svg%3E")',
        }}
      ></div>

      <div className="max-w-4xl mx-auto relative z-10 text-center">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 sm:mb-8 lg:mb-10">
          Give Your Child the Gift of Excellence
        </h2>
        <p className="text-lg sm:text-xl mb-10 sm:mb-14 opacity-95 leading-relaxed max-w-2xl mx-auto">
          Join Baraka Academy and watch your child soar high. Admissions are now open for the new academic year.
        </p>

        <div className="flex flex-col sm:flex-row gap-6 sm:gap-8 justify-center">
          <a
            href="#contact"
            className="inline-flex items-center justify-center px-8 sm:px-12 py-4 sm:py-5 bg-gradient-to-br from-yellow-400 via-yellow-500 to-amber-600 text-red-900 font-bold rounded-full text-base sm:text-lg transition-all duration-300 hover:from-yellow-500 hover:via-yellow-600 hover:to-amber-700 hover:shadow-2xl shadow-xl hover:scale-105 hover:-translate-y-1 active:scale-95 focus:outline-none focus:ring-4 focus:ring-yellow-400/50"
          >
            Enroll Now
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center px-8 sm:px-12 py-4 sm:py-5 bg-white/15 text-white border-2 border-white backdrop-blur-lg rounded-full font-bold text-base sm:text-lg transition-all duration-300 hover:bg-white/25 hover:shadow-2xl shadow-lg hover:scale-105 hover:-translate-y-1 active:scale-95 focus:outline-none focus:ring-4 focus:ring-white/50"
          >
            Schedule a Visit
          </a>
        </div>
      </div>
    </section>
  );
}
