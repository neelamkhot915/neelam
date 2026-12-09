import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

/** Thread-shaped scroll progress bar with a small travelling needle dot. */
export default function ThreadProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 110, damping: 26, mass: 0.4 });
  const dotX = useTransform(scaleX, (v) => `calc(${v * 100}% - 6px)`);

  return (
    <div className="fixed inset-x-0 top-0 z-[60] h-[4px]" aria-hidden="true">
      <div className="absolute inset-0 bg-plum-700/15" />
      <motion.div
        style={{ scaleX }}
        className="absolute inset-0 origin-left rounded-r-full bg-gradient-to-r from-rani-300 via-marigold-300 to-peacock-200"
      />
      <motion.div style={{ left: dotX }} className="absolute top-0">
        <span className="block h-3 w-3 -translate-y-[4px] rounded-full bg-marigold-300 shadow-[0_0_10px_2px_rgba(255,164,27,0.7)]" />
      </motion.div>
    </div>
  );
}
