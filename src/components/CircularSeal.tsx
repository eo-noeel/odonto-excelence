import { motion } from 'motion/react';

interface CircularSealProps {
  variant?: 'light' | 'blue';
  className?: string;
}

export function CircularSeal({ variant = 'light', className = '' }: CircularSealProps) {
  const isBlue = variant === 'blue';

  return (
    <div
      className={`relative flex h-24 w-24 items-center justify-center rounded-full shadow-lg ${
        isBlue
          ? 'bg-[#4A99EC] text-white'
          : 'border border-[#4A99EC]/20 bg-white/95 text-[#2B7DE0] backdrop-blur-sm'
      } ${className}`}
      aria-hidden="true"
    >
      <motion.svg
        viewBox="0 0 120 120"
        className="h-full w-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
      >
        <defs>
          <path
            id={`seal-circle-${variant}`}
            d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
          />
        </defs>
        <text
          fill="currentColor"
          fontSize="8.3"
          fontWeight="600"
          letterSpacing="2.2"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          <textPath href={`#seal-circle-${variant}`} startOffset="0%">
            VÉRITAS ODONTOLOGIA ESTÉTICA · EXCELÊNCIA ·
          </textPath>
        </text>
      </motion.svg>

      {/* Center Minimal Arch / Tooth Glyph */}
      <svg
        viewBox="0 0 32 32"
        fill="none"
        className="absolute h-7 w-7"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M9.5 6.5C7 6.5 5.5 8.8 5.5 11.8c0 3.6 1.5 5.2 2.3 9.4.5 2.4 1.3 4.3 2.5 4.3 1.2 0 1.7-2.2 2.4-4.2.5-1.5 1.5-2.3 3.3-2.3s2.8.8 3.3 2.3c.7 2 1.2 4.2 2.4 4.2 1.2 0 2-1.9 2.5-4.3.8-4.2 2.3-5.8 2.3-9.4 0-3-1.5-5.3-4-5.3-1.8 0-3.2.9-4.5 1.7-.7.4-1.3.4-2 0-1.3-.8-2.7-1.7-4.5-1.7z" />
      </svg>
    </div>
  );
}
