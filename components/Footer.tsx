import Link from 'next/link';
import { Zap, Code2, MessageSquare, Camera } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/5 bg-[#080808]">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-16">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4 w-fit group">
              <div className="w-8 h-8 rounded-lg bg-[#E50914] flex items-center justify-center">
                <Zap size={16} className="text-white fill-white" />
              </div>
              <span
                className="text-white text-xl"
                style={{ fontFamily: "'Bebas Neue', cursive", letterSpacing: '0.12em' }}
              >
                StreamVault
              </span>
            </Link>
            <p className="text-white/30 text-sm leading-relaxed max-w-xs mb-6">
              The premium creator platform where ambition meets infrastructure.
              Build audiences. Scale subscriptions. Ship faster.
            </p>
            <div className="flex items-center gap-3">
              {[
                { icon: Code2, label: 'GitHub' },
                { icon: MessageSquare, label: 'Twitter' },
                { icon: Camera, label: 'Instagram' },
              ].map(({ icon: Icon, label }) => (
                <button
                  key={label}
                  aria-label={label}
                  className="w-9 h-9 rounded-lg border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:border-white/30 transition-all duration-200"
                >
                  <Icon size={16} />
                </button>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white text-xs font-semibold tracking-[0.2em] uppercase mb-5">Platform</h4>
            <ul className="space-y-3">
              {['Features', 'Pricing', 'Blog', 'FAQ'].map((item) => (
                <li key={item}>
                  <Link
                    href={item === 'Features' ? '/#features' : `/${item.toLowerCase()}`}
                    className="text-white/40 text-sm hover:text-white transition-colors duration-200"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white text-xs font-semibold tracking-[0.2em] uppercase mb-5">Account</h4>
            <ul className="space-y-3">
              {[
                { label: 'Sign Up', href: '/auth/signup' },
                { label: 'Sign In', href: '/auth/login' },
                { label: 'Dashboard', href: '/dashboard' },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-white/40 text-sm hover:text-white transition-colors duration-200"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/20 text-xs">
            © {year} StreamVault. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {['Privacy', 'Terms', 'Cookies'].map((item) => (
              <Link key={item} href="#" className="text-white/20 text-xs hover:text-white/50 transition-colors">
                {item}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
