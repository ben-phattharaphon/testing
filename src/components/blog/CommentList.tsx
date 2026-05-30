import { Comment } from '@/src/types/blog';

interface CommentListProps {
  comments: Comment[];
}

function CommentAvatar({ name }: { name: string }) {
  const letter = name ? name.charAt(0) : 'U';
  return (
    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-400 to-fuchsia-500 flex items-center justify-center font-bold text-white text-sm shadow-md shrink-0">
      {letter}
    </div>
  );
}

export default function CommentList({ comments }: CommentListProps) {
  if (comments.length === 0) {
    return (
      <div className="glass-card p-6 rounded-xl border border-pink-500/10 text-center text-xs text-pink-300/40 italic">
        ยังไม่มีความคิดเห็นที่ผ่านการอนุมัติสำหรับบทความนี้ มาร่วมแสดงความคิดเห็นคนแรกกันเถอะ!
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {comments.map((c) => (
        <div key={c.id} className="glass-card p-4 rounded-xl border border-pink-500/10 bg-zinc-900/10 flex gap-4">
          <CommentAvatar name={c.senderName} />
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h4 className="font-semibold text-sm text-pink-200">{c.senderName}</h4>
              <span className="text-[10px] text-pink-300/40">{c.createdAt}</span>
            </div>
            <p className="text-pink-100/70 text-xs md:text-sm leading-relaxed">{c.commentText}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
