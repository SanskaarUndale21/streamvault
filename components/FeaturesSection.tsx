'use client';

import { useEffect, useRef } from 'react';
import { Shield, Zap, BookOpen, BarChart3, Globe, Headphones } from 'lucide-react';

const features = [
  {
    icon: Zap,
    color: '#E50914',
    title: 'Instant Access',
    description:
      'Zero waiting time. Sign up and unlock your tier immediately. Your content, your rules, your schedule.',
  },
  {
    icon: Shield,
    color: '#0EA5E9',
    title: 'Secure by Design',
    description:
      'Enterprise-grade Supabase authentication. Your data lives behind row-level security policies — always.',
  },
  {
    icon: BookOpen,
    color: '#C8A050',
    title: 'Creator Blog',
    description:
      'Publish rich articles, build your audience, and monetize your expertise. Basic and Premium unlock full posting rights.',
  },
  {
    icon: BarChart3,
    color: '#10B981',
    title: 'Deep Analytics',
    description:
      'Track reads, engagement, and subscriber growth. Premium users get the full intelligence suite.',
  },
  {
    icon: Globe,
    color: '#8B5CF6',
    title: 'Global CDN',
    description:
      'Content served at the edge. Sub-100ms load times worldwide, no matter where your audience lives.',
  },
  {
    icon: Headphones,
    color: '#F59E0B',
    title: 'Priority Support',
    description:
      "Premium subscribers get 24/7 dedicated support. We're always on when you need us most.",
  },
];

function FeatureCard({
  icon: Icon,
  color,
  title,
  description,
  index,
}: (typeof features)[0] & { index: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add('opacity-100', 'translate-y-0');
            entry.target.classList.remove('opacity-0', 'translate-y-8');
          }, index * 80);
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
      className="card-dark rounded-2xl p-7 opacity-0 translate-y-8 transition-all duration-700 group cursor-default"
    >
      {/* Icon */}
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-110"
        style={{
          background: `${color}18`,
          border: `1px solid ${color}30`,
        }}
      >
        <Icon size={22} style={{ color }} strokeWidth={1.5} />
      </div>

      {/* Content */}
      <h3
        className="text-white text-lg font-semibold mb-2"
        style={{ fontFamily: "'DM Sans', sans-serif" }}
      >
        {title}
      </h3>
      <p className="text-white/50 text-sm leading-relaxed">{description}</p>

      {/* Hover accent line */}
      <div
        className="mt-5 h-px w-0 group-hover:w-full transition-all duration-500 rounded-full"
        style={{ background: `linear-gradient(90deg, ${color}, transparent)` }}
      />
    </div>
  );
}

export default function FeaturesSection() {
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
    <section id="features" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[#080808]" />
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-32 opacity-30"
        style={{ background: 'linear-gradient(to bottom, transparent, #E50914)' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div ref={titleRef} className="text-center mb-20">
          <div
            data-reveal
            className="inline-block mb-4"
            style={{
              opacity: 0,
              transform: 'translateY(20px)',
              transition: 'all 0.6s ease',
            }}
          >
            <span className="text-[#E50914] text-xs font-semibold tracking-[0.3em] uppercase">
              Platform Features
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
            Built For
            <span
              style={{
                background: 'linear-gradient(135deg, #FF3A44 0%, #E50914 50%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                marginLeft: '0.2em',
              }}
            >
              Creators
            </span>
          </h2>

          <p
            data-reveal
            className="max-w-xl mx-auto text-white/40 text-base leading-relaxed"
            style={{
              opacity: 0,
              transform: 'translateY(20px)',
              transition: 'all 0.8s ease',
            }}
          >
            Every feature was designed around one question: what does a serious creator
            actually need to grow?
          </p>
        </div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feature, i) => (
            <FeatureCard key={feature.title} {...feature} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
