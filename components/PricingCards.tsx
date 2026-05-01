'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Check, X, Sparkles, ArrowRight } from 'lucide-react';
import { PLANS } from '@/types';
import clsx from 'clsx';

function PricingCard({
  plan,
  index,
  isAnnual,
}: {
  plan: (typeof PLANS)[0];
  index: number;
  isAnnual: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const price = isAnnual ? Math.floor(plan.price * 0.75) : plan.price;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            if (ref.current) {
              ref.current.style.opacity = '1';
              ref.current.style.transform = 'translateY(0)';
            }
          }, index * 120);
        }
      },
      { threshold: 0.1 }
    );
    const el = ref.current;
    if (el) observer.observe(el);
    return () => { if (el) observer.unobserve(el); };
  }, [index]);

  const colorMap = {
    free: { border: '#2A2A2A', bg: '#111111', accent: '#6B7280' },
    basic: { border: 'rgba(14,165,233,0.3)', bg: 'rgba(14,165,233,0.04)', accent: '#0EA5E9' },
    premium: { border: 'rgba(200,160,80,0.4)', bg: 'rgba(200,160,80,0.05)', accent: '#C8A050' },
  };
  const colors = colorMap[plan.id];

  return (
    <div
      ref={ref}
      className="relative rounded-2xl p-8 transition-all duration-700 flex flex-col"
      style={{
        opacity: 0,
        transform: 'translateY(40px)',
        background: plan.highlighted
          ? 'linear-gradient(145deg, #1A1208 0%, #111111 100%)'
          : colors.bg,
        border: `1px solid ${colors.border}`,
        boxShadow: plan.highlighted
          ? `0 0 60px rgba(200,160,80,0.15), 0 40px 80px rgba(0,0,0,0.4)`
          : '0 20px 40px rgba(0,0,0,0.2)',
      }}
    >
      {/* Featured badge */}
      {plan.badge && (
        <div
          className="absolute -top-3.5 left-1/2 -translate-x-1/2 flex items-center gap-1 px-4 py-1 rounded-full text-xs font-semibold"
          style={{
            background: plan.id === 'premium'
              ? 'linear-gradient(135deg, #C8A050, #E2C07A)'
              : 'linear-gradient(135deg, #0EA5E9, #38BDF8)',
            color: '#080808',
          }}
        >
          {plan.id === 'premium' && <Sparkles size={10} />}
          {plan.badge}
        </div>
      )}

      {/* Plan name */}
      <div className="mb-6">
        <span
          className="text-xs font-semibold tracking-[0.2em] uppercase"
          style={{ color: colors.accent }}
        >
          {plan.name}
        </span>
      </div>

      {/* Price */}
      <div className="mb-2 flex items-end gap-2">
        <span
          className="text-white leading-none"
          style={{
            fontFamily: "'Bebas Neue', cursive",
            fontSize: '4rem',
            letterSpacing: '0.02em',
          }}
        >
          ${price}
        </span>
        {price > 0 && (
          <span className="text-white/40 text-sm mb-3">/ mo</span>
        )}
      </div>
      {isAnnual && plan.price > 0 && (
        <div className="mb-1">
          <span className="text-xs text-green-400 font-medium">
            Save ${(plan.price - price) * 12}/yr with annual
          </span>
        </div>
      )}

      <p className="text-white/40 text-sm leading-relaxed mb-8">{plan.description}</p>

      {/* CTA */}
      <Link
        href={plan.id === 'free' ? '/auth/signup' : `/pricing?plan=${plan.id}`}
        className={clsx(
          'flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-sm transition-all duration-300 mb-8 group',
          plan.highlighted
            ? 'text-[#080808]'
            : 'border border-white/10 text-white hover:border-white/30 hover:bg-white/5'
        )}
        style={
          plan.highlighted
            ? {
                background: 'linear-gradient(135deg, #C8A050, #E2C07A)',
                boxShadow: '0 0 20px rgba(200,160,80,0.3)',
              }
            : {}
        }
      >
        {plan.id === 'free' ? 'Start Free' : `Get ${plan.name}`}
        <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
      </Link>

      {/* Divider */}
      <div className="w-full h-px bg-white/5 mb-8" />

      {/* Features */}
      <ul className="space-y-3.5 flex-1">
        {plan.features.map((feature) => (
          <li
            key={feature.label}
            className={clsx('flex items-start gap-3 text-sm', feature.included ? 'text-white/70' : 'text-white/20')}
          >
            <span
              className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
              style={{
                background: feature.included ? `${colors.accent}20` : 'transparent',
                border: feature.included ? `1px solid ${colors.accent}40` : '1px solid rgba(255,255,255,0.1)',
              }}
            >
              {feature.included
                ? <Check size={10} style={{ color: colors.accent }} strokeWidth={3} />
                : <X size={10} className="text-white/20" strokeWidth={3} />
              }
            </span>
            {feature.label}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function PricingCards({ compact = false }: { compact?: boolean }) {
  const [isAnnual, setIsAnnual] = useState(false);
  const titleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (compact) return;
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
  }, [compact]);

  return (
    <section id="pricing" className="relative py-32 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at 50% 100%, rgba(200,160,80,0.05) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {!compact && (
          <div ref={titleRef} className="text-center mb-16">
            <div
              data-reveal
              className="inline-block mb-4"
              style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.6s ease' }}
            >
              <span className="text-[#C8A050] text-xs font-semibold tracking-[0.3em] uppercase">
                Simple Pricing
              </span>
            </div>
            <h2
              data-reveal
              className="text-white mb-4"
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
              Choose Your
              <span
                style={{
                  background: 'linear-gradient(135deg, #E2C07A 0%, #C8A050 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  marginLeft: '0.2em',
                }}
              >
                Level
              </span>
            </h2>
            <p
              data-reveal
              className="text-white/40 max-w-lg mx-auto text-base"
              style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.8s ease' }}
            >
              Start free, scale when ready. No hidden fees, no lock-in.
            </p>
          </div>
        )}

        {/* Billing toggle */}
        <div className="flex items-center justify-center gap-4 mb-12">
          <span className={clsx('text-sm font-medium', !isAnnual ? 'text-white' : 'text-white/40')}>
            Monthly
          </span>
          <button
            onClick={() => setIsAnnual(!isAnnual)}
            className="relative w-12 h-6 rounded-full transition-colors duration-300"
            style={{ background: isAnnual ? '#C8A050' : '#2A2A2A' }}
          >
            <span
              className="absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform duration-300"
              style={{ transform: isAnnual ? 'translateX(24px)' : 'translateX(0)' }}
            />
          </button>
          <span className={clsx('text-sm font-medium', isAnnual ? 'text-white' : 'text-white/40')}>
            Annual
            <span className="ml-2 text-xs text-green-400 font-semibold">Save 25%</span>
          </span>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {PLANS.map((plan, i) => (
            <PricingCard key={plan.id} plan={plan} index={i} isAnnual={isAnnual} />
          ))}
        </div>

        {/* Money back guarantee */}
        <p className="text-center text-white/30 text-xs mt-10">
          14-day money back guarantee on paid plans · No questions asked
        </p>
      </div>
    </section>
  );
}
