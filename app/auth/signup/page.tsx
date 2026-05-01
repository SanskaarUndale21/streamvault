'use client';

export const dynamic = 'force-dynamic';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabaseClient';
import { Zap, Mail, Lock, User, AlertCircle, Loader2, Eye, EyeOff, CheckCircle } from 'lucide-react';

export default function SignupPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const passwordStrength = (p: string) => {
    if (p.length === 0) return 0;
    let score = 0;
    if (p.length >= 8) score++;
    if (/[A-Z]/.test(p)) score++;
    if (/[0-9]/.test(p)) score++;
    if (/[^A-Za-z0-9]/.test(p)) score++;
    return score;
  };

  const strength = passwordStrength(form.password);
  const strengthColors = ['', '#E50914', '#F59E0B', '#10B981', '#10B981'];
  const strengthLabels = ['', 'Weak', 'Fair', 'Good', 'Strong'];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.password) { setError('Please fill in all fields.'); return; }
    if (form.password !== form.confirm) { setError('Passwords do not match.'); return; }
    if (form.password.length < 6) { setError('Password must be at least 6 characters.'); return; }

    setLoading(true);
    setError('');

    const { data, error: authErr } = await supabase.auth.signUp({
      email: form.email,
      password: form.password,
      options: { data: { name: form.name } },
    });

    if (authErr) {
      setLoading(false);
      setError(authErr.message);
      return;
    }

    if (data.user) {
      // Create user profile record
      await supabase.from('users').insert({
        id: data.user.id,
        email: form.email,
        name: form.name,
        plan: 'free',
      });

      if (data.session) {
        // Auto-confirmed (email confirmation disabled)
        router.push('/dashboard');
      } else {
        setLoading(false);
        setSuccess(true);
      }
    }
  };

  if (success) {
    return (
      <div className="min-h-screen bg-[#080808] flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6"
            style={{ background: 'rgba(16,185,129,0.15)', border: '1px solid rgba(16,185,129,0.3)' }}
          >
            <CheckCircle size={36} className="text-green-400" />
          </div>
          <h2
            className="text-white mb-3 text-4xl"
            style={{ fontFamily: "'Bebas Neue', cursive", letterSpacing: '0.04em' }}
          >
            Check Your Email
          </h2>
          <p className="text-white/40 text-sm leading-relaxed mb-8">
            We sent a confirmation link to <span className="text-white/70">{form.email}</span>.
            Click it to activate your account and start streaming.
          </p>
          <Link href="/auth/login" className="btn-red inline-block px-8 py-3 rounded-xl font-semibold text-sm">
            Go to Login
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#080808] flex items-center justify-center relative overflow-hidden px-4 py-10">
      {/* Background orbs */}
      <div
        className="absolute top-[-15%] left-[-8%] w-[500px] h-[500px] rounded-full opacity-15 blur-[120px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, #E50914, transparent)' }}
      />
      <div
        className="absolute bottom-[-15%] right-[-8%] w-[400px] h-[400px] rounded-full opacity-10 blur-[100px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, #0EA5E9, transparent)' }}
      />

      <div className="relative z-10 w-full max-w-md">
        <Link href="/" className="flex items-center justify-center gap-2 mb-10 group w-fit mx-auto">
          <div className="w-9 h-9 rounded-xl bg-[#E50914] flex items-center justify-center transition-all duration-300 group-hover:shadow-[0_0_20px_rgba(229,9,20,0.6)]">
            <Zap size={18} className="text-white fill-white" />
          </div>
          <span
            className="text-white text-2xl"
            style={{ fontFamily: "'Bebas Neue', cursive", letterSpacing: '0.12em' }}
          >
            StreamVault
          </span>
        </Link>

        <div className="rounded-2xl p-8" style={{ background: '#111111', border: '1px solid #2A2A2A' }}>
          <div className="mb-8">
            <h1
              className="text-white text-3xl mb-1"
              style={{ fontFamily: "'Bebas Neue', cursive", letterSpacing: '0.04em' }}
            >
              Create Account
            </h1>
            <p className="text-white/40 text-sm">Start streaming for free — no card needed</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Name */}
            <div>
              <label className="block text-xs text-white/40 mb-1.5 font-medium uppercase tracking-wider">
                Full Name
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="John Doe"
                  className="input-dark w-full rounded-xl px-4 py-3 pl-11 text-sm"
                />
                <User size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/25" />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-xs text-white/40 mb-1.5 font-medium uppercase tracking-wider">
                Email
              </label>
              <div className="relative">
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className="input-dark w-full rounded-xl px-4 py-3 pl-11 text-sm"
                  autoComplete="email"
                />
                <Mail size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/25" />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-xs text-white/40 mb-1.5 font-medium uppercase tracking-wider">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPass ? 'text' : 'password'}
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  placeholder="Min. 6 characters"
                  className="input-dark w-full rounded-xl px-4 py-3 pl-11 pr-11 text-sm"
                />
                <Lock size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/25" />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-white/25 hover:text-white/60 transition-colors"
                >
                  {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
              {/* Strength bar */}
              {form.password && (
                <div className="mt-2 space-y-1">
                  <div className="flex gap-1">
                    {[1, 2, 3, 4].map((i) => (
                      <div
                        key={i}
                        className="h-1 flex-1 rounded-full transition-all duration-300"
                        style={{ background: i <= strength ? strengthColors[strength] : '#2A2A2A' }}
                      />
                    ))}
                  </div>
                  <p className="text-xs" style={{ color: strengthColors[strength] }}>
                    {strengthLabels[strength]}
                  </p>
                </div>
              )}
            </div>

            {/* Confirm */}
            <div>
              <label className="block text-xs text-white/40 mb-1.5 font-medium uppercase tracking-wider">
                Confirm Password
              </label>
              <div className="relative">
                <input
                  type="password"
                  value={form.confirm}
                  onChange={(e) => setForm({ ...form, confirm: e.target.value })}
                  placeholder="••••••••"
                  className="input-dark w-full rounded-xl px-4 py-3 pl-11 text-sm"
                />
                <Lock size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/25" />
                {form.confirm && (
                  <span className="absolute right-4 top-1/2 -translate-y-1/2">
                    {form.password === form.confirm
                      ? <CheckCircle size={14} className="text-green-400" />
                      : <AlertCircle size={14} className="text-red-400" />
                    }
                  </span>
                )}
              </div>
            </div>

            {/* Error */}
            {error && (
              <div className="flex items-center gap-2 text-red-400 text-xs p-3 rounded-xl bg-red-400/8 border border-red-400/15">
                <AlertCircle size={13} className="flex-shrink-0" />
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn-red w-full py-3.5 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 mt-2"
            >
              {loading ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Creating account…
                </>
              ) : (
                'Create Free Account'
              )}
            </button>
          </form>

          <div className="flex items-center gap-4 my-6">
            <div className="flex-1 h-px bg-white/5" />
            <span className="text-white/20 text-xs">or</span>
            <div className="flex-1 h-px bg-white/5" />
          </div>

          <p className="text-center text-sm text-white/40">
            Already have an account?{' '}
            <Link href="/auth/login" className="text-[#E50914] hover:text-red-400 font-medium transition-colors">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
