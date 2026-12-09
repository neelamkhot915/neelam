import { motion } from 'framer-motion';
import { Store, Factory, Layers3, Shirt, Scissors, Globe, Droplets } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { customers } from '../data/content';

const iconMap = {
  store: Store,
  factory: Factory,
  saree: Layers3,
  shirt: Shirt,
  scissors: Scissors,
  globe: Globe,
  droplets: Droplets,
} as const;

function hexToRgba(hex: string, alpha: number) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
}

export default function Customers({ reduced }: { reduced: boolean }) {
  return (
    <section id="customers" className="bg-ivory bg-weave py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow="Who We Serve" title="Industries and customers we supply" />
        <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {customers.map((c, i) => {
            const Icon = iconMap[c.icon];
            return (
              <motion.div
                key={c.label}
                initial={{ opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: reduced ? 0 : i * 0.07, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                whileHover={reduced ? undefined : { y: -6 }}
                className="group relative flex cursor-default items-center gap-4 overflow-hidden rounded-2xl border border-plum-700/10 bg-white p-5 shadow-soft transition-shadow duration-300 hover:shadow-lift"
              >
                <span
                  className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
                  style={{ backgroundColor: c.accent }}
                  aria-hidden="true"
                />
                <span
                  className="grid h-12 w-12 shrink-0 place-items-center rounded-xl text-ivory transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6"
                  style={{ backgroundColor: hexToRgba(c.accent, 0.9) }}
                >
                  <Icon size={22} />
                </span>
                <p className="font-semibold leading-snug text-plum-700">{c.label}</p>
              </motion.div>
            );
          })}
          <motion.a
            href="#contact"
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ delay: reduced ? 0 : customers.length * 0.07, duration: 0.5 }}
            className="group flex items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-rani-300/60 p-5 font-semibold text-rani-300 transition-all duration-300 hover:-translate-y-1 hover:bg-rani-50"
          >
            Your requirement here — send an enquiry
            <span aria-hidden="true">→</span>
          </motion.a>
        </div>
      </div>
    </section>
  );
}
