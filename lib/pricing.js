export const PRODUCTS = [
  { id: "cake", name: "เค้กเนย", unit: "ชิ้น", price: 320, emoji: "🍰" },
  { id: "cookie", name: "คุกกี้เนย", unit: "กล่อง", price: 180, emoji: "🍪" },
];

export const DISCOUNT_RATE = 0.1;
export const DISCOUNT_MIN_TOTAL = 500; // ยอดรวมตั้งแต่ 500 บาท
export const DISCOUNT_MIN_ITEMS = 5; // หรือซื้อรวมตั้งแต่ 5 ชิ้น
export const DEPOSIT = 200;

export const baht = (n) =>
  "฿" + n.toLocaleString("th-TH", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

// คืนค่า { qty, error } จากข้อความที่ผู้ใช้กรอก
export function parseQty(raw) {
  if (raw === "" || raw == null) return { qty: 0, error: "กรุณากรอกจำนวน" };
  const n = Number(raw);
  if (!Number.isInteger(n)) return { qty: 0, error: "จำนวนต้องเป็นเลขจำนวนเต็ม" };
  if (n < 0) return { qty: 0, error: "จำนวนต้องไม่ติดลบ" };
  if (n === 0) return { qty: 0, error: "จำนวนต้องมากกว่า 0" };
  if (n > 99) return { qty: 0, error: "สั่งได้สูงสุด 99 ต่อรายการ" };
  return { qty: n, error: null };
}

export function calcTotals(lines) {
  const subtotal = lines.reduce((s, l) => s + l.qty * l.price, 0);
  const items = lines.reduce((s, l) => s + l.qty, 0);

  let reason = null;
  if (subtotal >= DISCOUNT_MIN_TOTAL) reason = `ยอดรวมถึง ${DISCOUNT_MIN_TOTAL} บาท`;
  else if (items >= DISCOUNT_MIN_ITEMS) reason = `ซื้อครบ ${DISCOUNT_MIN_ITEMS} ชิ้น`;

  const discount = reason ? subtotal * DISCOUNT_RATE : 0;
  const total = subtotal - discount;
  const deposit = Math.min(DEPOSIT, total);
  return { subtotal, items, discount, reason, total, deposit, balance: total - deposit };
}
