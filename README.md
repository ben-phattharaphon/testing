# 📝 Technical Assignment A - Blog System

ระบบบล็อกบทความเทคโนโลยี พัฒนาด้วย Next.js และ TypeScript รองรับการแสดงผลบทความ ค้นหา แบ่งหน้า คอมเมนต์ที่ต้องผ่านการตรวจสอบภาษาไทยและอนุมัติจากผู้ดูแลระบบ พร้อมระบบหลังบ้าน (Admin Panel)

---

## 🛠️ Tech Stack ที่เลือกใช้

- **Frontend & Backend Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript (Type-safe ช่วยลดข้อผิดพลาดในขณะพัฒนา)
- **Styling**: Tailwind CSS (Utility-first CSS จัดหน้าตาเว็บได้รวดเร็ว)
- **Database ORM (สถาปัตยกรรมที่ออกแบบไว้)**: Prisma ORM ร่วมกับ PostgreSQL / MySQL

---

## ⚙️ วิธีการติดตั้งและเริ่มรันโปรแกรม (How to run)

### 1. ติดตั้ง Dependencies
เปิด Terminal ในโฟลเดอร์โปรเจกต์แล้วรันคำสั่ง:
\`\`\`bash
npm install
\`\`\`

### 2. รันโปรแกรมในโหมด Developer
\`\`\`bash
npm run dev
\`\`\`
เปิดบราวเซอร์ไปที่: [http://localhost:3000](http://localhost:3000)

---

## 💡 สมมติฐานและข้อจำกัดที่กำหนดเอง (Assumptions)

1. **ระบบความปลอดภัยของ Admin**: ออกแบบให้ใช้ JWT Token ในการยืนยันตัวตน และเก็บรหัสผ่านแบบ Hashed Password (เช่น บีครีปต์ - bcrypt)
2. **ขอบเขตความคมชัดของรูปภาพเพิ่มเติม**: เงื่อนไขระบุรูปเพิ่มเติมได้ไม่เกิน 6 รูป ในระบบฐานข้อมูลจึงออกแบบตารางเก็บรูปแยกออกมา (One-to-Many) เพื่อให้ขยายระบบได้ง่ายในอนาคต
3. **การนับยอดผู้เข้าชม (View Count)**: จะเพิ่มขึ้นเมื่อผู้ใช้ทั่วไปกดเข้าไปดูหน้ารายละเอียดบทความ (Blog Detail) 1 ครั้ง ต่อ 1 การโหลดหน้าเว็บ (สามารถพัฒนาต่อยอดโดยใช้ระบบ IP หรือ Session Block เพื่อป้องกันการปั๊มยอดวิวได้)

---

## 🔍 แนวทางการยืนยันความถูกต้องของข้อมูล (Validation Rule)

สำหรับระบบความคิดเห็น (Comment System) มีเงื่อนไข "ต้องเป็นภาษาไทยและตัวเลขเท่านั้น" ทางผู้พัฒนาเลือกใช้ **Regular Expression (Regex)** ทั้งในฝั่ง Frontend (เพื่อแจ้งเตือนผู้ใช้ทันที) และฝั่ง Backend (เพื่อความปลอดภัยก่อนบันทึกเข้า Database) ดังนี้:

- **Regex Code**: `/^[ก-๙0-9\s]+$/`
- **คำอธิบาย**:
  - `ก-๙`: อนุญาตให้กรอกพยัญชนะ สระ และวรรณยุกต์ภาษาไทยทั้งหมด
  - `0-9`: อนุญาตตัวเลขอารบิก
  - `\s`: อนุญาตการเว้นวรรค

---

## 🗄️ Database Schema (โครงสร้างฐานข้อมูล)

เนื่องจากระบบบล็อกนี้ออกแบบขึ้นมารองรับความสามารถในการสร้างบล็อกและการแสดงความคิดเห็น โครงสร้างฐานข้อมูลจึงแบ่งออกเป็น 2 ตารางหลัก (One-to-Many Relationship):

### 1. ตาราง `Blog` (เก็บข้อมูลบทความตัวการ์ตูน)
| ฟิลด์ (Field) | ชนิดข้อมูล (Type) | คีย์ (Key) | คำอธิบาย (Description) |
|---|---|---|---|
| `id` | String | PK | รหัสเฉพาะของบทความ (เช่น `sanrio-1`, `sanrio_17798...`) |
| `title` | String | - | หัวข้อบทความ / ชื่อตัวละคร |
| `slug` | String | Unique | ส่วนท้ายของ URL ใช้ในการอ้างอิงและทำ SEO |
| `shortContent` | String (Max 150) | - | เนื้อหาบทความฉบับย่อสำหรับแสดงที่การ์ดหน้าแรก |
| `fullContent` | Text | - | เนื้อหาบทความตัวเต็ม |
| `coverImage` | String | - | ลิงก์ URL หรือ Path ของภาพหน้าปกหลัก |
| `additionalImages` | String[] | - | อาร์เรย์รูปภาพเพิ่มเติมสำหรับแกลเลอรี (เก็บในรูปแบบ JSON / ตารางสัมพันธ์ย่อย) |
| `viewCount` | Integer | - | ยอดเข้าชมบทความ |
| `likes` | Integer | - | จำนวนการกดถูกใจ |
| `category` | String | - | หมวดหมู่บทความ (เช่น Hello Kitty, Cinnamoroll) |
| `status` | Enum ('publish', 'unpublish') | - | สถานะเผยแพร่บล็อก |
| `createdAt` | String | - | วันเวลาที่สร้างข้อมูล |
| `updatedAt` | String | - | วันเวลาที่อัปเดตข้อมูลล่าสุด |

### 2. ตาราง `Comment` (เก็บข้อมูลความคิดเห็น)
| ฟิลด์ (Field) | ชนิดข้อมูล (Type) | คีย์ (Key) | คำอธิบาย (Description) |
|---|---|---|---|
| `id` | String | PK | รหัสเฉพาะของความเห็น |
| `blogId` | String | FK | ไอดีของบทความที่ถูกคอมเมนต์ เชื่อมโยงกับ `Blog.id` |
| `senderName` | String | - | ชื่อผู้ส่งความคิดเห็น |
| `commentText` | Text | - | ข้อความความคิดเห็น (ผ่านการกรอง Regex ภาษาไทย+ตัวเลข) |
| `status` | Enum ('pending', 'approved', 'rejected') | - | สถานะตรวจสอบคอมเมนต์ |
| `createdAt` | String | - | วันเวลาที่คอมเมนต์ |
| `updatedAt` | String | - | วันเวลาที่อัปเดตล่าสุด |

---

## 🔌 API Design (การออกแบบ API)

ในการทำงานจริง API ฝั่ง Server-Side จะถูกแบ่งออกตามฟังก์ชันการทำงานดังนี้:

### 1. หมวดหมู่บทความ (Blogs)
- **`GET /api/blogs`**
  - **คำอธิบาย**: ดึงรายการบทความทั้งหมด (สามารถส่ง Query Parameter สำหรับกรองหมวดหมู่ `category` และคำค้นหา `q` ได้)
  - **Response (200 OK)**: รายการบล็อกทั้งหมดที่มีสถานะ `publish`
- **`GET /api/blogs/[slug]`**
  - **คำอธิบาย**: ดึงข้อมูลรายละเอียดของบทความเดี่ยวด้วย `slug` พร้อมทั้งอัปเดตค่า `viewCount += 1`
  - **Response (200 OK / 404 Not Found)**: ข้อมูลบทความเดี่ยว
- **`POST /api/blogs` (Admin Only)**
  - **คำอธิบาย**: สร้างบทความใหม่
  - **Request Body**: JSON ข้อมูลบล็อก
  - **Response (201 Created)**: บล็อกใหม่ที่สร้างสำเร็จ
- **`PUT /api/blogs/[id]` (Admin Only)**
  - **คำอธิบาย**: แก้ไขบทความเดิม
  - **Response (200 OK)**: ข้อมูลบล็อกที่อัปเดต
- **`DELETE /api/blogs/[id]` (Admin Only)**
  - **คำอธิบาย**: ลบบทความ พร้อมลบคอมเมนต์ที่เกี่ยวข้องทั้งหมด
  - **Response (200 OK)**: สถานะลบสำเร็จ

### 2. หมวดหมู่ความคิดเห็น (Comments)
- **`GET /api/comments?blogId=[id]`**
  - **คำอธิบาย**: ดึงคอมเมนต์ทั้งหมดที่เชื่อมโยงกับบล็อกนั้น (เฉพาะสถานะ `approved`)
- **`POST /api/comments`**
  - **คำอธิบาย**: ส่งความคิดเห็นใหม่เข้าสู่ระบบ (เริ่มต้นมีสถานะ `pending`)
  - **Request Validation**: กรองผ่าน Regex ภาษาไทย ตัวเลข และช่องว่างเท่านั้น
- **`PUT /api/comments/[id]/status` (Admin Only)**
  - **คำอธิบาย**: อนุมัติ (`approved`) หรือปฏิเสธ (`rejected`) ความคิดเห็น

---

## 🔄 Flow การทำงาน (Workflows)

### 1. มุมมองผู้ใช้ทั่วไป (General User Flow)
```mermaid
sequenceDiagram
    participant User as ผู้ใช้ทั่วไป
    participant UI as เว็บไซต์ (Frontend)
    participant Storage as ฐานข้อมูล / LocalStorage
    
    User->>UI: ค้นหา / กรองหมวดหมู่ตัวการ์ตูน
    UI->>Storage: ดึงข้อมูลบล็อกที่มีสถานะ publish
    Storage-->>UI: ส่งรายการบล็อกกลับมา
    UI-->>User: แสดงผลการ์ดตัวการ์ตูน
    
    User->>UI: คลิกดูรายละเอียดบล็อก (Blog Detail)
    UI->>Storage: โหลดข้อมูลบล็อกเดี่ยว + ส่งสัญญาณอัปเดตยอดวิว (viewCount++)
    Storage-->>UI: ส่งข้อมูลตัวการ์ตูน + รายการความคิดเห็น (approved)
    UI-->>User: แสดงผลประวัติและแกลเลอรีรูปภาพ
    
    User->>UI: กดส่งความเห็น (Comment)
    UI->>UI: ตรวจสอบ Regex (ต้องเป็นภาษาไทยและตัวเลข)
    alt ข้อมูลถูกต้อง
        UI->>Storage: บันทึกความเห็น (สถานะ pending)
        UI-->>User: แสดงข้อความสำเร็จ (รออนุมัติ)
    else รูปแบบผิดปกติ
        UI-->>User: แจ้งเตือนข้อความไม่ถูกต้อง
    end
