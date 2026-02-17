import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'black' | 'white';
  size?: 'sm' | 'md' | 'lg';
}

const variantStyles = {
  primary: {
    bg: 'from-blue-400 via-blue-600 to-blue-700',
    glow: 'shadow-[0_0_15px_rgba(59,130,246,0.5)]',
    border: 'border-blue-400/50',
    highlight: 'from-white/40 via-white/10 to-transparent',
  },
  secondary: {
    bg: 'from-gray-400 via-gray-600 to-gray-700',
    glow: 'shadow-[0_0_15px_rgba(107,114,128,0.5)]',
    border: 'border-gray-400/50',
    highlight: 'from-white/40 via-white/10 to-transparent',
  },
  outline: {
    bg: 'from-purple-400 via-purple-600 to-purple-700',
    glow: 'shadow-[0_0_15px_rgba(147,51,234,0.5)]',
    border: 'border-purple-400/50',
    highlight: 'from-white/40 via-white/10 to-transparent',
  },
  black: {
    bg: 'from-gray-700 via-gray-900 to-black',
    glow: 'shadow-[0_0_15px_rgba(0,0,0,0.5)]',
    border: 'border-gray-500/50',
    highlight: 'from-white/30 via-white/5 to-transparent',
  },
  white: {
    bg: 'from-white via-gray-100 to-gray-200',
    glow: 'shadow-[0_0_15px_rgba(200,200,200,0.5)]',
    border: 'border-white/80',
    highlight: 'from-white/60 via-white/20 to-transparent',
  },
};

const sizes = {
  sm: 'px-6 py-2 text-sm',
  md: 'px-8 py-3 text-base',
  lg: 'px-12 py-4 text-lg',
};

export default function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}: ButtonProps) {
  const v = variantStyles[variant];
  const textColor = variant === 'white' ? 'text-black' : 'text-white';

  return (
    <button
      className={`
        group relative inline-flex items-center justify-center
        font-bold uppercase tracking-wider
        rounded-full overflow-hidden
        bg-gradient-to-b ${v.bg}
        ${v.glow}
        border ${v.border}
        ${textColor}
        ${sizes[size]}
        cursor-pointer
        transition-all duration-200
        hover:brightness-110 hover:scale-105
        active:scale-95 active:brightness-90
        disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100
        ${className}
      `}
      {...props}
    >
      {/* Glossy highlight overlay */}
      <span
        className={`absolute inset-0 rounded-full bg-gradient-to-b ${v.highlight} pointer-events-none`}
        style={{ height: '50%' }}
      />
      {/* Inner border inset */}
      <span
        className={`absolute inset-[3px] rounded-full border ${v.border} pointer-events-none`}
      />
      {/* Text */}
      <span className="relative z-10 drop-shadow-[0_1px_2px_rgba(0,0,0,0.3)]">
        {children}
      </span>
    </button>
  );
}
