# STVC Bakery · New Year Treats 2027

แอปพรีออเดอร์ขนมปีใหม่ สร้างด้วย Next.js (App Router) + Tailwind CSS แบบ Mobile-First

## ข้อมูลผู้จัดทำ
- ชื่อ-สกุล: นิธิพัฒน์ มั่นแย้ม
- รหัสนักศึกษา: 67202040123

## ลิงก์
- GitHub: https://github.com/NINEnltx123456/mobile-midterm-67202040123
- เว็บที่ใช้งานได้จริง (Vercel): https://cake-tau-three.vercel.app/

## ฟีเจอร์
- คำนวณยอดรวมแบบเรียลไทม์ (จำนวน × ราคาต่อหน่วย)
- ส่วนลด: ยอดรวมตั้งแต่ ฿500 ลด 10% / ซื้อครบ 5 ชิ้น ลด 5%
- Validation จำนวนสินค้า (ว่าง, ติดลบ, 0, ทศนิยม, เกิน 99)
- 3 หน้าจอ: แบบฟอร์มสั่งซื้อ → สรุปและชำระเงิน → ยืนยันออเดอร์
- แยก Component: `ProductCard`, `SummaryCard`, `QrPattern`, `Shell`

## รันในเครื่อง
```bash
npm install
npm run dev
```
เปิด http://localhost:3000 (ทดสอบที่ความกว้าง 390px)

## โครงสร้าง
```
app/          layout, page (state และการสลับหน้า)
components/   UI components
lib/          products.ts, pricing.ts (logic ราคาและส่วนลด)
```