```

### 2. มุมมองผู้ดูแลระบบ (Admin Flow)
```mermaid
sequenceDiagram
    participant Admin as ผู้ดูแลระบบ
    participant AdminUI as แผงควบคุม (Admin Panel)
    participant Storage as ฐานข้อมูล / LocalStorage
    
    Admin->>AdminUI: เข้าสู่หน้าแอดมิน เพื่อตรวจสอบความเห็น
    AdminUI->>Storage: ดึงความคิดเห็นที่มีสถานะ pending ทั้งหมด
    Storage-->>AdminUI: รายการความเห็นค้างตรวจสอบ
    AdminUI-->>Admin: แสดงผลตารางความเห็นรออนุมัติ
    
    alt อนุมัติความเห็น
        Admin->>AdminUI: คลิก "อนุมัติแสดงความคิดเห็น"
        AdminUI->>Storage: อัปเดตสถานะความเห็นเป็น approved
        Storage-->>AdminUI: อัปเดตตารางสำเร็จ
        AdminUI-->>Admin: ย้ายความเห็นไปที่ประวัติการดำเนินการ
    else ปฏิเสธความเห็น
        Admin->>AdminUI: คลิก "ปฏิเสธ"
        AdminUI->>Storage: อัปเดตสถานะความเห็นเป็น rejected
    end
