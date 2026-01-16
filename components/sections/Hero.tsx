import React from 'react';

interface Button {
  text: string;
  href: string;
  variant: 'primary' | 'secondary';
}

interface HeroProps {
  title: string;
  subtitle: string;
  description: string;
  buttons: Button[];
}

export default function Hero({ title, subtitle, description, buttons }: HeroProps) {
  return (
    <section
      className="h-screen w-full bg-cover bg-center flex items-center justify-center relative"
      style={{
        backgroundImage:
          'linear-gradient(120deg, rgba(247, 161, 161, 0.75), rgba(80, 80, 80, 0.65)), url(https://www.kenyanews.go.ke/wp-content/uploads/2022/03/akf-kenya-905241-1200x630.jpg)',
      }}
    >
      <div className="text-center text-white max-w-4xl px-6 sm:px-8 animate-fadeInUp">
        <h1 className="text-5xl sm:text-6xl font-bold mb-6 leading-tight text-shadow-md">
          {title}
        </h1>
        <p className="text-3xl sm:text-4xl text-yellow-400 mb-4 italic font-cursive text-shadow">
          {subtitle}
        </p>
        <p className="text-lg sm:text-2xl mb-10 leading-relaxed text-shadow">
          {description}
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center flex-wrap">
          {buttons.map((button, index) => (
            <a
              key={index}
              href={button.href}
              className={`relative inline-flex items-center justify-center px-8 sm:px-12 py-3 sm:py-4 rounded-full font-bold text-base sm:text-lg transition-all duration-300 hover:scale-105 hover:-translate-y-0.5 active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2 before:absolute before:inset-0 before:rounded-full before:transition-opacity before:duration-300 ${
                button.variant === 'primary'
                  ? 'bg-gradient-to-br from-yellow-400 via-yellow-500 to-amber-600 text-red-900 shadow-[0_10px_25px_rgba(212,165,116,0.4)] hover:from-yellow-500 hover:via-yellow-600 hover:to-amber-700 hover:shadow-[0_15px_35px_rgba(212,165,116,0.5)] active:shadow-[0_5px_15px_rgba(212,165,116,0.3)] focus:ring-yellow-500 before:bg-white before:opacity-0 hover:before:opacity-15'
                  : 'bg-white/20 text-white border-2 border-white/50 backdrop-blur-xl shadow-[0_10px_25px_rgba(255,255,255,0.15)] hover:bg-white/30 hover:border-white hover:shadow-[0_15px_35px_rgba(255,255,255,0.25)] active:shadow-[0_5px_15px_rgba(255,255,255,0.1)] focus:ring-white/50 before:bg-white before:opacity-0 hover:before:opacity-10'
              }`}
            >
              <span className="relative z-10">{button.text}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
