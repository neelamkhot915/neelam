import { navLinks, company } from '../data/content';

export default function Footer() {
  return (
    <footer className="bg-plum-800 text-ivory/70">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <p className="font-display text-2xl text-ivory">{company.name}</p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed">
              {company.intro} We run 96 waterjet looms serving saree, dress material,
              shirting and garment fabric customers.
            </p>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-marigold-300">
              Quick Links
            </p>
            <ul className="mt-5 grid grid-cols-2 gap-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm transition-colors duration-200 hover:text-marigold-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-marigold-300">
              Contact
            </p>
            <ul className="mt-5 space-y-2 text-sm">
              <li>{company.address} (placeholder)</li>
              <li>
                <a href={company.phoneHref} className="transition-colors hover:text-marigold-300">
                  {company.phone} (placeholder)
                </a>
              </li>
              <li>
                <a href={`mailto:${company.email}`} className="transition-colors hover:text-marigold-300">
                  {company.email} (placeholder)
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-ivory/10 pt-8 text-xs sm:flex-row">
          <p>
            © {new Date().getFullYear()} {company.name}. All rights reserved.
          </p>
          <p className="text-ivory/40">Waterjet weaving · Sachin, Surat, Gujarat</p>
        </div>
      </div>
    </footer>
  );
}
