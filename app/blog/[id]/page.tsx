'use client';

export const dynamic = 'force-dynamic';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { supabase } from '@/lib/supabaseClient';
import type { BlogRow } from '@/types';
import { ArrowLeft, Calendar, User, Loader2, Trash2, AlertCircle } from 'lucide-react';

type BlogWithAuthor = BlogRow & { author_name?: string; author_id?: string };

export default function BlogPostPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [blog, setBlog] = useState<BlogWithAuthor | null>(null);
  const [loading, setLoading] = useState(true);
  const [isOwner, setIsOwner] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    async function fetchPost() {
      const [{ data: post }, { data: { user } }] = await Promise.all([
        supabase.from('blogs').select('*').eq('id', id).single(),
        supabase.auth.getUser(),
      ]);

      if (!post) { router.push('/blog'); return; }

      const { data: profile } = await supabase
        .from('users')
        .select('name')
        .eq('id', post.user_id)
        .single();

      setBlog({ ...post, author_name: profile?.name ?? 'Anonymous', author_id: post.user_id });
      setIsOwner(user?.id === post.user_id);
      setLoading(false);
    }
    fetchPost();
  }, [id, router]);

  const handleDelete = async () => {
    if (!confirmDelete) { setConfirmDelete(true); return; }
    setDeleting(true);
    await supabase.from('blogs').delete().eq('id', id);
    router.push('/blog');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#080808] flex items-center justify-center">
        <Loader2 size={24} className="text-white/30 animate-spin" />
      </div>
    );
  }

  if (!blog) return null;

  const date = new Date(blog.created_at).toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric',
  });

  return (
    <div className="min-h-screen bg-[#080808]">
      <Navbar />

      <article className="max-w-3xl mx-auto px-6 pt-28 pb-20">
        {/* Back */}
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-white/40 hover:text-white text-sm transition-colors mb-10 group"
        >
          <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
          Back to Blog
        </Link>

        {/* Accent line */}
        <div className="h-0.5 w-16 mb-8" style={{ background: 'linear-gradient(90deg, #E50914, transparent)' }} />

        {/* Title */}
        <h1
          className="text-white leading-tight mb-6"
          style={{
            fontFamily: "'DM Serif Display', serif",
            fontSize: 'clamp(2rem, 5vw, 3.5rem)',
            lineHeight: 1.15,
          }}
        >
          {blog.title}
        </h1>

        {/* Meta */}
        <div className="flex flex-wrap items-center gap-5 mb-10 pb-10 border-b border-white/5">
          <div className="flex items-center gap-2 text-sm text-white/40">
            <div className="w-7 h-7 rounded-full bg-[#E50914] flex items-center justify-center text-white text-xs font-bold">
              {(blog.author_name ?? 'A')[0].toUpperCase()}
            </div>
            {blog.author_name}
          </div>
          <span className="flex items-center gap-1.5 text-sm text-white/30">
            <Calendar size={13} />
            {date}
          </span>
          {isOwner && (
            <div className="ml-auto flex items-center gap-2">
              {confirmDelete && (
                <span className="text-xs text-red-400 flex items-center gap-1">
                  <AlertCircle size={11} /> Click again to confirm
                </span>
              )}
              <button
                onClick={handleDelete}
                disabled={deleting}
                className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg transition-all duration-200 ${
                  confirmDelete
                    ? 'bg-red-500 text-white'
                    : 'border border-white/10 text-white/40 hover:text-red-400 hover:border-red-400/30'
                }`}
              >
                <Trash2 size={11} />
                {deleting ? 'Deleting…' : confirmDelete ? 'Confirm Delete' : 'Delete'}
              </button>
            </div>
          )}
        </div>

        {/* Content */}
        <div
          className="prose prose-invert max-w-none"
          style={{
            color: 'rgba(245,245,245,0.7)',
            lineHeight: '1.9',
            fontSize: '1.0625rem',
            fontFamily: "'DM Sans', sans-serif",
          }}
        >
          {blog.content.split('\n').map((para, i) =>
            para.trim() ? (
              <p key={i} style={{ marginBottom: '1.5em' }}>{para}</p>
            ) : (
              <br key={i} />
            )
          )}
        </div>
      </article>

      <Footer />
    </div>
  );
}
