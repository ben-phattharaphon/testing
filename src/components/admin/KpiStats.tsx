interface StatCardProps {
  label: string;
  value: string;
  valueClass?: string;
}

function StatCard({ label, value, valueClass = 'text-white' }: StatCardProps) {
  return (
    <div className="glass-card p-5 rounded-xl border border-pink-500/10 bg-zinc-900/10">
      <span className="text-[10px] uppercase font-bold tracking-wider text-pink-300/40">{label}</span>
      <p className={`text-2xl font-extrabold mt-1.5 ${valueClass}`}>{value}</p>
    </div>
  );
}

interface KpiStatsProps {
  totalBlogs: number;
  totalViews: number;
  totalLikes: number;
  pendingComments: number;
}

export default function KpiStats({ totalBlogs, totalViews, totalLikes, pendingComments }: KpiStatsProps) {
  return (
    <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      <StatCard label="บทความทั้งหมด" value={`${totalBlogs} เรื่อง`} />
      <StatCard label="ยอดการเข้าชมรวม" value={`${totalViews} ครั้ง`} valueClass="text-sky-300" />
      <StatCard label="คะแนนความถูกใจรวม" value={`${totalLikes} ถูกใจ`} valueClass="text-pink-400" />
      <StatCard
        label="คอมเมนต์รออนุมัติ"
        value={`${pendingComments} ข้อความ`}
        valueClass={pendingComments > 0 ? 'text-amber-300 animate-pulse' : 'text-pink-300/40'}
      />
    </section>
  );
}
