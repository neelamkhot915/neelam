import Reveal from './Reveal';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  light?: boolean;
  align?: 'left' | 'center';
}

export default function SectionHeading({
  eyebrow,
  title,
  light = false,
  align = 'center',
}: SectionHeadingProps) {
  const alignCls = align === 'center' ? 'text-center mx-auto' : 'text-left';
  return (
    <div className={`max-w-2xl ${alignCls}`}>
      <Reveal>
        <p
          className={`flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] ${
            align === 'center' ? 'justify-center' : ''
          } ${light ? 'text-marigold-300' : 'text-rani-300'}`}
        >
          <span className="h-px w-8 bg-current opacity-70" aria-hidden="true" />
          {eyebrow}
          <span className="h-px w-8 bg-current opacity-70" aria-hidden="true" />
        </p>
      </Reveal>
      <Reveal delay={0.1}>
        <h2
          className={`mt-4 font-display text-3xl leading-tight sm:text-4xl lg:text-5xl text-balance ${
            light ? 'text-ivory' : 'text-plum-700'
          }`}
        >
          {title}
        </h2>
      </Reveal>
    </div>
  );
}
