import { useState } from 'react';
import { MapPin, Phone, Mail, MessageCircle, Send } from 'lucide-react';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import { company, requirementTypes } from '../data/content';
import { useRipple } from '../hooks/useRipple';

interface FormState {
  name: string;
  companyName: string;
  phone: string;
  requirement: string;
}

const initialForm: FormState = {
  name: '',
  companyName: '',
  phone: '',
  requirement: '',
};

export default function Contact({ reduced }: { reduced: boolean }) {
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const ripple = useRipple();

  const set =
    (key: keyof FormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      setForm((f) => ({ ...f, [key]: e.target.value }));
      setErrors((err) => ({ ...err, [key]: undefined }));
    };

  const validate = (): boolean => {
    const next: Partial<FormState> = {};
    if (form.name.trim().length < 2) next.name = 'Please enter your name.';
    if (!/^[+\d][\d\s\-()]{6,}$/.test(form.phone.trim()))
      next.phone = 'Please enter a valid phone number.';
    if (!form.requirement) next.requirement = 'Please choose a requirement type.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const text = [
      `New enquiry for ${company.name}`,
      `Name: ${form.name.trim()}`,
      `Company: ${form.companyName.trim() || '—'}`,
      `Phone: ${form.phone.trim()}`,
      `Requirement: ${form.requirement}`,
    ].join('\n');
    window.open(
      `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer',
    );
  };

  const inputCls = (hasError?: string) =>
    `w-full rounded-xl border bg-ivory px-4 py-3.5 text-plum-700 placeholder:text-plum-300 outline-none transition-all duration-300 focus:border-rani-300 focus:ring-2 focus:ring-rani-300/30 ${
      hasError ? 'border-coral-300' : 'border-plum-700/15'
    }`;

  return (
    <section id="contact" className="relative bg-plum-700 bg-weave-light py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow="Get In Touch" title="Send your fabric requirement" light />
        <div className="mt-16 grid gap-10 lg:grid-cols-5">
          {/* form */}
          <Reveal className="lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl bg-ivory p-6 shadow-lift sm:p-10"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-bold text-plum-600">
                    Name *
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={form.name}
                    onChange={set('name')}
                    placeholder="Your full name"
                    className={inputCls(errors.name)}
                  />
                  {errors.name && <p className="mt-1.5 text-sm text-coral-400">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="company" className="mb-2 block text-sm font-bold text-plum-600">
                    Company
                  </label>
                  <input
                    id="company"
                    type="text"
                    value={form.companyName}
                    onChange={set('companyName')}
                    placeholder="Your firm name"
                    className={inputCls()}
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="mb-2 block text-sm font-bold text-plum-600">
                    Phone *
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    value={form.phone}
                    onChange={set('phone')}
                    placeholder="+91 ..."
                    className={inputCls(errors.phone)}
                  />
                  {errors.phone && <p className="mt-1.5 text-sm text-coral-400">{errors.phone}</p>}
                </div>
                <div>
                  <label htmlFor="requirement" className="mb-2 block text-sm font-bold text-plum-600">
                    Requirement Type *
                  </label>
                  <select
                    id="requirement"
                    value={form.requirement}
                    onChange={set('requirement')}
                    className={`${inputCls(errors.requirement)} ${
                      form.requirement ? '' : 'text-plum-300'
                    }`}
                  >
                    <option value="" disabled>
                      Select requirement
                    </option>
                    {requirementTypes.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                  {errors.requirement && (
                    <p className="mt-1.5 text-sm text-coral-400">{errors.requirement}</p>
                  )}
                </div>
              </div>
              <button
                type="submit"
                onClick={ripple}
                className="relative mt-8 flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-rani-300 px-8 py-4 font-bold text-ivory shadow-[0_8px_30px_-8px_rgba(230,25,110,0.6)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_36px_rgba(230,25,110,0.5)] sm:w-auto"
              >
                <MessageCircle size={18} />
                Send Enquiry on WhatsApp
                <Send size={16} />
              </button>
              <p className="mt-4 text-xs text-plum-300">
                Your details are sent through WhatsApp — nothing is stored on this website.
              </p>
            </form>
          </Reveal>

          {/* details + map */}
          <div className="space-y-6 lg:col-span-2">
            <Reveal delay={0.1}>
              <div className="space-y-4 rounded-3xl border border-ivory/10 bg-plum-600/70 p-8">
                {[
                  {
                    icon: MapPin,
                    label: 'Address',
                    value: `${company.address} (full address placeholder)`,
                    href: 'https://www.google.com/maps?q=Sachin,+Surat,+Gujarat',
                  },
                  {
                    icon: Phone,
                    label: 'Phone',
                    value: `${company.phone} (placeholder)`,
                    href: company.phoneHref,
                  },
                  {
                    icon: Mail,
                    label: 'Email',
                    value: `${company.email} (placeholder)`,
                    href: `mailto:${company.email}`,
                  },
                ].map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.label === 'Address' ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    className="flex items-start gap-4 rounded-xl p-3 transition-colors duration-300 hover:bg-ivory/5"
                  >
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-marigold-300/20 text-marigold-300">
                      <item.icon size={20} />
                    </span>
                    <span>
                      <span className="block text-xs font-bold uppercase tracking-[0.2em] text-ivory/50">
                        {item.label}
                      </span>
                      <span className="mt-1 block text-sm text-ivory/90">{item.value}</span>
                    </span>
                  </a>
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="overflow-hidden rounded-3xl shadow-lift">
                <iframe
                  title="Map showing Sachin, Surat, Gujarat"
                  src={company.mapEmbed}
                  className="h-72 w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
