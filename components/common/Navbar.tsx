'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { NAV_LINKS } from '@/lib/constants';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      id="navbar"
      className={`fixed top-0 w-full bg-opacity-98 backdrop-blur-lg z-1000 transition-all duration-300 ${
        isScrolled
          ? 'bg-white shadow-lg'
          : 'bg-white/98 shadow-md'
      }`}
      style={isScrolled ? { boxShadow: '0 4px 30px rgba(0,0,0,0.12)' } : { boxShadow: '0 2px 20px rgba(0,0,0,0.08)' }}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center px-4 lg:px-8 py-4">
        {/* Logo */}
        <div className="flex items-center gap-4 text-2xl font-bold text-red-800">
          <svg
            className="w-12 h-12 fill-yellow-600"
            viewBox="0 0 100 100"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M50 10 L65 30 Q70 35 75 40 L80 50 Q85 55 80 60 L70 70 Q65 75 60 70 L55 65 L50 85 L45 65 L40 70 Q35 75 30 70 L20 60 Q15 55 20 50 L25 40 Q30 35 35 30 Z" />
            <circle cx="45" cy="25" r="2" fill="white" />
            <circle cx="55" cy="25" r="2" fill="white" />
          </svg>
          <span>Baraka Academy</span>
        </div>

        {/* Navigation Links */}
        <ul className="hidden lg:flex gap-10 list-none">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-gray-800 font-medium transition-colors duration-300 hover:text-red-800 relative group"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-yellow-600 transition-all duration-300 group-hover:w-full"></span>
              </a>
            </li>
          ))}
        </ul>

        {/* CTA Button */}
        <a
          href="#enroll"
          className="bg-gradient-to-r from-red-800 to-red-900 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 shadow-lg shadow-red-900/30"
        >
          Enroll Now
        </a>
      </div>
    </nav>
  );
}
