import { Product } from "./products";

export const DISCOUNT_MIN_TOTAL = 500; // ยอดรวมตั้งแต่ 500 บาท ลด 10%
export const DISCOUNT_MIN_QTY = 5; // ซื้อครบ 5 ชิ้นขึ้นไป ลด 5%
export const DEPOSIT = 200; // มัดจำ (บาท)

export type QtyResult = { value: number; error: string | null };

/** แปลงข้อความที่กรอกเป็นจำนวน พร้อมตรวจสอบความถูกต้อง */
export function parseQty(raw: string): QtyResult {
  const text = raw.trim();
  if (text === "") return { value: 0, error: "กรุณากรอกจำนวน" };
  const n = Number(text);
  if (!Number.isFinite(n) || !Number.isInteger(n))
    return { value: 0, error: "จำนวนต้องเป็นเลขจำนวนเต็ม" };
  if (n < 0) return { value: 0, error: "จำนวนต้องไม่ติดลบ" };
  if (n === 0) return { value: 0, error: "จำนวนต้องมากกว่า 0" };
  if (n > 99) return { value: 0, error: "สั่งได้สูงสุด 99 ต่อรายการ" };
  return { value: n, error: null };
}

export type Line = { product: Product; qty: number };

export type Summary = {
  subtotal: number;
  totalQty: number;
  discountRate: number; // 0 | 0.05 | 0.1
  discountLabel: string | null;
  discount: number;
  net: number;
  deposit: number;
  balance: number;
};

export function calcSummary(lines: Line[]): Summary {
  const subtotal = lines.reduce((s, l) => s + l.product.price * l.qty, 0);
  const totalQty = lines.reduce((s, l) => s + l.qty, 0);

  // เงื่อนไขส่วนลด: เลือกอัตราที่สูงกว่า
  let discountRate = 0;
  let discountLabel: string | null = null;
  if (subtotal >= DISCOUNT_MIN_TOTAL) {
    discountRate = 0.1;
    discountLabel = "New Year Offer -10%";
  } else if (totalQty >= DISCOUNT_MIN_QTY) {
    discountRate = 0.05;
    discountLabel = "ซื้อครบ 5 ชิ้น -5%";
  }
  if (totalQty >= DISCOUNT_MIN_QTY && discountRate < 0.1 && subtotal >= DISCOUNT_MIN_TOTAL) {
    discountRate = 0.1;
  }

  const discount = Math.round(subtotal * discountRate * 100) / 100;
  const net = subtotal - discount;
  const deposit = Math.min(DEPOSIT, net);
  const balance = net - deposit;
  return { subtotal, totalQty, discountRate, discountLabel, discount, net, deposit, balance };
}

export const baht = (n: number) =>
  "฿" + n.toLocaleString("th-TH", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
