import Link from 'next/link';
import { Calendar, User, ArrowUpRight } from 'lucide-react';
import type { BlogRow } from '@/types';

interface BlogCardProps {
  blog: BlogRow & { author_name?: string };
  featured?: boolean;
}

export default function BlogCard({ blog, featured = false }: BlogCardProps) {
  const date = new Date(blog.created_at).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  // Generate a pseudo-gradient color based on the post id
  const colors = ['#E50914', '#0EA5E9', '#C8A050', '#10B981', '#8B5CF6', '#F59E0B'];
  const colorIndex =
    blog.id.charCodeAt(0) % colors.length;
  const accentColor = colors[colorIndex];

  if (featured) {
    return (
      <Link href={`/blog/${blog.id}`} className="group block">
        <div
          className="relative rounded-2xl overflow-hidden transition-all duration-500 group-hover:shadow-2xl"
          style={{
            background: '#111111',
            border: '1px solid #2A2A2A',
          }}
        >
          {/* Accent bar */}
          <div className="h-1 w-full" style={{ background: `linear-gradient(90deg, ${accentColor}, transparent)` }} />

          <div className="p-8">
            {/* Label */}
            <span
              className="text-xs font-semibold tracking-[0.2em] uppercase mb-4 block"
              style={{ color: accentColor }}
            >
              Featured Post
            </span>

            <h2
              className="text-white text-2xl font-semibold leading-snug mb-4 group-hover:text-white/90 transition-colors"
              style={{ fontFamily: "'DM Serif Display', serif" }}
            >
              {blog.title}
            </h2>

            {blog.excerpt && (
              <p className="text-white/40 text-sm leading-relaxed mb-6 line-clamp-3">
                {blog.excerpt}
              </p>
            )}

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4 text-xs text-white/30">
                <span className="flex items-center gap-1.5">
                  <User size={12} />
                  {blog.author_name || 'Anonymous'}
                </span>
                <span className="flex items-center gap-1.5">
                  <Calendar size={12} />
                  {date}
                </span>
              </div>
              <ArrowUpRight
                size={16}
                className="text-white/30 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200"
              />
            </div>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link href={`/blog/${blog.id}`} className="group block">
      <div
        className="relative rounded-xl overflow-hidden transition-all duration-300 h-full"
        style={{
          background: '#111111',
          border: '1px solid #2A2A2A',
        }}
      >
        {/* Top accent */}
        <div className="h-0.5 w-full" style={{ background: `linear-gradient(90deg, ${accentColor}60, transparent)` }} />

        <div className="p-6 flex flex-col h-full">
          <h3
            className="text-white font-semibold text-base leading-snug mb-3 group-hover:text-white/80 transition-colors line-clamp-2 flex-1"
            style={{ fontFamily: "'DM Serif Display', serif" }}
          >
            {blog.title}
          </h3>

          {blog.excerpt && (
            <p className="text-white/35 text-xs leading-relaxed mb-5 line-clamp-2">
              {blog.excerpt}
            </p>
          )}

          <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/5">
            <div className="flex items-center gap-3 text-xs text-white/25">
              <span className="flex items-center gap-1">
                <User size={10} />
                {blog.author_name || 'Anonymous'}
              </span>
              <span className="flex items-center gap-1">
                <Calendar size={10} />
                {date}
              </span>
            </div>
            <ArrowUpRight
              size={14}
              className="text-white/20 group-hover:text-white/60 transition-colors"
            />
          </div>
        </div>
      </div>
    </Link>
  );
}
