'use client';

import { useState } from 'react';

// Regex: ภาษาไทย ตัวเลขไทย ตัวเลขอารบิก และเว้นวรรคเท่านั้น
const THAI_AND_NUMBER_REGEX = /^[ก-๙0-9\s]+$/;

interface CommentFormProps {
  onSubmit: (name: string, commentText: string) => void;
}

export default function CommentForm({ onSubmit }: CommentFormProps) {
  const [name, setName] = useState('');
  const [commentText, setCommentText] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const handleTextChange = (text: string) => {
    setCommentText(text);
    if (!text) {
      setErrorMessage('');
      return;
    }
    if (!THAI_AND_NUMBER_REGEX.test(text)) {
      setErrorMessage('❌ ข้อความต้องเป็นภาษาไทย ตัวเลข และเว้นวรรคเท่านั้นครับ');
    } else {
      setErrorMessage('');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');

    // ตรวจสอบซ้ำก่อนส่ง (client-side safety check)
    if (!THAI_AND_NUMBER_REGEX.test(commentText)) {
      setErrorMessage('❌ ข้อความต้องเป็นภาษาไทยและตัวเลขเท่านั้นครับ');
      return;
    }

    onSubmit(name, commentText);
    setSuccessMessage('✅ ส่งความคิดเห็นสำเร็จ! รอผู้ดูแลระบบตรวจสอบและอนุมัติ');
    setName('');
    setCommentText('');
  };

  const isSubmitDisabled = !!errorMessage || !commentText || !name;

  return (
    <div className="glass-card p-6 rounded-xl border border-pink-500/10 bg-zinc-950/40">
      <h4 className="text-base font-bold text-white mb-4">เขียนความคิดเห็นของคุณ</h4>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Sender name */}
        <div>
          <label className="block text-xs font-semibold text-pink-200/50 mb-1.5 uppercase tracking-wider">
            ชื่อผู้ส่งความคิดเห็น
          </label>
          <input
            type="text"
            required
            placeholder="กรอกชื่อของคุณ..."
            className="w-full px-4 py-2.5 bg-zinc-900/80 border border-pink-500/10 rounded-lg text-xs md:text-sm text-white placeholder-pink-200/20 focus:outline-none focus:border-pink-400 focus:ring-1 focus:ring-pink-400 transition-colors"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        {/* Comment text */}
        <div>
          <label className="block text-xs font-semibold text-pink-200/50 mb-1.5 uppercase tracking-wider">
            ข้อความความคิดเห็น{' '}
            <span className="text-pink-300">(เฉพาะภาษาไทย ตัวเลข และเว้นวรรคเท่านั้น)</span>
          </label>
          <textarea
            required
            rows={3}
            placeholder="กรอกข้อความที่นี่... (เช่น น่ารักมากครับ)"
            className={`w-full px-4 py-2.5 bg-zinc-900/80 border rounded-lg text-xs md:text-sm text-white placeholder-pink-200/20 focus:outline-none transition-colors ${
              errorMessage ? 'border-red-500/50 focus:border-red-500' : 'border-pink-500/10 focus:border-pink-400 focus:ring-1 focus:ring-pink-400'
            }`}
            value={commentText}
            onChange={(e) => handleTextChange(e.target.value)}
          />
          {errorMessage && (
            <p className="text-red-400 text-xs mt-1.5 font-medium animate-pulse">{errorMessage}</p>
          )}
        </div>

        {successMessage && (
          <div className="p-3.5 rounded-lg bg-green-500/10 border border-green-500/25 text-green-400 text-xs font-semibold">
            {successMessage}
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitDisabled}
          className="px-6 py-2.5 rounded-lg bg-pink-500 text-white font-semibold text-xs hover:bg-pink-600 disabled:opacity-40 disabled:pointer-events-none transition-all shadow-md shadow-pink-500/10"
        >
          ส่งความคิดเห็น
        </button>
      </form>
    </div>
  );
}
