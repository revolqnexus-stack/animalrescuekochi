import { motion } from 'framer-motion';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  message?: string;
}

export default function LoadingSpinner({ size = 'md', message }: LoadingSpinnerProps) {
  const sizes = {
    sm: 'w-8 h-8 text-3xl',
    md: 'w-16 h-16 text-5xl',
    lg: 'w-24 h-24 text-7xl',
  };

  return (
    <div className="flex flex-col items-center justify-center gap-4">
      <motion.div
        className={sizes[size]}
        animate={{ rotate: [0, 10, -10, 10, 0] }}
        transition={{ duration: 0.8, repeat: Infinity }}
      >
        🐕
      </motion.div>
      {message && (
        <p className="text-cocoa/70 font-medium">{message}</p>
      )}
    </div>
  );
}
