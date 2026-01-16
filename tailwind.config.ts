import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'primary-red': '#8B0000',
        'primary-grey': '#505050',
        'blue-check': '#4169E1',
        'primary-gold': '#D4A574',
        'warm-white': '#FAF7F2',
        'text-dark': '#2C2C2C',
        'text-gray': '#5A5A5A',
      },
      spacing: {
        'safe': 'max(1rem, env(safe-area-inset-left))',
      },
    },
  },
  plugins: [],
};

export default config;