```

---

## 💡 เหตุผลในการออกแบบ (Design Justification)

1. **สถาปัตยกรรมแบบ Component-Driven**: เราแยกโค้ดหน้าหลักออกเป็นคอมโพเนนต์ย่อยๆ ใน `src/components/` เช่น `BlogCard`, `CategoryFilter`, `CommentList`, `CommentForm`, `KpiStats`, `BlogTable` เพื่อส่งเสริมการนำกลับมาใช้ซ้ำ (Reusability), การดูแลรักษาที่ง่าย (Maintainability), และทำให้หน้า Route หลักใน `app/` โฟกัสไปที่ตรรกะการโหลดข้อมูลและการนำทางเท่านั้น
2. **การทำระบบย้ายข้อมูล LocalStorage อัตโนมัติ (Auto-Migration)**: เนื่องจากโจทย์เป็นการเปลี่ยนลักษณะระบบเดิมที่เป็นเรื่อง "บทความเทคโนโลยี" มาเป็น "ตัวการ์ตูน Sanrio" เพื่อไม่ให้ข้อมูลเดิมที่ผู้ใช้เคยรันไว้ในเครื่องเกิดปัญหาหรือแสดงข้อมูลผิดประเภท ระบบจะตรวจสอบข้อมูลประเภทเดิมในตอนเริ่มต้น และอัปเกรดฐานข้อมูล LocalStorage เป็น Sanrio อัตโนมัติทันที
3. **การออกแบบ Key-Based State Reset ใน Modal**: จากข้อผิดพลาดทั่วไปที่มักใช้ `useEffect` ในการดักจับการเปลี่ยนแปลงของ Props เพื่อเซ็ต State ใหม่ ซึ่งสร้าง Cascading Render ล่าสุดได้ถูกออกแบบใหม่โดยใช้ `key` บน Component `<BlogFormModal key={modalBlog ? modalBlog.id : 'new'} />` ทำให้ React จัดการทำลายและสร้าง Instance ใหม่พร้อมค่าเริ่มต้นอย่างมีประสิทธิภาพและแก้ปัญหาลูปค้างได้อย่างถาวร
4. **ความยืดหยุ่นด้วย CSS-first Tailwind CSS**: ออกแบบแอนิเมชัน การไล่เฉดพาสเทลแสนหวาน (Sweet Pastel Glow) และความสวยงามแบบโปร่งแสง (Glassmorphic panels) ด้วยการประกาศโครงสร้างตัวแปรสีใน `globals.css` ส่งผลให้หน้าแผงแอดมินและหน้าหลักรองรับการดึงสีไปใช้เป็น Pattern เดียวกันทั้งหมด
