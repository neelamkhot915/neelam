import { ribbonItems } from '../data/content';

/** Infinite moving ribbon of the product range, like a woven selvedge. */
export default function Ribbon() {
  const row = [...ribbonItems, ...ribbonItems, ...ribbonItems];

  return (
    <section
      className="relative overflow-hidden border-y-4 border-marigold-300/70 bg-rani-300 py-4 sm:py-5"
      aria-label="Product range"
    >
      <div className="flex w-max marquee-track">
        {[0, 1].map((half) => (
          <div key={half} className="flex shrink-0 items-center">
            {row.map((item, i) => (
              <span key={`${half}-${i}`} className="flex items-center">
                <span className="whitespace-nowrap px-6 font-display text-xl italic text-ivory sm:px-10 sm:text-3xl">
                  {item}
                </span>
                <svg width="26" height="14" viewBox="0 0 26 14" aria-hidden="true" className="text-marigold-300">
                  <path d="M2 12 Q 8 2 13 7 T 24 7" stroke="currentColor" strokeWidth="2.4" fill="none" strokeLinecap="round" />
                </svg>
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
