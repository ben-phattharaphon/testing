'use client';

import { use, useState, useEffect } from 'react';
import Link from 'next/link';
import { getStoredBlogs, getStoredComments, addComment, updateBlog } from '@/src/utils/storage';
import { Blog, Comment } from '@/src/types/blog';
import CommentList from '@/src/components/blog/CommentList';
import CommentForm from '@/src/components/blog/CommentForm';
import LikeButton from '@/src/components/blog/LikeButton';
import ImageGallery from '@/src/components/blog/ImageGallery';

// ---------- Skeleton ----------
function BlogDetailSkeleton() {
  return (
    <main className="max-w-4xl mx-auto px-6 py-12">
      <div className="w-16 h-8 bg-pink-950/20 rounded-lg animate-pulse mb-8" />
      <div className="h-64 bg-pink-950/20 rounded-xl animate-pulse mb-6" />
      <div className="h-10 bg-pink-950/20 rounded animate-pulse w-3/4 mb-4" />
      <div className="h-6 bg-pink-950/20 rounded animate-pulse w-1/4 mb-8" />
      <div className="space-y-4">
        <div className="h-4 bg-pink-950/20 rounded animate-pulse" />
        <div className="h-4 bg-pink-950/20 rounded animate-pulse" />
        <div className="h-4 bg-pink-950/20 rounded animate-pulse w-5/6" />
      </div>
    </main>
  );
}

// ---------- 404 ----------
function BlogNotFound() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-20 text-center">
      <div className="glass-card p-12 rounded-2xl border border-pink-500/10">
        <svg className="w-16 h-16 text-pink-400/50 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
        <h2 className="text-2xl font-bold text-white mb-2">ไม่พบบทความที่คุณต้องการ</h2>
        <p className="text-pink-300/50 text-sm mb-6">บทความดังกล่าวอาจถูกลบไปแล้วหรือยังไม่ได้เผยแพร่</p>
        <Link href="/" className="px-6 py-2.5 rounded-lg bg-pink-500 hover:bg-pink-600 font-semibold text-sm text-white transition-all">
          กลับสู่หน้าหลัก
        </Link>
      </div>
    </main>
  );
}

// ---------- Page ----------
export default function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);

  const [blog, setBlog] = useState<Blog | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);
  const [hasLiked, setHasLiked] = useState(false);

  useEffect(() => {
    const allBlogs = getStoredBlogs();
    const found = allBlogs.find((b) => b.slug === slug);

    if (found) {
      const newViewCount = found.viewCount + 1;
      updateBlog(found.id, { viewCount: newViewCount });

      const timer = setTimeout(() => {
        setBlog({ ...found, viewCount: newViewCount });
        const blogComments = getStoredComments().filter((c) => c.blogId === found.id);
        setComments(blogComments);
        setLoading(false);
      }, 0);
      return () => clearTimeout(timer);
    }

    const timer = setTimeout(() => setLoading(false), 0);
    return () => clearTimeout(timer);
  }, [slug]);

  const handleLike = () => {
    if (!blog || hasLiked) return;
    const newLikes = blog.likes + 1;
    updateBlog(blog.id, { likes: newLikes });
    setBlog({ ...blog, likes: newLikes });
    setHasLiked(true);
  };

  const handleCommentSubmit = (name: string, commentText: string) => {
    if (!blog) return;
    const newComment = addComment(blog.id, name, commentText);
    setComments((prev) => [...prev, newComment]);
  };

  if (loading) return <BlogDetailSkeleton />;
  if (!blog) return <BlogNotFound />;

  const approvedComments = comments.filter((c) => c.status === 'approved');

  return (
    <main className="max-w-4xl mx-auto px-6 py-12">
      {/* Back link */}
      <Link href="/" className="inline-flex items-center gap-2 text-sm text-pink-300 hover:text-white transition-colors mb-6 group">
        <svg className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        กลับไปหน้าแรก
      </Link>

      {/* Article */}
      <article className="glass-card rounded-2xl border border-pink-500/10 overflow-hidden bg-pink-950/5 shadow-2xl p-6 md:p-8">
        {/* Cover image */}
        <div className="relative h-[250px] md:h-[400px] w-full rounded-xl overflow-hidden mb-8 border border-pink-500/10">
          <img src={blog.coverImage} alt={blog.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/70 via-transparent to-transparent" />
        </div>

        {/* Metadata */}
        <div className="flex flex-wrap items-center gap-3 text-xs text-pink-200/50 mb-4">
          <span className="px-2.5 py-1 rounded bg-pink-500/20 border border-pink-500/30 font-semibold text-pink-300 uppercase tracking-wider">
            {blog.category}
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-pink-500/20" />
          <span>โพสต์เมื่อ: {blog.createdAt}</span>
          <span className="w-1.5 h-1.5 rounded-full bg-pink-500/20" />
          <span className="flex items-center gap-1">
            <svg className="w-3.5 h-3.5 text-pink-300/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
            อ่าน {blog.viewCount} ครั้ง
          </span>
        </div>

        <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-6 leading-snug">
          {blog.title}
        </h1>

        <div className="prose prose-invert max-w-none text-pink-100/90 font-light leading-relaxed text-sm md:text-base space-y-6 mb-10">
          <p className="whitespace-pre-line leading-relaxed">{blog.fullContent}</p>
        </div>

        <ImageGallery images={blog.additionalImages} />

        <LikeButton count={blog.likes} hasLiked={hasLiked} onLike={handleLike} />
      </article>

      {/* Comments */}
      <section className="mt-12 space-y-6">
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
          <svg className="w-5 h-5 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
          ความคิดเห็นจากผู้อ่าน ({approvedComments.length})
        </h3>

        <CommentList comments={approvedComments} />
        <CommentForm onSubmit={handleCommentSubmit} />
      </section>
    </main>
  );
}
