import React from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'tertiary' | 'outline' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  disabled?: boolean;
  fullWidth?: boolean;
  type?: 'button' | 'submit' | 'reset';
}

const buttonVariants: Record<ButtonVariant, string> = {
  primary: `
    relative bg-gradient-to-br from-red-700 via-red-800 to-red-900
    text-white font-bold
    hover:from-red-800 hover:via-red-900 hover:to-red-950
    shadow-[0_8px_20px_rgba(139,0,0,0.35)]
    hover:shadow-[0_12px_30px_rgba(139,0,0,0.45)]
    active:shadow-[0_4px_10px_rgba(139,0,0,0.3)]
    before:absolute before:inset-0 before:rounded-full before:bg-white before:opacity-0 hover:before:opacity-10 before:transition-opacity before:duration-300
  `,
  secondary: `
    relative bg-gradient-to-br from-yellow-400 via-yellow-500 to-amber-600
    text-red-900 font-bold
    hover:from-yellow-500 hover:via-yellow-600 hover:to-amber-700
    shadow-[0_8px_20px_rgba(212,165,116,0.35)]
    hover:shadow-[0_12px_30px_rgba(212,165,116,0.45)]
    active:shadow-[0_4px_10px_rgba(212,165,116,0.3)]
    before:absolute before:inset-0 before:rounded-full before:bg-white before:opacity-0 hover:before:opacity-15 before:transition-opacity before:duration-300
  `,
  tertiary: `
    relative bg-white/15 backdrop-blur-xl border-2 border-white/40
    text-white font-bold
    hover:bg-white/25 hover:border-white/60
    shadow-[0_8px_20px_rgba(255,255,255,0.1)]
    hover:shadow-[0_12px_30px_rgba(255,255,255,0.2)]
    active:shadow-[0_4px_10px_rgba(255,255,255,0.1)]
    before:absolute before:inset-0 before:rounded-full before:bg-white before:opacity-0 hover:before:opacity-10 before:transition-opacity before:duration-300
  `,
  outline: `
    relative bg-transparent border-2 border-white
    text-white font-bold
    hover:bg-white hover:text-red-800
    shadow-[0_8px_20px_rgba(255,255,255,0.1)]
    hover:shadow-[0_12px_30px_rgba(255,255,255,0.25)]
    active:shadow-[0_4px_10px_rgba(255,255,255,0.1)]
    before:absolute before:inset-0 before:rounded-full before:bg-white before:opacity-0 hover:before:opacity-5 before:transition-opacity before:duration-300
  `,
  danger: `
    relative bg-gradient-to-br from-orange-500 to-red-600
    text-white font-bold
    hover:from-orange-600 hover:to-red-700
    shadow-[0_8px_20px_rgba(239,68,68,0.35)]
    hover:shadow-[0_12px_30px_rgba(239,68,68,0.45)]
    active:shadow-[0_4px_10px_rgba(239,68,68,0.3)]
    before:absolute before:inset-0 before:rounded-full before:bg-white before:opacity-0 hover:before:opacity-10 before:transition-opacity before:duration-300
  `,
};

const buttonSizes: Record<ButtonSize, string> = {
  sm: 'px-5 py-2 text-sm',
  md: 'px-7 sm:px-10 py-2.5 sm:py-3.5 text-base',
  lg: 'px-10 sm:px-14 py-3.5 sm:py-4.5 text-lg',
};

export default function Button({
  children,
  href,
  onClick,
  variant = 'primary',
  size = 'md',
  className = '',
  disabled = false,
  fullWidth = false,
  type = 'button',
}: ButtonProps) {
  const baseClasses = `
    relative inline-flex items-center justify-center
    rounded-full font-semibold
    transition-all duration-300 ease-out
    whitespace-nowrap
    focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-600
    disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none
    active:scale-95
    hover:scale-105
    hover:-translate-y-0.5
  `;

  const variantClasses = buttonVariants[variant];
  const sizeClasses = buttonSizes[size];
  const widthClasses = fullWidth ? 'w-full' : '';

  const allClasses = `${baseClasses} ${variantClasses} ${sizeClasses} ${widthClasses} ${className}`;

  if (href) {
    return (
      <a
        href={href}
        className={allClasses}
        onClick={(e) => {
          if (disabled) e.preventDefault();
          if (onClick) onClick();
        }}
      >
        <span className="relative z-10">{children}</span>
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={allClasses}
    >
      <span className="relative z-10">{children}</span>
    </button>
  );
}
