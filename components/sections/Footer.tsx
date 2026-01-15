import Link from 'next/link';
import { FOOTER_LINKS } from '@/lib/constants';

export default function Footer() {
  return (
    <footer id="contact" className="bg-gray-900 text-white py-16 px-4 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Footer Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-8">
          {/* About Section */}
          <div>
            <h3 className="text-yellow-600 font-bold text-xl mb-6">Baraka Academy</h3>
            <p className="text-white/80">Soaring High in Education</p>
            <p className="text-white/80 mt-4">
              Empowering young minds in Baringo County through excellence, faith, and holistic
              development.
            </p>
          </div>

          {/* About Links */}
          <div>
            <h3 className="text-yellow-600 font-bold text-xl mb-6">About</h3>
            <ul className="space-y-3">
              {FOOTER_LINKS.about.map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.href}
                    className="text-white/80 transition-colors hover:text-yellow-600"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Admissions Links */}
          <div>
            <h3 className="text-yellow-600 font-bold text-xl mb-6">Admissions</h3>
            <ul className="space-y-3">
              {FOOTER_LINKS.admission.map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.href}
                    className="text-white/80 transition-colors hover:text-yellow-600"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Links */}
          <div>
            <h3 className="text-yellow-600 font-bold text-xl mb-6">Contact</h3>
            <ul className="space-y-3">
              {FOOTER_LINKS.contact.map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.href}
                    className="text-white/80 transition-colors hover:text-yellow-600"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-white/10 pt-8 text-center">
          <p className="text-white/60">
            &copy; {new Date().getFullYear()} Baraka Academy. All rights reserved. | Baringo County,
            Kenya
          </p>
        </div>
      </div>
    </footer>
  );
}
