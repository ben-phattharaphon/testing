import Link from 'next/link';
import { Blog } from '@/src/types/blog';

interface BlogCardProps {
  blog: Blog;
}

export default function BlogCard({ blog }: BlogCardProps) {
  return (
    <article className="group flex flex-col glass-card rounded-xl overflow-hidden border border-white/5 bg-zinc-900/30 hover:scale-[1.02] hover:-translate-y-1 transition-all duration-300 shadow-xl">
      {/* Cover Image */}
      <div className="relative h-48 w-full overflow-hidden bg-zinc-950">
        <img
          src={blog.coverImage}
          alt={blog.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent" />
        <span className="absolute top-4 left-4 px-2.5 py-1 rounded bg-pink-500/90 text-[10px] font-bold text-white uppercase tracking-wider backdrop-blur-sm">
          {blog.category}
        </span>
      </div>

      {/* Card Body */}
      <div className="p-5 flex flex-col flex-grow">
        {/* Meta row */}
        <div className="flex items-center gap-4 text-[10px] text-pink-200/50 mb-2.5">
          <span>{blog.createdAt}</span>
          <span className="w-1.5 h-1.5 rounded-full bg-pink-500/20" />
          <span className="flex items-center gap-1">
            <svg className="w-3 h-3 text-pink-300/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
            {blog.viewCount}
          </span>
          <span className="flex items-center gap-0.5">
            <svg className="w-3 h-3 text-pink-400 fill-current" viewBox="0 0 20 20">
              <path d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" />
            </svg>
            {blog.likes}
          </span>
        </div>

        <h2 className="text-lg font-bold mb-2.5 line-clamp-2 text-white group-hover:text-pink-300 transition-colors">
          {blog.title}
        </h2>

        <p className="text-pink-200/60 text-xs font-light leading-relaxed mb-6 line-clamp-3">
          {blog.shortContent}
        </p>

        {/* Read more link */}
        <div className="mt-auto pt-4 border-t border-pink-500/10 flex items-center justify-between text-xs font-semibold text-pink-300">
          <Link href={`/blog/${blog.slug}`} className="flex items-center gap-1.5 hover:text-pink-200">
            อ่านรายละเอียด
            <svg className="w-3.5 h-3.5 transform group-hover:translate-x-1.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>
        </div>
      </div>
    </article>
  );
}
