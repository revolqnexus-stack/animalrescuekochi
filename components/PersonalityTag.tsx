import { ReactNode } from 'react';

interface PersonalityTagProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'accent';
  size?: 'sm' | 'md' | 'lg';
}

export default function PersonalityTag({ 
  children, 
  variant = 'primary',
  size = 'md' 
}: PersonalityTagProps) {
  const variants = {
    primary: 'bg-coral/10 text-coral border-coral/20',
    secondary: 'bg-sky/10 text-sky-800 border-sky/20',
    accent: 'bg-butter/10 text-yellow-800 border-butter/20',
  };

  const sizes = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-3 py-1.5 text-sm',
    lg: 'px-4 py-2 text-base',
  };

  return (
    <span 
      className={`inline-block rounded-full font-medium border-2 ${variants[variant]} ${sizes[size]}`}
    >
      {children}
    </span>
  );
}
