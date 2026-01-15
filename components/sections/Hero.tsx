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
              className={`px-12 py-4 rounded-full font-bold text-lg transition-all duration-300 inline-block ${
                button.variant === 'primary'
                  ? 'bg-yellow-600 text-red-800 shadow-lg shadow-yellow-600/40 hover:shadow-xl hover:-translate-y-1'
                  : 'bg-white/15 text-white border-2 border-white backdrop-blur-lg hover:bg-white hover:text-red-800'
              }`}
            >
              {button.text}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
