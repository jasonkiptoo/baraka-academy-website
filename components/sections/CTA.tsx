import { SectionTitle } from './About';

export default function CTA() {
  return (
    <section
      id="enroll"
      className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-red-800 to-red-700 text-white text-center relative overflow-hidden"
    >
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 1200 600%22%3E%3Ccircle cx=%22100%22 cy=%22100%22 r=%22150%22 fill=%22white%22 opacity=%220.05%22/%3E%3Ccircle cx=%221000%22 cy=%22400%22 r=%22200%22 fill=%22white%22 opacity=%220.05%22/%3E%3Ccircle cx=%22600%22 cy=%22300%22 r=%22100%22 fill=%22white%22 opacity=%220.05%22/%3E%3C/svg%3E")',
        }}
      ></div>

      <div className="max-w-4xl mx-auto relative z-10">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 lg:mb-8">
          Give Your Child the Gift of Excellence
        </h2>
        <p className="text-lg sm:text-xl mb-8 sm:mb-12 opacity-95 leading-relaxed">
          Join Baraka Academy and watch your child soar high. Admissions are now open for the new academic year.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center">
          <a
            href="#contact"
            className="relative inline-flex items-center justify-center px-6 sm:px-8 lg:px-12 py-3 sm:py-3 lg:py-4 bg-gradient-to-br from-yellow-400 via-yellow-500 to-amber-600 text-red-900 font-bold rounded-lg sm:rounded-full text-base sm:text-lg transition-all duration-300 hover:from-yellow-500 hover:via-yellow-600 hover:to-amber-700 hover:shadow-[0_15px_35px_rgba(212,165,116,0.5)] shadow-[0_10px_25px_rgba(212,165,116,0.4)] hover:scale-105 hover:-translate-y-0.5 active:scale-95 before:absolute before:inset-0 before:rounded-lg sm:before:rounded-full before:bg-white before:opacity-0 hover:before:opacity-15 before:transition-opacity before:duration-300"
          >
            <span className="relative z-10">Enroll Now</span>
          </a>
          <a
            href="#contact"
            className="relative inline-flex items-center justify-center px-6 sm:px-8 lg:px-12 py-3 sm:py-3 lg:py-4 bg-white/20 text-white border-2 border-white/50 backdrop-blur-xl rounded-lg sm:rounded-full font-bold text-base sm:text-lg transition-all duration-300 hover:bg-white/30 hover:border-white hover:shadow-[0_15px_35px_rgba(255,255,255,0.25)] shadow-[0_10px_25px_rgba(255,255,255,0.15)] hover:scale-105 hover:-translate-y-0.5 active:scale-95 before:absolute before:inset-0 before:rounded-lg sm:before:rounded-full before:bg-white before:opacity-0 hover:before:opacity-10 before:transition-opacity before:duration-300"
          >
            <span className="relative z-10">Schedule a Visit</span>
          </a>
        </div>
      </div>
    </section>
  );
}
