'use client';

import { useState, useRef, useEffect } from 'react';
import { Plus, Minus } from 'lucide-react';
import clsx from 'clsx';

const faqs = [
  {
    q: 'How does StreamVault\'s subscription model work?',
    a: 'StreamVault offers three tiers: Free (read-only access), Basic ($9/mo — full creator access), and Premium ($19/mo — everything plus analytics, API, and priority support). You can upgrade or downgrade anytime from your dashboard.',
  },
  {
    q: 'Is the payment system secure?',
    a: 'This platform uses a simulated payment flow for demonstration purposes. Card details you enter are stored only as the last 4 digits — never the full number. In production, we\'d integrate Stripe for PCI-compliant processing.',
  },
  {
    q: 'Can I cancel my subscription at any time?',
    a: 'Absolutely. There are no lock-in contracts. Cancel from your dashboard settings and you\'ll retain access until the end of your billing period.',
  },
  {
    q: 'What can I do with the Free tier?',
    a: 'Free users can read all blog posts, browse the platform, and access the dashboard with limited views. Creating and publishing blog posts requires Basic or Premium.',
  },
  {
    q: 'How does blog creation work?',
    a: 'Basic and Premium subscribers can write, format, and publish blog posts directly from their dashboard. Posts are stored in Supabase and instantly visible to all users.',
  },
  {
    q: 'Can I upgrade from Basic to Premium mid-cycle?',
    a: 'Yes — upgrades are immediate. You\'ll be charged a prorated amount for the remainder of your current billing cycle.',
  },
  {
    q: 'What is the difference between Basic and Premium?',
    a: 'Both allow blog creation. Premium adds advanced analytics, content scheduling, 24/7 priority support, API access, custom branding, and unlimited posts. It\'s designed for serious creators and teams.',
  },
  {
    q: 'Is there an API available?',
    a: 'API access is included in the Premium tier, allowing you to programmatically manage content, retrieve analytics data, and integrate StreamVault with your existing tools.',
  },
];

function FAQItem({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            if (ref.current) {
              ref.current.style.opacity = '1';
              ref.current.style.transform = 'translateY(0)';
            }
          }, index * 60);
        }
      },
      { threshold: 0.1 }
    );
    const el = ref.current;
    if (el) observer.observe(el);
    return () => { if (el) observer.unobserve(el); };
  }, [index]);

  return (
    <div
      ref={ref}
      className="border border-white/5 rounded-xl overflow-hidden transition-all duration-700"
      style={{ opacity: 0, transform: 'translateY(20px)', background: '#111111' }}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-6 py-5 text-left group"
      >
        <span className={clsx(
          'font-medium text-sm leading-relaxed transition-colors duration-200 pr-4',
          open ? 'text-white' : 'text-white/70 group-hover:text-white'
        )}>
          {q}
        </span>
        <span
          className="flex-shrink-0 w-7 h-7 rounded-lg flex items-center justify-center transition-all duration-300"
          style={{
            background: open ? '#E50914' : 'rgba(255,255,255,0.05)',
            border: `1px solid ${open ? '#E50914' : 'rgba(255,255,255,0.08)'}`,
          }}
        >
          {open
            ? <Minus size={12} className="text-white" strokeWidth={2.5} />
            : <Plus size={12} className="text-white/60" strokeWidth={2.5} />
          }
        </span>
      </button>

      <div
        className="overflow-hidden transition-all duration-400 ease-in-out"
        style={{ maxHeight: open ? '200px' : '0' }}
      >
        <p className="px-6 pb-5 text-sm text-white/40 leading-relaxed">{a}</p>
      </div>
    </div>
  );
}

export default function FAQSection() {
  const titleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll('[data-reveal]').forEach((el, i) => {
            setTimeout(() => {
              (el as HTMLElement).style.opacity = '1';
              (el as HTMLElement).style.transform = 'none';
            }, i * 100);
          });
        }
      },
      { threshold: 0.1 }
    );
    const el = titleRef.current;
    if (el) observer.observe(el);
    return () => { if (el) observer.unobserve(el); };
  }, []);

  return (
    <section id="faq" className="relative py-32 overflow-hidden">
      <div
        className="absolute left-0 top-1/2 -translate-y-1/2 w-[300px] h-[400px] pointer-events-none opacity-10 blur-[80px]"
        style={{ background: 'radial-gradient(ellipse, #E50914, transparent)' }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-6">
        <div ref={titleRef} className="text-center mb-16">
          <div
            data-reveal
            className="inline-block mb-4"
            style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.6s ease' }}
          >
            <span className="text-[#E50914] text-xs font-semibold tracking-[0.3em] uppercase">
              Got Questions?
            </span>
          </div>
          <h2
            data-reveal
            className="text-white"
            style={{
              fontFamily: "'Bebas Neue', cursive",
              fontSize: 'clamp(2.5rem, 6vw, 5rem)',
              letterSpacing: '0.04em',
              lineHeight: 1,
              opacity: 0,
              transform: 'translateY(30px)',
              transition: 'all 0.7s ease',
            }}
          >
            Frequently Asked
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <FAQItem key={i} q={faq.q} a={faq.a} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
