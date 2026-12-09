import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const threads = [
  { color: '#E6196E', y: 34, delay: 0.0 },
  { color: '#FFA41B', y: 55, delay: 0.12 },
  { color: '#00897B', y: 76, delay: 0.24 },
  { color: '#FF5A4E', y: 97, delay: 0.36 },
];

/** Thread-weaving preloader: coloured threads weave across, then part to reveal the site. */
export default function LoadingScreen() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const t = window.setTimeout(() => setDone(true), 2000);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[100] grid place-items-center overflow-hidden bg-plum-700"
          exit={{ y: '-100%', transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
          aria-hidden="true"
        >
          <div className="w-[80vw] max-w-[440px]">
            <svg viewBox="0 0 440 130" className="w-full">
              {/* vertical warp */}
              {Array.from({ length: 13 }).map((_, i) => (
                <motion.line
                  key={i}
                  x1={40 + i * 30}
                  y1={8}
                  x2={40 + i * 30}
                  y2={122}
                  stroke="#FFF7EC"
                  strokeOpacity={0.16}
                  strokeWidth={1.4}
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.8, delay: i * 0.04 }}
                />
              ))}
              {/* weft threads weaving across */}
              {threads.map((t, i) => (
                <motion.path
                  key={i}
                  d={`M 10 ${t.y} Q 50 ${t.y - 22} 90 ${t.y} T 170 ${t.y} T 250 ${t.y} T 330 ${t.y} T 430 ${t.y}`}
                  fill="none"
                  stroke={t.color}
                  strokeWidth={3}
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 1.2, delay: 0.25 + t.delay, ease: 'easeInOut' }}
                />
              ))}
            </svg>
            <div className="mt-4 flex justify-center overflow-hidden">
              {'RAMBHAKT TEX'.split('').map((ch, i) => (
                <motion.span
                  key={i}
                  className="font-display text-xl tracking-[0.35em] text-ivory sm:text-2xl"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 + i * 0.05, duration: 0.45 }}
                >
                  {ch === ' ' ? '\u00A0' : ch}
                </motion.span>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
