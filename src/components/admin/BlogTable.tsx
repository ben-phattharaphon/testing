import Link from 'next/link';
import { Blog } from '@/src/types/blog';

interface BlogTableProps {
  blogs: Blog[];
  onEdit: (blog: Blog) => void;
  onDelete: (id: string, title: string) => void;
  onToggleStatus: (blog: Blog) => void;
}

export default function BlogTable({ blogs, onEdit, onDelete, onToggleStatus }: BlogTableProps) {
  return (
    <section className="glass-card rounded-xl border border-pink-500/10 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs md:text-sm text-pink-200">
          <thead className="bg-[#120a1c]/60 text-pink-300/40 uppercase font-semibold text-[10px] border-b border-pink-500/10">
            <tr>
              <th className="p-4 w-16">รูปหน้าปก</th>
              <th className="p-4">ชื่อบทความ</th>
              <th className="p-4 w-32">หมวดหมู่</th>
              <th className="p-4 w-32 text-center">สถิติ (วิว/ไลก์)</th>
              <th className="p-4 w-28 text-center">สถานะ</th>
              <th className="p-4 w-36 text-center">การจัดการ</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-pink-500/10 bg-zinc-900/10">
            {blogs.length === 0 ? (
              <tr>
                <td colSpan={6} className="p-12 text-center text-pink-300/30 italic">
                  ยังไม่มีบทความในระบบ ลองคลิก &quot;เขียนบทความใหม่&quot; เพื่อเพิ่มบทความแรกกันเถอะ!
                </td>
              </tr>
            ) : (
              blogs.map((b) => (
                <tr key={b.id} className="hover:bg-pink-500/5 transition-colors">
                  <td className="p-4">
                    <img
                      src={b.coverImage}
                      alt={b.title}
                      className="w-12 h-9 object-cover rounded bg-[#0d0914] border border-pink-500/10"
                    />
                  </td>
                  <td className="p-4 font-semibold text-white">
                    <Link href={`/blog/${b.slug}`} className="hover:underline hover:text-pink-300">
                      {b.title}
                    </Link>
                    <div className="text-[10px] text-pink-300/40 mt-0.5">ลิงก์: /blog/{b.slug}</div>
                  </td>
                  <td className="p-4">
                    <span className="px-2 py-0.5 rounded bg-pink-950/20 text-pink-300 text-[10px] font-medium border border-pink-500/10">
                      {b.category}
                    </span>
                  </td>
                  <td className="p-4 text-center">
                    <span className="text-pink-200/70">{b.viewCount} วิว</span>
                    <span className="mx-1.5 text-pink-300/30">/</span>
                    <span className="text-pink-400">{b.likes} ไลก์</span>
                  </td>
                  <td className="p-4 text-center">
                    <button
                      onClick={() => onToggleStatus(b)}
                      title="คลิกเพื่อเปลี่ยนสถานะเผยแพร่"
                      className={`px-3 py-1 rounded-full text-[10px] font-bold border transition-colors ${
                        b.status === 'publish'
                          ? 'bg-green-500/10 border-green-500/30 text-green-400 hover:bg-green-500/20'
                          : 'bg-zinc-800 border-zinc-700 text-pink-300/30 hover:bg-zinc-700 hover:text-zinc-300'
                      }`}
                    >
                      {b.status === 'publish' ? 'เผยแพร่แล้ว' : 'ฉบับร่าง'}
                    </button>
                  </td>
                  <td className="p-4 text-center">
                    <div className="flex justify-center gap-2">
                      {/* Edit */}
                      <button
                        onClick={() => onEdit(b)}
                        title="แก้ไขบทความ"
                        className="p-1.5 rounded bg-zinc-800 hover:bg-pink-500 hover:text-white transition-colors"
                      >
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                        </svg>
                      </button>
                      {/* Delete */}
                      <button
                        onClick={() => onDelete(b.id, b.title)}
                        title="ลบบทความ"
                        className="p-1.5 rounded bg-zinc-800 hover:bg-red-600 hover:text-white transition-colors"
                      >
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
