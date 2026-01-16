import Link from 'next/link';
import { FOOTER_LINKS } from '@/lib/constants';

export default function Footer() {
  return (
    <footer id="contact" className="bg-gray-900 text-white py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Footer Content Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 lg:gap-12 mb-8">
          {/* About Section */}
          <div>
            <h3 className="text-yellow-600 font-bold text-lg sm:text-xl mb-4 sm:mb-6">
              Baraka Academy
            </h3>
            <p className="text-white/80 text-sm sm:text-base">Soaring High in Education</p>
            <p className="text-white/80 text-sm sm:text-base mt-3 sm:mt-4 leading-relaxed">
              Empowering young minds in Baringo County through excellence, faith, and holistic
              development.
            </p>
          </div>

          {/* About Links */}
          <div>
            <h3 className="text-yellow-600 font-bold text-lg sm:text-xl mb-4 sm:mb-6">About</h3>
            <ul className="space-y-2 sm:space-y-3">
              {FOOTER_LINKS.about.map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.href}
                    className="text-white/80 text-sm sm:text-base transition-colors hover:text-yellow-600"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Admissions Links */}
          <div>
            <h3 className="text-yellow-600 font-bold text-lg sm:text-xl mb-4 sm:mb-6">
              Admissions
            </h3>
            <ul className="space-y-2 sm:space-y-3">
              {FOOTER_LINKS.admission.map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.href}
                    className="text-white/80 text-sm sm:text-base transition-colors hover:text-yellow-600"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Links */}
          <div>
            <h3 className="text-yellow-600 font-bold text-lg sm:text-xl mb-4 sm:mb-6">Contact</h3>
            <ul className="space-y-2 sm:space-y-3">
              {FOOTER_LINKS.contact.map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.href}
                    className="text-white/80 text-sm sm:text-base transition-colors hover:text-yellow-600"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-white/10 pt-6 sm:pt-8 text-center">
          <p className="text-white/60 text-xs sm:text-sm">
            &copy; {new Date().getFullYear()} Baraka Academy. All rights reserved. | Baringo County,
            Kenya
          </p>
        </div>
      </div>
    </footer>
  );
}
