import { ReactNode } from 'react';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: 'left' | 'center' | 'right';
  accent?: 'coral' | 'grass' | 'butter' | 'sky' | 'strawberry';
  handwrittenNote?: string;
  children?: ReactNode;
}

export default function SectionHeading({
  title,
  subtitle,
  align = 'center',
  accent = 'coral',
  handwrittenNote,
  children,
}: SectionHeadingProps) {
  const alignClass = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right',
  }[align];

  const accentColors = {
    coral: 'text-coral',
    grass: 'text-grass',
    butter: 'text-butter',
    sky: 'text-sky',
    strawberry: 'text-strawberry',
  };

  return (
    <div className={`mb-12 md:mb-16 ${alignClass}`}>
      <div className="relative inline-block">
        <h2 className="font-display text-3xl md:text-5xl lg:text-6xl font-bold text-cocoa mb-4">
          {title}
        </h2>

        {/* Decorative underline */}
        <div className={`h-2 w-1/3 ${accent === 'coral' ? 'bg-coral' : accent === 'grass' ? 'bg-grass' : accent === 'butter' ? 'bg-butter' : accent === 'sky' ? 'bg-sky' : 'bg-strawberry'} rounded-full ${align === 'center' ? 'mx-auto' : align === 'right' ? 'ml-auto' : ''}`} />

        {/* Handwritten note */}
        {handwrittenNote && (
          <div className="absolute -right-4 -top-4 rotate-12">
            <p className={`handwritten text-lg ${accentColors[accent]}`}>
              {handwrittenNote}
            </p>
          </div>
        )}
      </div>

      {subtitle && (
        <p className="text-lg md:text-xl text-cocoa/70 mt-4 max-w-3xl mx-auto">
          {subtitle}
        </p>
      )}

      {children}
    </div>
  );
}
