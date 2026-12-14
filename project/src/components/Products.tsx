import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import { products } from '../data/content';

/** Tall product card with a waving-fabric texture and 3D tilt on hover. */
function ProductCard({
  product,
  index,
  reduced,
}: {
  product: (typeof products)[number];
  index: number;
  reduced: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const onMove = (e: React.PointerEvent) => {
    if (reduced) return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -py * 10, y: px * 12 });
  };

  const reset = () => setTilt({ x: 0, y: 0 });

  return (
    <motion.div
      initial={{ opacity: 0, y: 44 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ delay: reduced ? 0 : index * 0.1, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: 900 }}
      className="h-full"
    >
      <div
        ref={ref}
        onPointerMove={onMove}
        onPointerLeave={reset}
        style={{
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transition: 'transform 0.25s ease-out, box-shadow 0.3s ease',
        }}
        className="group relative h-full min-h-[440px] overflow-hidden rounded-3xl shadow-soft hover:shadow-lift"
      >
        <img
          src={product.image}
          alt={product.alt}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />

       

        <div className="absolute inset-0 bg-gradient-to-t from-plum-800 via-plum-700/45 to-plum-700/10" />

        {/* waving fabric texture, tinted per product, waving on hover */}
        <svg
          className="absolute inset-x-0 bottom-0 h-28 w-full transition-all duration-700 ease-out group-hover:bottom-6"
          viewBox="0 0 400 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {[0, 8, 16, 24].map((offset) => (
            <path
              key={offset}
              d={`M0 ${20 + offset} Q 50 ${5 + offset} 100 ${20 + offset} T 200 ${20 + offset} T 300 ${20 + offset} T 400 ${20 + offset}`}
              fill="none"
              stroke={product.accent}
              strokeOpacity={0.75 - offset / 40}
              strokeWidth={3}
              strokeLinecap="round"
              style={{
                transform: 'translateX(0)',
                transition: 'transform 0.8s ease',
              }}
              className="group-hover:[transform:translateX(6px)]"
            />
          ))}
        </svg>

        <div className="relative flex h-full flex-col justify-end p-7">
          <span
            className="mb-4 h-1.5 w-12 rounded-full transition-all duration-500 group-hover:w-20"
            style={{ backgroundColor: product.accent }}
            aria-hidden="true"
          />
          <h3 className="font-display text-3xl text-ivory">{product.title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-ivory/80">{product.detail}</p>
          <a
            href="#contact"
            className="mt-5 inline-flex w-fit items-center gap-2 text-sm font-bold tracking-wide text-ivory/90 underline-offset-4 transition-colors hover:text-marigold-300 hover:underline"
          >
            Enquire about {product.title.toLowerCase()}
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
      
    </motion.div>
  );
}

export default function Products({ reduced }: { reduced: boolean }) {
  return (
    <section id="fabrics" className="bg-plum-700 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow="Product Range" title="Four fabrics, one standard" light />
        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product, i) => (
            <ProductCard key={product.title} product={product} index={i} reduced={reduced} />
          ))}
        </div>
      </div>
    </section>
  );
}
