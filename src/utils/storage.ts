import { Blog, Comment } from '@/src/types/blog';
import { mockBlogs, mockComments } from '@/src/data/mockData';

const DEFAULT_BLOGS: Blog[] = mockBlogs;
const DEFAULT_COMMENTS: Comment[] = mockComments;

const BLOGS_KEY = 'blog_system_blogs';
const COMMENTS_KEY = 'blog_system_comments';

// ตรวจสอบว่าเป็น Client-side หรือไม่
const isClient = () => typeof window !== 'undefined';

export function getStoredBlogs(): Blog[] {
  if (!isClient()) return DEFAULT_BLOGS;
  const stored = localStorage.getItem(BLOGS_KEY);
  if (!stored) {
    localStorage.setItem(BLOGS_KEY, JSON.stringify(DEFAULT_BLOGS));
    return DEFAULT_BLOGS;
  }
  
  try {
    const blogs = JSON.parse(stored) as Blog[];
    // เช็คว่ามีข้อมูลเดิมที่เป็นบล็อกเทคโนโลยีหรือไม่ ถ้ามีให้รีเซ็ตเป็น Sanrio อัตโนมัติ
    const hasOldTechBlogs = blogs.some(
      (b) => b.category === 'Next.js' || b.category === 'React' || b.id === '1' || b.id === '2'
    );
    if (hasOldTechBlogs) {
      localStorage.setItem(BLOGS_KEY, JSON.stringify(DEFAULT_BLOGS));
      localStorage.setItem(COMMENTS_KEY, JSON.stringify(DEFAULT_COMMENTS));
      return DEFAULT_BLOGS;
    }
    return blogs;
  } catch {
    localStorage.setItem(BLOGS_KEY, JSON.stringify(DEFAULT_BLOGS));
    return DEFAULT_BLOGS;
  }
}

export function saveStoredBlogs(blogs: Blog[]): void {
  if (isClient()) {
    localStorage.setItem(BLOGS_KEY, JSON.stringify(blogs));
  }
}

export function getStoredComments(): Comment[] {
  if (!isClient()) return DEFAULT_COMMENTS;
  const stored = localStorage.getItem(COMMENTS_KEY);
  if (!stored) {
    localStorage.setItem(COMMENTS_KEY, JSON.stringify(DEFAULT_COMMENTS));
    return DEFAULT_COMMENTS;
  }
  
  try {
    return JSON.parse(stored);
  } catch {
    localStorage.setItem(COMMENTS_KEY, JSON.stringify(DEFAULT_COMMENTS));
    return DEFAULT_COMMENTS;
  }
}

export function saveStoredComments(comments: Comment[]): void {
  if (isClient()) {
    localStorage.setItem(COMMENTS_KEY, JSON.stringify(comments));
  }
}

// ฟังก์ชันสำหรับรีเซ็ตข้อมูลตัวอย่างกลับเป็นเริ่มต้น (ใช้ใน UI)
export function resetToDefaultData(): void {
  if (isClient()) {
    localStorage.setItem(BLOGS_KEY, JSON.stringify(DEFAULT_BLOGS));
    localStorage.setItem(COMMENTS_KEY, JSON.stringify(DEFAULT_COMMENTS));
  }
}

export function addBlog(blog: Omit<Blog, 'id' | 'createdAt' | 'updatedAt' | 'viewCount' | 'likes'>): Blog {
  const blogs = getStoredBlogs();
  const newBlog: Blog = {
    ...blog,
    id: 'sanrio_' + Date.now().toString(),
    viewCount: 0,
    likes: 0,
    createdAt: new Date().toISOString().split('T')[0],
    updatedAt: new Date().toISOString().split('T')[0],
  };
  blogs.unshift(newBlog); // เพิ่มไว้หน้าสุด
  saveStoredBlogs(blogs);
  return newBlog;
}

export function updateBlog(id: string, updatedFields: Partial<Blog>): Blog | null {
  const blogs = getStoredBlogs();
  const index = blogs.findIndex(b => b.id === id);
  if (index === -1) return null;

  const updatedBlog: Blog = {
    ...blogs[index],
    ...updatedFields,
    updatedAt: new Date().toISOString().split('T')[0],
  };
  blogs[index] = updatedBlog;
  saveStoredBlogs(blogs);
  return updatedBlog;
}

export function deleteBlog(id: string): boolean {
  const blogs = getStoredBlogs();
  const initialLength = blogs.length;
  const filtered = blogs.filter(b => b.id !== id);
  if (filtered.length === initialLength) return false;
  saveStoredBlogs(filtered);

  // ลบคอมเมนต์ที่ผูกกับบล็อกนี้ด้วย
  const comments = getStoredComments();
  const filteredComments = comments.filter(c => c.blogId !== id);
  saveStoredComments(filteredComments);

  return true;
}

export function addComment(blogId: string, senderName: string, commentText: string): Comment {
  const comments = getStoredComments();
  const newComment: Comment = {
    id: 'c_' + Date.now().toString(),
    blogId,
    senderName,
    commentText,
    status: 'pending', // ส่งคอมเมนต์ใหม่ต้อง pending เสมอ
    createdAt: new Date().toISOString().split('T')[0],
    updatedAt: new Date().toISOString().split('T')[0],
  };
  comments.push(newComment);
  saveStoredComments(comments);
  return newComment;
}

export function updateCommentStatus(commentId: string, status: 'approved' | 'rejected'): Comment | null {
  const comments = getStoredComments();
  const index = comments.findIndex(c => c.id === commentId);
  if (index === -1) return null;

  const updatedComment: Comment = {
    ...comments[index],
    status,
    updatedAt: new Date().toISOString().split('T')[0],
  };
  comments[index] = updatedComment;
  saveStoredComments(comments);
  return updatedComment;
}
