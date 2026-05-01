'use client';

export const dynamic = 'force-dynamic';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BlogCard from '@/components/BlogCard';
import { supabase } from '@/lib/supabaseClient';
import type { BlogRow } from '@/types';
import { Plus, Loader2, BookOpen, Search } from 'lucide-react';

type BlogWithAuthor = BlogRow & { author_name?: string };

export default function BlogPage() {
  const [blogs, setBlogs] = useState<BlogWithAuthor[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [canPost, setCanPost] = useState(false);

  useEffect(() => {
    async function fetchBlogs() {
      const [{ data: posts }, { data: { user } }] = await Promise.all([
        supabase.from('blogs').select('*').order('created_at', { ascending: false }),
        supabase.auth.getUser(),
      ]);

      if (posts) {
        // Fetch author names
        const userIds = [...new Set(posts.map((p) => p.user_id))];
        const { data: profiles } = await supabase
          .from('users')
          .select('id, name')
          .in('id', userIds);

        const profileMap = Object.fromEntries((profiles ?? []).map((p) => [p.id, p.name]));
        setBlogs(posts.map((p) => ({ ...p, author_name: profileMap[p.user_id] ?? 'Anonymous' })));
      }

      if (user) {
        const { data: profile } = await supabase
          .from('users')
          .select('plan')
          .eq('id', user.id)
          .single();
        setCanPost(profile?.plan === 'basic' || profile?.plan === 'premium');
      }
      setLoading(false);
    }
    fetchBlogs();
  }, []);

  const filtered = blogs.filter((b) =>
    b.title.toLowerCase().includes(search.toLowerCase()) ||
    (b.excerpt ?? '').toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#080808]">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 pt-28 pb-20">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-12">
          <div>
            <span className="text-[#E50914] text-xs font-semibold tracking-[0.3em] uppercase block mb-2">
              Community
            </span>
            <h1
              className="text-white"
              style={{
                fontFamily: "'Bebas Neue', cursive",
                fontSize: 'clamp(2.5rem, 6vw, 5rem)',
                letterSpacing: '0.04em',
                lineHeight: 1,
              }}
            >
              The Blog
            </h1>
          </div>
          <div className="flex items-center gap-3">
            {/* Search */}
            <div className="relative">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search posts…"
                className="input-dark rounded-xl px-4 py-2.5 pl-9 text-sm w-56"
              />
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/25" />
            </div>
            {canPost && (
              <Link href="/blog/new" className="btn-red flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm">
                <Plus size={14} />
                New Post
              </Link>
            )}
          </div>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 size={24} className="text-white/30 animate-spin" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20">
            <BookOpen size={36} className="text-white/15 mx-auto mb-4" />
            <p className="text-white/40 text-sm">
              {search ? `No posts matching "${search}"` : 'No posts yet. Be the first to publish!'}
            </p>
            {!search && canPost && (
              <Link href="/blog/new" className="btn-red inline-block mt-6 px-6 py-2.5 rounded-xl text-sm">
                Write First Post
              </Link>
            )}
          </div>
        ) : (
          <div>
            {/* Featured post */}
            {filtered[0] && !search && (
              <div className="mb-8">
                <BlogCard blog={filtered[0]} featured />
              </div>
            )}

            {/* Post grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {(search ? filtered : filtered.slice(1)).map((blog) => (
                <BlogCard key={blog.id} blog={blog} />
              ))}
            </div>
          </div>
        )}

        {/* CTA for free users */}
        {!canPost && !loading && (
          <div
            className="mt-16 rounded-2xl p-8 text-center"
            style={{ background: '#111111', border: '1px solid #2A2A2A' }}
          >
            <p className="text-white font-semibold mb-2">Want to publish your own posts?</p>
            <p className="text-white/40 text-sm mb-6">Upgrade to Basic or Premium to become a creator.</p>
            <Link href="/pricing" className="btn-red inline-block px-6 py-2.5 rounded-xl text-sm font-semibold">
              View Plans
            </Link>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
