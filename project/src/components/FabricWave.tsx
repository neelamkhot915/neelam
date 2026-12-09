import { motion } from 'framer-motion';

interface FabricWaveProps {
  /** colour of the section above */
  from: string;
  /** colour of the section below */
  to: string;
  flip?: boolean;
}

/** A gentle fabric-wave transition between two sections. */
export default function FabricWave({ from, to, flip = false }: FabricWaveProps) {
  return (
    <div
      className="relative -mt-px leading-[0]"
      style={{ backgroundColor: from }}
      aria-hidden="true"
    >
      <motion.svg
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
        className={`block h-[52px] w-full sm:h-[72px] ${flip ? 'rotate-180' : ''}`}
        initial={false}
        animate={{ x: [0, -30, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path
          d="M0 48 C 240 90 480 6 720 42 C 960 78 1200 18 1440 48 L1440 90 L0 90 Z"
          fill={to}
        />
      </motion.svg>
      <svg
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
        className={`absolute inset-0 block h-full w-full ${flip ? 'rotate-180' : ''} opacity-40`}
      >
        <path
          d="M0 60 C 260 20 520 88 760 56 C 1000 24 1240 74 1440 40 L1440 90 L0 90 Z"
          fill={to}
          opacity="0.5"
        />
      </svg>
    </div>
  );
}
