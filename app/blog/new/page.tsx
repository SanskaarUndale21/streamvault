'use client';

export const dynamic = 'force-dynamic';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import { supabase } from '@/lib/supabaseClient';
import { ArrowLeft, Loader2, AlertCircle, Send, Eye } from 'lucide-react';

export default function NewBlogPage() {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [preview, setPreview] = useState(false);

  useEffect(() => {
    async function checkAccess() {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { router.push('/auth/login'); return; }

      const { data: profile } = await supabase
        .from('users')
        .select('plan')
        .eq('id', user.id)
        .single();

      if (!profile || profile.plan === 'free') {
        router.push('/pricing');
        return;
      }
      setLoading(false);
    }
    checkAccess();
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) { setError('Please add a title.'); return; }
    if (!content.trim() || content.trim().length < 50) {
      setError('Content must be at least 50 characters.');
      return;
    }

    setSubmitting(true);
    setError('');

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) { router.push('/auth/login'); return; }

    const excerpt = content.trim().slice(0, 160) + (content.length > 160 ? '…' : '');

    const { data, error: insertErr } = await supabase
      .from('blogs')
      .insert({
        user_id: user.id,
        title: title.trim(),
        content: content.trim(),
        excerpt,
      })
      .select()
      .single();

    setSubmitting(false);

    if (insertErr) {
      setError(insertErr.message);
    } else {
      router.push(`/blog/${data.id}`);
    }
  };

  const wordCount = content.trim().split(/\s+/).filter(Boolean).length;

  if (loading) {
    return (
      <div className="min-h-screen bg-[#080808] flex items-center justify-center">
        <Loader2 size={24} className="text-white/30 animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#080808]">
      <Navbar />

      <div className="max-w-4xl mx-auto px-6 pt-28 pb-20">
        <div className="flex items-center justify-between mb-10">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-white/40 hover:text-white text-sm transition-colors group"
          >
            <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
            Back
          </Link>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setPreview(!preview)}
              className={`flex items-center gap-1.5 text-xs px-4 py-2 rounded-lg border transition-all duration-200 ${
                preview
                  ? 'border-[#E50914]/40 text-[#E50914] bg-[#E50914]/5'
                  : 'border-white/10 text-white/40 hover:text-white'
              }`}
            >
              <Eye size={12} />
              {preview ? 'Edit' : 'Preview'}
            </button>
          </div>
        </div>

        <div className="mb-3">
          <span className="text-[#E50914] text-xs font-semibold tracking-[0.3em] uppercase">
            New Post
          </span>
        </div>

        {preview ? (
          /* Preview mode */
          <div>
            <div className="h-0.5 w-16 mb-8" style={{ background: 'linear-gradient(90deg, #E50914, transparent)' }} />
            <h1
              className="text-white leading-tight mb-8"
              style={{ fontFamily: "'DM Serif Display', serif", fontSize: 'clamp(2rem, 5vw, 3rem)', lineHeight: 1.15 }}
            >
              {title || 'Untitled Post'}
            </h1>
            <div
              className="text-white/60 leading-relaxed"
              style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '1.0625rem', lineHeight: '1.9' }}
            >
              {content
                ? content.split('\n').map((para, i) =>
                    para.trim() ? <p key={i} style={{ marginBottom: '1.5em' }}>{para}</p> : <br key={i} />
                  )
                : <p className="text-white/20">Your content will appear here…</p>
              }
            </div>
          </div>
        ) : (
          /* Edit mode */
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Title */}
            <div>
              <textarea
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Your post title…"
                rows={2}
                className="w-full bg-transparent border-0 border-b border-white/10 text-white py-3 focus:outline-none focus:border-white/30 resize-none transition-colors placeholder:text-white/20 font-serif-display"
                style={{
                  fontFamily: "'DM Serif Display', serif",
                  fontSize: 'clamp(1.5rem, 4vw, 2.25rem)',
                  lineHeight: 1.3,
                }}
                maxLength={200}
              />
              <div className="flex justify-end mt-1">
                <span className="text-white/20 text-xs">{title.length}/200</span>
              </div>
            </div>

            {/* Content */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs text-white/30 uppercase tracking-wider font-medium">Content</label>
                <span className="text-xs text-white/20">{wordCount} words</span>
              </div>
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Write your story here… (Minimum 50 characters)"
                rows={18}
                className="input-dark w-full rounded-xl px-5 py-4 text-sm resize-none leading-relaxed"
                style={{ fontFamily: "'DM Sans', sans-serif", lineHeight: '1.8' }}
              />
            </div>

            {/* Error */}
            {error && (
              <div className="flex items-center gap-2 text-red-400 text-xs p-3 rounded-xl bg-red-400/8 border border-red-400/15">
                <AlertCircle size={13} />
                {error}
              </div>
            )}

            {/* Submit */}
            <div className="flex items-center justify-between pt-2">
              <p className="text-white/25 text-xs">
                {content.length < 50
                  ? `${50 - content.trim().length} more characters needed`
                  : '✓ Ready to publish'}
              </p>
              <button
                type="submit"
                disabled={submitting}
                className="btn-red flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold"
              >
                {submitting ? (
                  <>
                    <Loader2 size={14} className="animate-spin" />
                    Publishing…
                  </>
                ) : (
                  <>
                    <Send size={14} />
                    Publish Post
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
