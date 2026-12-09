import { motion } from 'framer-motion';
import { ArrowRight, MessageCircle } from 'lucide-react';
import ThreadCanvas from './ThreadCanvas';
import { useRipple } from '../hooks/useRipple';

export default function Hero() {
  const ripple = useRipple();
  const D = 2.0; // delay after which content fades in (preloader ~2s)

  return (
    <section id="top" className="relative min-h-[100svh] overflow-hidden bg-plum-700">
      {/* ambient gradient glow */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(900px 500px at 20% 20%, rgba(230,25,110,0.22), transparent 60%), radial-gradient(700px 480px at 80% 75%, rgba(0,137,123,0.25), transparent 60%), radial-gradient(600px 400px at 55% 40%, rgba(255,164,27,0.14), transparent 65%)',
        }}
        aria-hidden="true"
      />
      <ThreadCanvas startDelay={2000} />
      <div
        className="absolute inset-0 bg-gradient-to-b from-plum-700/60 via-transparent to-plum-700"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-7xl flex-col items-center justify-center px-5 text-center sm:px-8">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: D, duration: 0.7 }}
          className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.35em] text-marigold-300 sm:text-sm"
        >
          <span className="h-px w-10 bg-marigold-300" aria-hidden="true" />
          Waterjet Weaving · Sachin, Surat
          <span className="h-px w-10 bg-marigold-300" aria-hidden="true" />
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: D + 0.12, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 font-display text-5xl leading-[1.05] text-ivory sm:text-7xl lg:text-8xl"
        >
          Rambhakt&nbsp;Tex
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: D + 0.25, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 bg-gradient-to-r from-rani-200 via-marigold-200 to-peacock-100 bg-clip-text font-display text-2xl italic text-transparent sm:text-4xl"
        >
          Premium Waterjet Weaving Unit
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: D + 0.4, duration: 0.8 }}
          className="mt-7 max-w-xl text-base leading-relaxed text-ivory/75 sm:text-lg"
        >
          A textile manufacturing unit in Sachin, Surat, Gujarat — specialising in
          waterjet weaving and yarn-to-fabric job work.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: D + 0.55, duration: 0.8 }}
          className="relative mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#fabrics"
            onClick={ripple}
            className="group relative flex items-center gap-2 overflow-hidden rounded-full bg-marigold-300 px-8 py-4 font-bold text-plum-700 shadow-[0_8px_30px_-8px_rgba(255,164,27,0.6)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_36px_rgba(255,164,27,0.55)]"
          >
            Explore Fabrics
            <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
          </a>
          <a
            href="#contact"
            onClick={ripple}
            className="flex items-center gap-2 rounded-full border-2 border-ivory/25 px-8 py-4 font-bold text-ivory backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-marigold-300 hover:text-marigold-300 hover:shadow-[0_0_30px_rgba(255,164,27,0.35)]"
          >
            <MessageCircle size={18} />
            Send Enquiry
          </a>
        </motion.div>
      </div>

      {/* scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: D + 1 }}
        className="absolute bottom-7 left-1/2 z-10 -translate-x-1/2"
        aria-hidden="true"
      >
        <div className="h-14 w-px overflow-hidden bg-ivory/15">
          <motion.div
            className="h-1/2 w-px bg-marigold-300"
            animate={{ y: ['-100%', '220%'] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>
      </motion.div>
    </section>
  );
}
