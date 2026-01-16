'use client';

import { useState, useEffect } from 'react';
import { NAV_LINKS } from '@/lib/constants';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent hydration mismatch
  if (!mounted) {
    return null;
  }

  return (
    <nav
      id="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white shadow-lg'
          : 'bg-white/95 shadow-sm backdrop-blur-md'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20">
          {/* Logo */}
          <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
            <svg
              className="w-10 h-10 sm:w-12 sm:h-12 fill-yellow-600"
              viewBox="0 0 100 100"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M50 10 L65 30 Q70 35 75 40 L80 50 Q85 55 80 60 L70 70 Q65 75 60 70 L55 65 L50 85 L45 65 L40 70 Q35 75 30 70 L20 60 Q15 55 20 50 L25 40 Q30 35 35 30 Z" />
              <circle cx="45" cy="25" r="2" fill="white" />
              <circle cx="55" cy="25" r="2" fill="white" />
            </svg>
            <span className="text-lg sm:text-2xl font-bold text-red-800 hidden sm:inline">
              Baraka Academy
            </span>
            <span className="text-base sm:text-2xl font-bold text-red-800 sm:hidden">
              Baraka
            </span>
          </div>

          {/* Desktop Navigation Links */}
          <ul className="hidden lg:flex gap-6 xl:gap-8 list-none items-center">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-gray-800 font-medium text-sm xl:text-base transition-colors duration-300 hover:text-red-800 relative group"
                >
                  {link.label}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-yellow-600 transition-all duration-300 group-hover:w-full"></span>
                </a>
              </li>
            ))}
          </ul>

          {/* Desktop CTA Button */}
          <a
            href="#enroll"
            onClick={() => setMobileMenuOpen(false)}
            className="hidden md:inline-flex items-center justify-center relative bg-gradient-to-br from-yellow-400 via-yellow-500 to-amber-600 text-red-900 font-bold px-4 sm:px-6 lg:px-8 py-2 sm:py-3 rounded-full text-sm sm:text-base transition-all duration-300 hover:from-yellow-500 hover:via-yellow-600 hover:to-amber-700 hover:shadow-[0_12px_30px_rgba(212,165,116,0.45)] shadow-[0_8px_20px_rgba(212,165,116,0.35)] flex-shrink-0 hover:scale-105 hover:-translate-y-0.5 active:scale-95 before:absolute before:inset-0 before:rounded-full before:bg-white before:opacity-0 hover:before:opacity-15 before:transition-opacity before:duration-300"
          >
            <span className="relative z-10">Enroll Now</span>
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden inline-flex items-center justify-center p-2 rounded-md text-gray-800 hover:bg-gray-100 transition-colors duration-200"
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle menu"
          >
            <svg
              className={`w-6 h-6 transition-transform duration-300 ${
                mobileMenuOpen ? 'rotate-90' : ''
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {mobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-gray-200 pb-4 pt-2 space-y-2 animate-in slide-in-from-top-2 duration-200">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-3 rounded-lg text-gray-800 font-medium hover:bg-red-50 hover:text-red-800 transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#enroll"
              onClick={() => setMobileMenuOpen(false)}
              className="block mx-4 mt-4 relative bg-gradient-to-br from-yellow-400 via-yellow-500 to-amber-600 text-red-900 font-bold px-4 py-3 rounded-full text-center transition-all duration-300 hover:from-yellow-500 hover:via-yellow-600 hover:to-amber-700 hover:shadow-[0_12px_30px_rgba(212,165,116,0.45)] shadow-[0_8px_20px_rgba(212,165,116,0.35)] hover:scale-105 hover:-translate-y-0.5 active:scale-95 before:absolute before:inset-0 before:rounded-full before:bg-white before:opacity-0 hover:before:opacity-15 before:transition-opacity before:duration-300"
            >
              <span className="relative z-10">Enroll Now</span>
            </a>
          </div>
        )}
      </div>
    </nav>
  );
}
