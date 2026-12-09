import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Package, Layers, Droplets, SearchCheck, Truck } from 'lucide-react';
import SectionHeading from './SectionHeading';

const steps = [
  { icon: Package, color: '#E6196E', title: 'Yarn', detail: 'Yarn lots arrive, are verified and staged for the loom shed.' },
  { icon: Layers, color: '#FFA41B', title: 'Preparation', detail: 'Warp beams are dressed with even tension across the sheet.' },
  { icon: Droplets, color: '#00897B', title: 'Waterjet Weaving', detail: '96 waterjet looms interlace warp and weft at high speed.' },
  { icon: SearchCheck, color: '#FF5A4E', title: 'Inspection', detail: 'Every roll is inspected for precision and consistency.' },
  { icon: Truck, color: '#E6196E', title: 'Fabric', detail: 'Finished fabric is packed and dispatched to customers.' },
] as const;

export default function Process({ reduced }: { reduced: boolean }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start 75%', 'end 55%'],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 25 });

  return (
    <section id="process" className="bg-ivory bg-weave py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow="Yarn to Fabric" title="One thread, drawn through every stage" />
        <div ref={trackRef} className="relative mt-20">
          {/* the thread: grey base, then the coloured thread drawing with scroll */}
          <div
            className="absolute left-6 top-0 h-full w-[3px] rounded-full bg-plum-700/10 md:left-0 md:top-1/2 md:h-[3px] md:w-full md:-translate-y-1/2"
            aria-hidden="true"
          />
          <motion.div
            style={{ scaleY: reduced ? 1 : progress }}
            className="absolute left-6 top-0 h-full w-[3px] origin-top rounded-full bg-gradient-to-b from-rani-300 via-marigold-300 to-peacock-300 md:hidden"
            aria-hidden="true"
          />
          <motion.div
            style={{ scaleX: reduced ? 1 : progress }}
            className="absolute left-0 top-1/2 hidden h-[3px] w-full origin-left rounded-full bg-gradient-to-r from-rani-300 via-marigold-300 to-peacock-300 md:block md:-translate-y-1/2"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 gap-12 md:grid-cols-5 md:gap-4">
            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ delay: reduced ? 0 : i * 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex gap-6 md:flex-col md:items-center md:text-center"
              >
                <div className="relative z-10 shrink-0 md:mx-auto">
                  <span
                    className="grid h-14 w-14 place-items-center rounded-full border-4 border-ivory shadow-soft transition-transform duration-300 hover:scale-110"
                    style={{ backgroundColor: step.color }}
                  >
                    <step.icon size={24} className="text-ivory" />
                  </span>
                  <span
                    className="absolute -right-1 -top-1 grid h-6 w-6 place-items-center rounded-full border-2 border-ivory bg-plum-700 text-[11px] font-extrabold text-ivory"
                  >
                    {i + 1}
                  </span>
                </div>
                <div className="pb-2 md:px-2">
                  <h3 className="font-display text-xl text-plum-700">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-plum-400">{step.detail}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
