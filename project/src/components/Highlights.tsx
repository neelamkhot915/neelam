import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Droplets, MapPin, Layers, BadgeCheck, Anchor } from 'lucide-react';

const accentBg: Record<string, string> = {
  rani: 'bg-rani-300',
  marigold: 'bg-marigold-300',
  peacock: 'bg-peacock-300',
  coral: 'bg-coral-300',
};

const accentText: Record<string, string> = {
  rani: 'text-rani-300',
  marigold: 'text-marigold-300',
  peacock: 'text-peacock-200',
  coral: 'text-coral-300',
};

function CountUp({ target }: { target: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1700;
    const start = performance.now();
    let frame: number;
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      setValue(Math.round((1 - Math.pow(1 - p, 3)) * target));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, target]);

  return <span ref={ref}>{value}</span>;
}

export default function Highlights({ reduced }: { reduced: boolean }) {
  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <section id="highlights" className="bg-plum-700 bg-weave-light py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2">
          {/* big count-up card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ delay: reduced ? 0 : 0, duration: 0.7, ease }}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-rani-300 to-rani-400 p-8 sm:row-span-2 lg:col-span-2"
          >
            <div
              className="absolute -right-8 -top-8 h-44 w-44 rounded-full bg-ivory/15 blur-2xl"
              aria-hidden="true"
            />
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-ivory/20 text-ivory">
              <Anchor size={28} />
            </span>
            <p className="mt-8 font-display text-7xl leading-none text-ivory sm:text-8xl lg:text-9xl">
              <CountUp target={96} />
            </p>
            <p className="mt-4 font-display text-2xl text-ivory sm:text-3xl">Waterjet Looms</p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-ivory/80">
              A full shed of waterjet looms weaving greigh fabric at high speed, roll
              after roll.
            </p>
          </motion.div>

          {[
            {
              icon: Droplets,
              accent: 'peacock',
              title: 'Waterjet Weaving Technology',
              detail: 'A jet of water carries the weft — fast, clean, precise insertion.',
            },
            {
              icon: MapPin,
              accent: 'marigold',
              title: 'Located in Sachin, Surat',
              detail: 'At the heart of Gujarat\u2019s textile belt, close to yarn and processing.',
            },
            {
              icon: Layers,
              accent: 'coral',
              title: 'Yarn-to-Fabric Job Work',
              detail: 'Your yarn in, inspected fabric out — weaving done to requirement.',
            },
            {
              icon: BadgeCheck,
              accent: 'rani',
              title: 'Precision & Consistency',
              detail: 'Quality focus on every roll, from first pick to final inspection.',
            },
          ].map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: reduced ? 0 : (i + 1) * 0.09, duration: 0.65, ease }}
              className="group relative overflow-hidden rounded-3xl border border-ivory/10 bg-plum-600/70 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-marigold-300/50"
            >
              <span
                className={`grid h-12 w-12 place-items-center rounded-xl text-plum-700 ${accentBg[card.accent]}`}
              >
                <card.icon size={24} />
              </span>
              <h3 className="mt-5 font-display text-xl leading-snug text-ivory sm:text-2xl">
                {card.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ivory/65">{card.detail}</p>
              <span
                className={`absolute bottom-0 left-0 h-1 w-0 transition-all duration-500 group-hover:w-full ${accentBg[card.accent]}`}
                aria-hidden="true"
              />
            </motion.div>
          ))}
        </div>
        <p className={`mt-6 text-center text-sm text-ivory/50 ${accentText.peacock}`}>
          Waterjet weaving · Sachin, Surat · Yarn-to-fabric job work
        </p>
      </div>
    </section>
  );
}
