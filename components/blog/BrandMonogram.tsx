import React from 'react';

interface BrandMonogramProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export default function BrandMonogram({ className = '', size = 'md' }: BrandMonogramProps) {
  const containerSizes = {
    sm: 'w-16 h-16',
    md: 'w-32 h-32',
    lg: 'w-64 h-64',
  };

  const logoSizes = {
    sm: 'text-xl',
    md: 'text-4xl',
    lg: 'text-7xl',
  };

  return (
    <div className={`flex flex-col items-center justify-center bg-zinc-900/50 border border-zinc-800 rounded-2xl relative overflow-hidden group ${containerSizes[size]} ${className}`}>
      {/* Decorative Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gold/5 via-transparent to-gold/5 opacity-50" />
      
      {/* Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <svg width="100%" height="100%">
          <pattern id="monogram-grid-new" width="10" height="10" patternUnits="userSpaceOnUse">
            <path d="M 10 0 L 0 0 0 10" fill="none" stroke="currentColor" strokeWidth="0.5" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#monogram-grid-new)" />
        </svg>
      </div>

      {/* Monogram Content */}
      <div className="relative z-10 flex flex-col items-center">
        <div className={`font-serif font-bold text-gold ${logoSizes[size]} tracking-tighter`}>
          CG
        </div>
        {size !== 'sm' && (
          <div className="mt-2 text-center">
            <div className="h-[1px] w-8 bg-gold/30 mx-auto mb-2" />
            <span className="block text-[8px] md:text-[10px] text-zinc-500 uppercase tracking-[0.3em] font-medium font-sans">
              The Capital Guru
            </span>
          </div>
        )}
      </div>

      {/* Corner Accents */}
      <div className="absolute top-3 left-3 w-3 h-3 border-t border-l border-gold/20" />
      <div className="absolute top-3 right-3 w-3 h-3 border-t border-r border-gold/20" />
      <div className="absolute bottom-3 left-3 w-3 h-3 border-b border-l border-gold/20" />
      <div className="absolute bottom-3 right-3 w-3 h-3 border-b border-r border-gold/20" />
    </div>
  );
}
