'use client';

import { useState, useEffect } from 'react';
import { getStoredBlogs, resetToDefaultData } from '@/src/utils/storage';
import { Blog } from '@/src/types/blog';
import BlogCard from '@/src/components/blog/BlogCard';
import CategoryFilter from '@/src/components/blog/CategoryFilter';
import Pagination from '@/src/components/ui/Pagination';

const POSTS_PER_PAGE = 3;

// ---------- Loading skeleton ----------
function HomePageSkeleton() {
  return (
    <main className="max-w-7xl mx-auto px-6 py-12">
      <div className="h-40 bg-pink-950/20 rounded-2xl animate-pulse mb-8 border border-pink-500/5" />
      <div className="flex gap-2 mb-8">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="w-20 h-8 bg-pink-950/20 rounded-full animate-pulse border border-pink-500/5" />
        ))}
      </div>
      <div className="grid md:grid-cols-3 gap-6">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-96 bg-pink-950/20 rounded-xl animate-pulse border border-pink-500/5" />
        ))}
      </div>
    </main>
  );
}

// ---------- Empty state ----------
function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center glass-card rounded-2xl border border-pink-500/10">
      <svg className="w-12 h-12 text-pink-300/40 mb-4 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
      <p className="text-pink-200 font-medium">ไม่พบผลลัพธ์บทความที่ค้นหา</p>
      <p className="text-pink-300/50 text-xs mt-1">ลองเปลี่ยนคำค้นหา หรือเลือกหมวดหมู่อื่นดูสิครับ</p>
    </div>
  );
}

// ---------- Hero / Search banner ----------
interface HeroBannerProps {
  searchTerm: string;
  onSearchChange: (val: string) => void;
  onReset: () => void;
}

function HeroBanner({ searchTerm, onSearchChange, onReset }: HeroBannerProps) {
  return (
    <section className="relative rounded-2xl overflow-hidden mb-12 p-8 md:p-12 border border-pink-500/10 bg-gradient-to-r from-pink-950/30 via-[#181124] to-sky-950/20 shadow-2xl">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-pink-500/10 via-transparent to-transparent pointer-events-none" />
      <div className="max-w-2xl relative z-10">
        <span className="px-3 py-1 rounded-full bg-pink-500/10 border border-pink-500/30 text-xs font-semibold text-pink-300 uppercase tracking-wider">
          ✿ ดินแดนแสนรักของคนรัก Sanrio
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold mt-4 mb-6 leading-tight">
          สำรวจความน่ารักและ <br />
          <span className="text-gradient">เรื่องราวแสนหวานของเหล่า Sanrio</span>
        </h1>
        <p className="text-pink-200/70 text-base md:text-lg mb-8 font-light leading-relaxed">
          เจาะลึกประวัติความเป็นมา เคล็ดลับน่ารู้ของ Hello Kitty, Cinnamoroll, My Melody & Kuromi, Pompompurin และผองเพื่อนยอดนิยมที่อยู่ในใจของคนทุกยุคสมัย
        </p>

        {/* Search box & reset button */}
        <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center max-w-xl">
          <div className="relative flex-grow shadow-lg">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-pink-400">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </span>
            <input
              type="search"
              placeholder="ค้นหาชื่อตัวการ์ตูน หรือประวัติ..."
              className="w-full pl-10 pr-10 py-3 bg-[#0d0914]/90 border border-pink-500/15 rounded-xl text-sm placeholder-pink-300/40 text-white focus:outline-none focus:border-pink-400 focus:ring-1 focus:ring-pink-400 transition-all shadow-inner"
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
            />
            {searchTerm && (
              <button
                onClick={() => onSearchChange('')}
                className="absolute inset-y-0 right-0 flex items-center pr-3 text-pink-300/50 hover:text-white"
                aria-label="ล้างคำค้นหา"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
          <button
            onClick={onReset}
            className="px-4 py-3 bg-pink-500/10 border border-pink-500/30 text-xs font-semibold text-pink-300 rounded-xl hover:bg-pink-500 hover:text-white hover:border-pink-500 hover:shadow-lg hover:shadow-pink-500/20 transition-all duration-300 shrink-0 text-center"
            title="รีเซ็ตข้อมูลทั้งหมดกลับเป็นค่าเริ่มต้น (ซานริโอ้)"
          >
            รีเซ็ตข้อมูลบล็อก
          </button>
        </div>
      </div>
    </section>
  );
}

// ---------- Page ----------
export default function HomePage() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ทั้งหมด');
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    const stored = getStoredBlogs();
    const timer = setTimeout(() => {
      setBlogs(stored);
      setLoading(false);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <HomePageSkeleton />;

  const categories = ['ทั้งหมด', ...Array.from(new Set(blogs.map((b) => b.category)))];

  const filteredBlogs = blogs.filter((blog) => {
    if (blog.status !== 'publish') return false;
    if (selectedCategory !== 'ทั้งหมด' && blog.category !== selectedCategory) return false;
    const q = searchTerm.toLowerCase();
    return (
      blog.title.toLowerCase().includes(q) ||
      blog.shortContent.toLowerCase().includes(q) ||
      blog.fullContent.toLowerCase().includes(q)
    );
  });

  const totalPages = Math.ceil(filteredBlogs.length / POSTS_PER_PAGE);
  const currentBlogs = filteredBlogs.slice(
    (currentPage - 1) * POSTS_PER_PAGE,
    currentPage * POSTS_PER_PAGE,
  );

  const handleSearchChange = (val: string) => {
    setSearchTerm(val);
    setCurrentPage(1);
  };

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    setCurrentPage(1);
  };

  const handleReset = () => {
    if (window.confirm('ต้องการล้างประวัติคอมเมนต์และบล็อกทั้งหมดเพื่อเริ่มจากค่าเริ่มต้นของ Sanrio ใช่หรือไม่?')) {
      resetToDefaultData();
      window.location.reload();
    }
  };

  return (
    <main className="max-w-7xl mx-auto px-6 py-12">
      <HeroBanner searchTerm={searchTerm} onSearchChange={handleSearchChange} onReset={handleReset} />

      <CategoryFilter
        categories={categories}
        selected={selectedCategory}
        onSelect={handleCategoryChange}
      />

      <section className="min-h-[400px]">
        {filteredBlogs.length === 0 ? (
          <EmptyState />
        ) : (
          <>
            <div className="grid md:grid-cols-3 gap-6">
              {currentBlogs.map((blog) => (
                <BlogCard key={blog.id} blog={blog} />
              ))}
            </div>

            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              totalItems={filteredBlogs.length}
              itemsPerPage={POSTS_PER_PAGE}
              onPageChange={setCurrentPage}
            />
          </>
        )}
      </section>
    </main>
  );
}
