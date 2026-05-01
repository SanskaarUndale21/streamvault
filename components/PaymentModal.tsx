'use client';

import { useState } from 'react';
import { X, CreditCard, Lock, CheckCircle, Loader2, AlertCircle } from 'lucide-react';
import { supabase } from '@/lib/supabaseClient';
import type { Plan } from '@/types';
import clsx from 'clsx';

interface PaymentModalProps {
  plan: Plan;
  price: number;
  onClose: () => void;
  onSuccess: (plan: Plan) => void;
}

type Step = 'form' | 'processing' | 'success' | 'error';

export default function PaymentModal({ plan, price, onClose, onSuccess }: PaymentModalProps) {
  const [step, setStep] = useState<Step>('form');
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    name: '',
    number: '',
    expiry: '',
    cvc: '',
  });

  const formatCardNumber = (val: string) =>
    val.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim();

  const formatExpiry = (val: string) => {
    const digits = val.replace(/\D/g, '').slice(0, 4);
    if (digits.length >= 3) return `${digits.slice(0, 2)} / ${digits.slice(2)}`;
    return digits;
  };

  const handleChange = (field: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value;
    if (field === 'number') value = formatCardNumber(value);
    if (field === 'expiry') value = formatExpiry(value);
    if (field === 'cvc') value = value.replace(/\D/g, '').slice(0, 4);
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const digits = form.number.replace(/\s/g, '');
    if (digits.length < 16) { setError('Enter a valid 16-digit card number.'); return; }
    if (!form.expiry.includes('/')) { setError('Enter a valid expiry date.'); return; }
    if (form.cvc.length < 3) { setError('Enter a valid CVV.'); return; }
    if (!form.name.trim()) { setError('Enter the cardholder name.'); return; }
    setError('');
    setStep('processing');

    // Simulate payment processing delay
    await new Promise((r) => setTimeout(r, 2200));

    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('Not authenticated');

      const last4 = digits.slice(-4);

      // Insert payment record
      const { error: payErr } = await supabase.from('payments').insert({
        user_id: user.id,
        plan,
        card_last4: last4,
        status: 'success',
      });
      if (payErr) throw payErr;

      // Update user plan
      const { error: userErr } = await supabase
        .from('users')
        .update({ plan })
        .eq('id', user.id);
      if (userErr) throw userErr;

      setStep('success');
      setTimeout(() => onSuccess(plan), 1500);
    } catch (err: unknown) {
      setStep('error');
      setError(err instanceof Error ? err.message : 'Payment failed. Try again.');
    }
  };

  const planNames = { free: 'Free', basic: 'Basic', premium: 'Premium' } as const;
  const planColors = {
    free: '#6B7280',
    basic: '#0EA5E9',
    premium: '#C8A050',
  } as const;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />

      {/* Modal */}
      <div
        className="relative w-full max-w-md rounded-2xl overflow-hidden"
        style={{ background: '#111111', border: '1px solid #2A2A2A' }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/5">
          <div>
            <h2 className="text-white font-semibold text-base">Complete Your Purchase</h2>
            <p className="text-white/40 text-xs mt-0.5">
              Upgrading to{' '}
              <span style={{ color: planColors[plan] }} className="font-semibold">
                {planNames[plan]}
              </span>
              {' '}— ${price}/month
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg border border-white/10 flex items-center justify-center text-white/40 hover:text-white transition-colors"
          >
            <X size={14} />
          </button>
        </div>

        <div className="p-6">
          {step === 'form' && (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Card Number */}
              <div>
                <label className="block text-xs text-white/40 mb-1.5 font-medium">Card Number</label>
                <div className="relative">
                  <input
                    type="text"
                    value={form.number}
                    onChange={handleChange('number')}
                    placeholder="1234 5678 9012 3456"
                    className="input-dark w-full rounded-xl px-4 py-3 pr-11 text-sm"
                    inputMode="numeric"
                  />
                  <CreditCard size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-white/20" />
                </div>
              </div>

              {/* Name */}
              <div>
                <label className="block text-xs text-white/40 mb-1.5 font-medium">Cardholder Name</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={handleChange('name')}
                  placeholder="John Doe"
                  className="input-dark w-full rounded-xl px-4 py-3 text-sm"
                />
              </div>

              {/* Expiry + CVV */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-white/40 mb-1.5 font-medium">Expiry</label>
                  <input
                    type="text"
                    value={form.expiry}
                    onChange={handleChange('expiry')}
                    placeholder="MM / YY"
                    className="input-dark w-full rounded-xl px-4 py-3 text-sm"
                    inputMode="numeric"
                  />
                </div>
                <div>
                  <label className="block text-xs text-white/40 mb-1.5 font-medium">CVV</label>
                  <input
                    type="text"
                    value={form.cvc}
                    onChange={handleChange('cvc')}
                    placeholder="123"
                    className="input-dark w-full rounded-xl px-4 py-3 text-sm"
                    inputMode="numeric"
                  />
                </div>
              </div>

              {error && (
                <div className="flex items-center gap-2 text-red-400 text-xs p-3 rounded-lg bg-red-400/10 border border-red-400/20">
                  <AlertCircle size={14} />
                  {error}
                </div>
              )}

              {/* Security note */}
              <div className="flex items-center gap-2 text-white/25 text-xs">
                <Lock size={12} />
                This is a demo payment. No real charges are made.
              </div>

              <button
                type="submit"
                className="btn-red w-full py-3.5 rounded-xl font-semibold text-sm"
              >
                Pay ${price}/month
              </button>
            </form>
          )}

          {step === 'processing' && (
            <div className="py-12 flex flex-col items-center gap-4">
              <div className="relative">
                <div
                  className="w-16 h-16 rounded-full border-2 border-white/10 animate-spin"
                  style={{ borderTopColor: '#E50914' }}
                />
                <CreditCard size={20} className="absolute inset-0 m-auto text-white/30" />
              </div>
              <p className="text-white/60 text-sm">Processing payment…</p>
              <p className="text-white/30 text-xs">Please don't close this window</p>
            </div>
          )}

          {step === 'success' && (
            <div className="py-12 flex flex-col items-center gap-4">
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center"
                style={{ background: 'rgba(16,185,129,0.15)', border: '1px solid rgba(16,185,129,0.3)' }}
              >
                <CheckCircle size={28} className="text-green-400" />
              </div>
              <p className="text-white font-semibold">Payment Successful!</p>
              <p className="text-white/40 text-sm text-center">
                Your plan has been upgraded to{' '}
                <span style={{ color: planColors[plan] }} className="font-semibold">
                  {planNames[plan]}
                </span>
                .
              </p>
            </div>
          )}

          {step === 'error' && (
            <div className="py-8 flex flex-col items-center gap-4">
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center"
                style={{ background: 'rgba(229,9,20,0.15)', border: '1px solid rgba(229,9,20,0.3)' }}
              >
                <AlertCircle size={28} className="text-red-400" />
              </div>
              <p className="text-white font-semibold">Something went wrong</p>
              <p className="text-white/40 text-sm text-center">{error}</p>
              <button
                onClick={() => setStep('form')}
                className="btn-outline px-6 py-2 rounded-xl text-sm mt-2"
              >
                Try Again
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
