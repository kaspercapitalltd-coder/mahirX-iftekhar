import React from 'react';

interface BrandLogoProps {
  className?: string;
  size?: number;
  type?: 'full' | 'monogram';
}

export default function BrandLogo({ className = "", size = 40, type = 'full' }: BrandLogoProps) {
  if (type === 'monogram') {
    return (
      <div 
        className={`relative flex items-center justify-center rounded-lg border border-gold/30 gold-gradient p-1 shadow-lg ${className}`}
        style={{ width: size, height: size }}
      >
        <div className="bg-bg-primary w-full h-full rounded-[6px] flex items-center justify-center overflow-hidden">
          <span className="text-gold font-serif font-bold italic" style={{ fontSize: size * 0.5 }}>
            CG
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div 
        className="relative flex items-center justify-center rounded-lg border border-gold/30 gold-gradient p-0.5 shadow-lg"
        style={{ width: size, height: size }}
      >
        <div className="bg-bg-primary w-full h-full rounded-[6px] flex items-center justify-center">
          <span className="text-gold font-serif font-bold italic" style={{ fontSize: size * 0.5 }}>
            CG
          </span>
        </div>
      </div>
      {(
        <span 
          className="font-serif font-bold text-text-primary tracking-tight" 
          style={{ fontSize: size * 0.6 }}
        >
          THE CAPITAL <span className="text-gold">GURU</span>
        </span>
      )}
    </div>
  );
}
