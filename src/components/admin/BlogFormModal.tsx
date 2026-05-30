'use client';

import { useState } from 'react';
import { Blog } from '@/src/types/blog';

// Auto-generate slug from title (Thai + English support)
function generateSlug(text: string): string {
  return text
    .trim()
    .toLowerCase()
    .replace(/[^a-zA-Z0-9ก-๙\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

const CATEGORIES = ['Hello Kitty', 'Cinnamoroll', 'Melody & Kuromi', 'Pompompurin', 'Gudetama', 'Pochacco', 'อื่นๆ'];
const DEFAULT_COVER = '/images/hello_kitty.png';

export interface BlogFormData {
  title: string;
  slug: string;
  category: string;
  coverImage: string;
  shortContent: string;
  fullContent: string;
  status: 'publish' | 'unpublish';
  additionalImages: string[];
}

interface BlogFormModalProps {
  /** null = create mode; a Blog = edit mode */
  editingBlog: Blog | null;
  onClose: () => void;
  onSave: (data: BlogFormData) => void;
}

export default function BlogFormModal({ editingBlog, onClose, onSave }: BlogFormModalProps) {
  const [title, setTitle] = useState(editingBlog?.title ?? '');
  const [category, setCategory] = useState(editingBlog?.category ?? 'Hello Kitty');
  const [coverImage, setCoverImage] = useState(editingBlog?.coverImage ?? DEFAULT_COVER);
  const [shortContent, setShortContent] = useState(editingBlog?.shortContent ?? '');
  const [fullContent, setFullContent] = useState(editingBlog?.fullContent ?? '');
  const [status, setStatus] = useState<'publish' | 'unpublish'>(editingBlog?.status ?? 'publish');
  const [additionalImagesText, setAdditionalImagesText] = useState(editingBlog?.additionalImages?.join(', ') ?? '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const additionalImages = additionalImagesText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    onSave({
      title,
      slug: generateSlug(title),
      category,
      coverImage,
      shortContent,
      fullContent,
      status,
      additionalImages,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className="glass-card w-full max-w-2xl rounded-2xl border border-pink-500/10 bg-zinc-950 p-6 md:p-8 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-pink-500/10 mb-6">
          <h2 className="text-xl font-bold text-white">
            {editingBlog ? 'แก้ไขข้อมูลตัวละคร' : 'เพิ่มตัวละคร Sanrio เรื่องใหม่'}
          </h2>
          <button
            onClick={onClose}
            className="text-pink-300/40 hover:text-white transition-colors"
            aria-label="ปิด Modal"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4 text-xs md:text-sm">
          <div className="grid md:grid-cols-2 gap-4">
            {/* Title */}
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-pink-200/60 mb-1.5">ชื่อหัวข้อ / ตัวละคร</label>
              <input
                type="text"
                required
                placeholder="กรอกชื่อหัวข้อ (เช่น แนะนำน้อง My Melody)"
                className="w-full px-4 py-2.5 bg-zinc-900 border border-pink-500/10 rounded-lg text-white placeholder-pink-300/20 focus:outline-none focus:border-pink-400 focus:ring-1 focus:ring-pink-400 transition-colors"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>

            {/* Category */}
            <div>
              <label className="block text-xs font-semibold text-pink-200/60 mb-1.5">หมวดหมู่ตัวละคร</label>
              <select
                className="w-full px-4 py-2.5 bg-zinc-900 border border-pink-500/10 rounded-lg text-white focus:outline-none focus:border-pink-400 focus:ring-1 focus:ring-pink-400 transition-colors"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            {/* Status */}
            <div>
              <label className="block text-xs font-semibold text-pink-200/60 mb-1.5">สถานะการเผยแพร่</label>
              <div className="flex gap-4 items-center h-10">
                {(['publish', 'unpublish'] as const).map((s) => (
                  <label key={s} className="inline-flex items-center gap-2 text-pink-200/70 cursor-pointer">
                    <input
                      type="radio"
                      name="status"
                      checked={status === s}
                      onChange={() => setStatus(s)}
                      className="text-pink-500 focus:ring-0"
                    />
                    <span>{s === 'publish' ? 'เผยแพร่ (Publish)' : 'บันทึกแบบร่าง (Draft)'}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Cover Image */}
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-pink-200/60 mb-1.5">ลิงก์รูปภาพหน้าปก (URL หรือ Path เช่น /images/hello_kitty.png)</label>
              <input
                type="text"
                required
                placeholder="กรอก URL หรือ Path รูปภาพ..."
                className="w-full px-4 py-2.5 bg-zinc-900 border border-pink-500/10 rounded-lg text-white placeholder-pink-300/20 focus:outline-none focus:border-pink-400 focus:ring-1 focus:ring-pink-400 transition-colors"
                value={coverImage}
                onChange={(e) => setCoverImage(e.target.value)}
              />
            </div>

            {/* Short content */}
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-pink-200/60 mb-1.5">เนื้อหาย่อ (แสดงในหน้าแรก)</label>
              <input
                type="text"
                required
                maxLength={150}
                placeholder="กรอกคำอธิบายย่อๆ ไม่เกิน 150 ตัวอักษร..."
                className="w-full px-4 py-2.5 bg-zinc-900 border border-pink-500/10 rounded-lg text-white placeholder-pink-300/20 focus:outline-none focus:border-pink-400 focus:ring-1 focus:ring-pink-400 transition-colors"
                value={shortContent}
                onChange={(e) => setShortContent(e.target.value)}
              />
            </div>

            {/* Full content */}
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-pink-200/60 mb-1.5">เนื้อหาข้อมูลแบบเต็ม</label>
              <textarea
                required
                rows={6}
                placeholder="กรอกรายละเอียดเรื่องราวของตัวละครแบบเต็ม..."
                className="w-full px-4 py-2.5 bg-zinc-900 border border-pink-500/10 rounded-lg text-white placeholder-pink-300/20 focus:outline-none focus:border-pink-400 focus:ring-1 focus:ring-pink-400 transition-colors"
                value={fullContent}
                onChange={(e) => setFullContent(e.target.value)}
              />
            </div>

            {/* Additional Images */}
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-pink-200/60 mb-1.5">
                ลิงก์รูปภาพเพิ่มเติม (คั่นด้วย `,` สูงสุดไม่เกิน 6 รูป)
              </label>
              <input
                type="text"
                placeholder="เช่น https://image1.com, https://image2.com"
                className="w-full px-4 py-2.5 bg-zinc-900 border border-pink-500/10 rounded-lg text-white placeholder-pink-300/20 focus:outline-none focus:border-pink-400 focus:ring-1 focus:ring-pink-400 transition-colors"
                value={additionalImagesText}
                onChange={(e) => setAdditionalImagesText(e.target.value)}
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 justify-end pt-4 border-t border-pink-500/10">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-lg bg-zinc-900 border border-pink-500/10 hover:bg-zinc-800 text-pink-300/60 hover:text-white font-semibold transition-colors"
            >
              ยกเลิก
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-lg bg-pink-500 text-white hover:bg-pink-600 font-semibold shadow-lg shadow-pink-500/15"
            >
              บันทึกข้อมูล
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
