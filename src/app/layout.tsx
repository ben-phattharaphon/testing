import type { Metadata } from 'next';
import { Outfit, Inter } from 'next/font/google';
import Link from 'next/link';
import './globals.css';

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  weight: ['300', '400', '500', '600', '700', '800'],
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Sanrio Dreamworld - ดินแดนแห่งความน่ารักของเหล่าซานริโอ้',
  description: 'สำรวจข้อมูล ประวัติ และเรื่องราวน่าสนใจของตัวการ์ตูน Sanrio ยอดนิยม เช่น Hello Kitty, Cinnamoroll, My Melody, Kuromi, Pompompurin และอื่นๆ',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="th" className={`${outfit.variable} ${inter.variable}`}>
      <body className="min-h-screen flex flex-col bg-[#0d0914] text-[#fff1f8] antialiased">
        {/* Glowing Background Radial Orbs */}
        <div className="absolute top-0 left-1/4 -z-10 w-[500px] h-[500px] bg-pink-900/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-1/3 right-1/4 -z-10 w-[450px] h-[450px] bg-sky-900/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute top-2/3 left-1/3 -z-10 w-[400px] h-[400px] bg-purple-900/10 rounded-full blur-[110px] pointer-events-none" />

        {/* Premium Header */}
        <header className="sticky top-0 z-50 w-full glass-card border-b border-pink-500/10 bg-[#0d0914]/85 backdrop-blur-md">
          <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-pink-400 via-fuchsia-400 to-sky-400 flex items-center justify-center font-bold text-white shadow-lg shadow-pink-500/20 group-hover:scale-105 transition-transform">
                ♥
              </div>
              <span className="font-bold text-xl tracking-tight bg-gradient-to-r from-white via-pink-100 to-pink-300 bg-clip-text text-transparent group-hover:text-pink-300 transition-colors">
                Sanrio <span className="text-pink-400 font-medium">Dreamworld</span>
              </span>
            </Link>

            {/* Navigation links */}
            <nav className="flex items-center gap-6">
              <Link 
                href="/" 
                className="text-sm font-medium text-pink-200 hover:text-white transition-colors hover:underline underline-offset-4"
              >
                หน้าแรก
              </Link>
              <Link 
                href="/admin" 
                className="flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-pink-600/10 border border-pink-500/30 text-xs font-semibold text-pink-300 hover:bg-pink-500 hover:text-white hover:border-pink-500 hover:shadow-lg hover:shadow-pink-600/20 transition-all"
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                </svg>
                ระบบหลังบ้าน (Admin)
              </Link>
            </nav>
          </div>
        </header>

        {/* Grid Background Overlay */}
        <div className="absolute inset-0 bg-grid-pattern -z-20 opacity-40 pointer-events-none" />

        {/* Main Content Area */}
        <div className="flex-grow w-full relative z-10">
          {children}
        </div>

        {/* Footer */}
        <footer className="border-t border-pink-500/10 bg-zinc-950/80 py-10 mt-20">
          <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-pink-200/50">
            <div>
              <p className="font-semibold text-pink-300 mb-1">Sanrio Dreamworld Blog</p>
              <p>© 2026 Sanrio Dreamworld. All rights reserved.</p>
            </div>
            <div className="flex gap-6">
              <Link href="/" className="hover:text-pink-300 transition-colors">หน้าแรก</Link>
              <Link href="/admin" className="hover:text-pink-300 transition-colors">แผงควบคุมแอดมิน</Link>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}

