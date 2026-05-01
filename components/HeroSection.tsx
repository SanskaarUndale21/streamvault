'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowRight, Play } from 'lucide-react';

export default function HeroSection() {
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-up');
          }
        });
      },
      { threshold: 0.1 }
    );

    const el = titleRef.current;
    if (el) observer.observe(el);
    return () => { if (el) observer.unobserve(el); };
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background layers */}
      <div className="absolute inset-0 bg-[#080808]" />

      {/* Gradient orbs */}
      <div
        className="absolute top-[-10%] left-[-5%] w-[600px] h-[600px] rounded-full opacity-20 blur-[120px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, #E50914 0%, transparent 70%)' }}
      />
      <div
        className="absolute bottom-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full opacity-15 blur-[100px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, #C8A050 0%, transparent 70%)' }}
      />
      <div
        className="absolute top-[40%] right-[20%] w-[300px] h-[300px] rounded-full opacity-10 blur-[80px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, #0EA5E9 0%, transparent 70%)' }}
      />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Scanline accent */}
      <div
        className="absolute top-0 left-0 right-0 h-px opacity-30"
        style={{ background: 'linear-gradient(90deg, transparent, #E50914 50%, transparent)' }}
      />

      {/* Main content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-24 pb-20 text-center">
        {/* Eyebrow label */}
        <div className="inline-flex items-center gap-2 glass border border-white/10 rounded-full px-4 py-1.5 mb-8 animate-fade-up delay-100">
          <span className="w-2 h-2 rounded-full bg-[#E50914] animate-pulse-red" />
          <span className="text-xs font-medium text-white/70 tracking-widest uppercase">
            Now in Open Beta
          </span>
        </div>

        {/* Main title */}
        <h1
          ref={titleRef}
          className="mb-6 leading-none tracking-tight"
          style={{
            fontFamily: "'Bebas Neue', cursive",
            letterSpacing: '0.04em',
            fontSize: 'clamp(4rem, 12vw, 10rem)',
          }}
        >
          <span className="block text-white animate-fade-up delay-200">Stream.</span>
          <span className="block animate-fade-up delay-300" style={{
            background: 'linear-gradient(135deg, #FF3A44 0%, #E50914 40%, #FF8C8C 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>
            Create.
          </span>
          <span className="block text-white animate-fade-up delay-400">Dominate.</span>
        </h1>

        {/* Subtitle */}
        <p className="max-w-2xl mx-auto text-white/50 text-lg md:text-xl font-light leading-relaxed mb-12 animate-fade-up delay-500"
          style={{ fontFamily: "'DM Sans', sans-serif" }}
        >
          The platform where ambitious creators unlock premium content, build audiences,
          and scale without limits. Three tiers. Zero compromises.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up delay-600">
          <Link
            href="/auth/signup"
            className="btn-red flex items-center gap-2 px-8 py-4 rounded-xl text-base font-semibold w-full sm:w-auto justify-center"
          >
            Start Free Today
            <ArrowRight size={18} />
          </Link>
          <Link
            href="/#features"
            className="btn-outline flex items-center gap-2 px-8 py-4 rounded-xl text-base font-medium w-full sm:w-auto justify-center"
          >
            <Play size={16} className="fill-white/50 text-white/50" />
            See How It Works
          </Link>
        </div>

        {/* Social proof strip */}
        <div className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-8 animate-fade-up delay-700">
          <div className="flex -space-x-3">
            {['#E50914', '#C8A050', '#0EA5E9', '#10B981', '#8B5CF6'].map((color, i) => (
              <div
                key={i}
                className="w-9 h-9 rounded-full border-2 border-[#080808] flex items-center justify-center text-xs font-bold text-white"
                style={{ background: color, zIndex: 5 - i }}
              >
                {['A', 'B', 'C', 'D', 'E'][i]}
              </div>
            ))}
          </div>
          <div className="text-center sm:text-left">
            <div className="text-white font-semibold text-sm">12,000+ creators</div>
            <div className="text-white/40 text-xs">already streaming on StreamVault</div>
          </div>
          <div className="hidden sm:block w-px h-8 bg-white/10" />
          <div className="flex items-center gap-1">
            {[1,2,3,4,5].map(i => (
              <svg key={i} viewBox="0 0 12 12" className="w-4 h-4 fill-[#C8A050]">
                <path d="M6 1l1.5 3 3.5.5-2.5 2.5.5 3.5L6 9l-3 1.5.5-3.5L1 4.5l3.5-.5z" />
              </svg>
            ))}
            <span className="ml-1 text-white/50 text-xs">4.9 / 5</span>
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, transparent, #080808)' }}
      />

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-float">
        <span className="text-white/30 text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-white/30 to-transparent" />
      </div>
    </section>
  );
}
