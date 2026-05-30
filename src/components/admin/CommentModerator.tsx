import { Blog, Comment } from '@/src/types/blog';

interface CommentModeratorProps {
  comments: Comment[];
  blogs: Blog[];
  onAction: (commentId: string, action: 'approved' | 'rejected') => void;
}

export default function CommentModerator({ comments, blogs, onAction }: CommentModeratorProps) {
  const pending = comments.filter((c) => c.status === 'pending');
  const moderated = [...comments.filter((c) => c.status !== 'pending')].reverse();

  const getBlogTitle = (blogId: string) =>
    blogs.find((b) => b.id === blogId)?.title ?? 'ไม่พบหัวข้อบทความ';

  return (
    <section className="grid lg:grid-cols-2 gap-6">
      {/* Left: Pending */}
      <div className="glass-card p-5 rounded-xl border border-pink-500/10 bg-zinc-900/10">
        <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse" />
          ความคิดเห็นรอการตรวจสอบอนุมัติ ({pending.length})
        </h3>

        <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2">
          {pending.length === 0 ? (
            <div className="p-8 text-center text-xs text-pink-300/30 italic border border-dashed border-pink-500/10 rounded-lg">
              ยังไม่มีความคิดเห็นค้างตรวจสอบอนุมัติ
            </div>
          ) : (
            pending.map((c) => (
              <div key={c.id} className="p-4 rounded-lg bg-zinc-950 border border-pink-500/10 flex flex-col gap-3">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="font-semibold text-xs text-white">{c.senderName}</span>
                    <div className="text-[10px] text-pink-300/40">บทความ: {getBlogTitle(c.blogId)}</div>
                  </div>
                  <span className="text-[10px] text-pink-300/40">{c.createdAt}</span>
                </div>

                <p className="text-pink-100/70 text-xs md:text-sm bg-zinc-900/50 p-2.5 rounded border border-pink-500/10 font-mono">
                  {c.commentText}
                </p>

                <div className="flex gap-2 justify-end mt-1">
                  <button
                    onClick={() => onAction(c.id, 'rejected')}
                    className="px-3 py-1 rounded bg-[#0d0914] border border-red-500/20 text-red-400 hover:bg-red-500 hover:text-white text-[10px] font-semibold transition-all duration-300"
                  >
                    ปฏิเสธ
                  </button>
                  <button
                    onClick={() => onAction(c.id, 'approved')}
                    className="px-3 py-1 rounded bg-pink-500 text-white hover:bg-pink-600 text-[10px] font-semibold transition-all duration-300 shadow-md shadow-pink-500/10"
                  >
                    อนุมัติแสดงความคิดเห็น
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Right: Moderation log */}
      <div className="glass-card p-5 rounded-xl border border-pink-500/10 bg-zinc-900/10">
        <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
          <svg className="w-4 h-4 text-pink-300/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
          </svg>
          ประวัติการดำเนินการ (ตรวจสอบแล้ว)
        </h3>

        <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2">
          {moderated.length === 0 ? (
            <div className="p-8 text-center text-xs text-pink-300/30 italic border border-dashed border-pink-500/10 rounded-lg">
              ยังไม่มีประวัติการดำเนินการตรวจสอบ
            </div>
          ) : (
            moderated.map((c) => (
              <div key={c.id} className="p-3 rounded-lg bg-zinc-950/50 border border-pink-500/10 flex flex-col gap-1.5">
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-xs text-pink-200">{c.senderName}</span>
                  <span
                    className={`px-2 py-0.5 rounded text-[8px] font-bold border ${
                      c.status === 'approved'
                        ? 'bg-green-500/10 text-green-400 border-green-500/20'
                        : 'bg-red-500/10 text-red-400 border-red-500/20'
                    }`}
                  >
                    {c.status === 'approved' ? 'อนุมัติแล้ว' : 'ปฏิเสธแล้ว'}
                  </span>
                </div>

                <p className="text-pink-300/50 text-xs leading-relaxed italic">&quot;{c.commentText}&quot;</p>

                <div className="flex justify-end gap-1 mt-1 text-[8px]">
                  <button
                    onClick={() => onAction(c.id, c.status === 'approved' ? 'rejected' : 'approved')}
                    className="text-pink-300/40 hover:text-white underline"
                  >
                    สลับสถานะ (เปลี่ยนใจ)
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
