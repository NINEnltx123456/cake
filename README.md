# STVC Bakery – Pre-order (Next.js App Router)

    npm install
    npm run dev   # http://localhost:3000

- คำนวณยอดรวมแบบเรียลไทม์ใน `lib/pricing.js`
- ส่วนลด 10%: ยอดรวม ≥ ฿500 หรือซื้อรวม ≥ 5 ชิ้น
- Validation: ติดลบ / 0 / ว่าง / ทศนิยม / เกิน 99 จะแจ้งเตือนและปิดปุ่มไปต่อ
- Components: `components/ProductCard.js`, `components/SummaryCard.js`
- ออกแบบสำหรับ 390px ไม่มี horizontal overflow
