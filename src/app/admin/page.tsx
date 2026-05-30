'use client';

import { useState, useEffect } from 'react';
import {
  getStoredBlogs,
  getStoredComments,
  addBlog,
  updateBlog,
  deleteBlog,
  updateCommentStatus,
} from '@/src/utils/storage';
import { Blog, Comment } from '@/src/types/blog';
import KpiStats from '@/src/components/admin/KpiStats';
import BlogTable from '@/src/components/admin/BlogTable';
import CommentModerator from '@/src/components/admin/CommentModerator';
import BlogFormModal, { BlogFormData } from '@/src/components/admin/BlogFormModal';

type TabType = 'blogs' | 'comments';

export default function AdminDashboardPage() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [comments, setComments] = useState<Comment[]>([]);
  const [activeTab, setActiveTab] = useState<TabType>('blogs');
  const [loading, setLoading] = useState(true);

  // null = closed; undefined = create mode; Blog = edit mode
  const [modalBlog, setModalBlog] = useState<Blog | null | undefined>(undefined);
  const isModalOpen = modalBlog !== undefined;

  useEffect(() => {
    const storedBlogs = getStoredBlogs();
    const storedComments = getStoredComments();
    const timer = setTimeout(() => {
      setBlogs(storedBlogs);
      setComments(storedComments);
      setLoading(false);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  const refreshData = () => {
    setBlogs(getStoredBlogs());
    setComments(getStoredComments());
  };

  // ---- Blog handlers ----
  const handleSaveBlog = (data: BlogFormData) => {
    if (modalBlog) {
      // edit mode
      updateBlog(modalBlog.id, data);
    } else {
      // create mode
      addBlog(data);
    }
    setModalBlog(undefined);
    refreshData();
  };

  const handleDeleteBlog = (id: string, title: string) => {
    if (confirm(`คุณแน่ใจหรือไม่ว่าต้องการลบบทความ "${title}"? การลบนี้รวมถึงความเห็นทั้งหมดด้วย`)) {
      deleteBlog(id);
      refreshData();
    }
  };

  const handleToggleStatus = (blog: Blog) => {
    updateBlog(blog.id, { status: blog.status === 'publish' ? 'unpublish' : 'publish' });
    refreshData();
  };

  // ---- Comment handlers ----
  const handleCommentAction = (commentId: string, action: 'approved' | 'rejected') => {
    updateCommentStatus(commentId, action);
    refreshData();
  };

  // ---- KPI values ----
  const totalViews = blogs.reduce((acc, b) => acc + b.viewCount, 0);
  const totalLikes = blogs.reduce((acc, b) => acc + b.likes, 0);
  const pendingCount = comments.filter((c) => c.status === 'pending').length;

  if (loading) {
    return (
      <main className="max-w-7xl mx-auto px-6 py-12 text-center text-pink-300/40 animate-pulse font-medium">
        กำลังโหลดหน้าแผงควบคุมแอดมิน...
      </main>
    );
  }

  return (
    <main className="max-w-7xl mx-auto px-6 py-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white">
            แผงควบคุมระบบ <span className="text-gradient">Admin Dashboard</span>
          </h1>
          <p className="text-pink-300/40 text-xs mt-1">จัดการเนื้อหาบทความและการตรวจสอบกลั่นกรองความคิดเห็นในที่เดียว</p>
        </div>

        <button
          onClick={() => setModalBlog(null)}
          className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-pink-500 hover:bg-pink-600 font-semibold text-xs text-white shadow-lg shadow-pink-500/10 transition-all duration-300"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" />
          </svg>
          เขียนบทความใหม่
        </button>
      </div>

      {/* KPI cards */}
      <KpiStats
        totalBlogs={blogs.length}
        totalViews={totalViews}
        totalLikes={totalLikes}
        pendingComments={pendingCount}
      />

      {/* Tabs */}
      <div className="flex border-b border-pink-500/10 mb-6">
        <button
          onClick={() => setActiveTab('blogs')}
          className={`px-5 py-3 text-xs md:text-sm font-semibold border-b-2 transition-colors ${
            activeTab === 'blogs'
              ? 'border-pink-500 text-pink-300'
              : 'border-transparent text-pink-300/40 hover:text-white'
          }`}
        >
          จัดการบทความทั้งหมด ({blogs.length})
        </button>
        <button
          onClick={() => setActiveTab('comments')}
          className={`px-5 py-3 text-xs md:text-sm font-semibold border-b-2 transition-colors flex items-center gap-1.5 ${
            activeTab === 'comments'
              ? 'border-pink-500 text-pink-300'
              : 'border-transparent text-pink-300/40 hover:text-white'
          }`}
        >
          อนุมัติความคิดเห็น
          {pendingCount > 0 && <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />}
        </button>
      </div>

      {/* Tab contents */}
      {activeTab === 'blogs' && (
        <BlogTable
          blogs={blogs}
          onEdit={(blog) => setModalBlog(blog)}
          onDelete={handleDeleteBlog}
          onToggleStatus={handleToggleStatus}
        />
      )}

      {activeTab === 'comments' && (
        <CommentModerator
          comments={comments}
          blogs={blogs}
          onAction={handleCommentAction}
        />
      )}

      {/* Create / Edit modal */}
      {isModalOpen && (
        <BlogFormModal
          key={modalBlog ? modalBlog.id : 'new'}
          editingBlog={modalBlog ?? null}
          onClose={() => setModalBlog(undefined)}
          onSave={handleSaveBlog}
        />
      )}
    </main>
  );
}
