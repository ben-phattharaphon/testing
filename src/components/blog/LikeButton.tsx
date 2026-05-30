'use client';

interface LikeButtonProps {
  count: number;
  hasLiked: boolean;
  onLike: () => void;
}

export default function LikeButton({ count, hasLiked, onLike }: LikeButtonProps) {
  return (
    <div className="flex items-center justify-between pt-6 border-t border-pink-500/10 mt-10">
      <button
        onClick={onLike}
        disabled={hasLiked}
        className={`inline-flex items-center gap-2 px-5 py-2 rounded-full border transition-all ${
          hasLiked
            ? 'bg-pink-500/20 border-pink-500/30 text-pink-400 pointer-events-none scale-105'
            : 'bg-pink-950/10 border-pink-500/10 text-pink-300/80 hover:bg-pink-500/15 hover:text-white hover:border-pink-500/30'
        }`}
        aria-label={hasLiked ? 'ชื่นชอบแล้ว' : 'กดถูกใจบทความนี้'}
      >
        <svg
          className={`w-4 h-4 ${hasLiked ? 'fill-current text-pink-500' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
        <span>{hasLiked ? 'ชื่นชอบแล้ว' : 'ถูกใจสิ่งนี้'} ({count})</span>
      </button>
      <span className="text-xs text-pink-300/30 italic">ขอบคุณที่ร่วมกดถูกใจให้เหล่าตัวการ์ตูน</span>
    </div>
  );
}
