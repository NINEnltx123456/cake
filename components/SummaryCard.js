import { baht } from "@/lib/pricing";

const Row = ({ label, value, strong, className = "" }) => (
  <div className={`flex justify-between gap-3 py-1 ${strong ? "font-semibold" : ""} ${className}`}>
    <span>{label}</span>
    <span className="shrink-0">{value}</span>
  </div>
);

export default function SummaryCard({ lines, totals }) {
  return (
    <div className="space-y-3 text-sm">
      <section className="rounded-xl border border-stvc-gold p-3">
        <h3 className="mb-1 font-semibold">สรุปรายการ</h3>
        {lines.map((l) => (
          <Row key={l.id} label={`${l.name} × ${l.qty}`} value={baht(l.qty * l.price)} />
        ))}
        <div className="mt-1 border-t border-stone-200 pt-1">
          <Row label="ยอดรวมก่อนลด" value={baht(totals.subtotal)} strong />
        </div>
      </section>

      <section className="rounded-xl border border-stvc-gold p-3">
        {totals.reason ? (
          <Row
            label={`โปรปีใหม่ ลด 10% (${totals.reason})`}
            value={`−${baht(totals.discount)}`}
            className="text-stvc-green"
          />
        ) : (
          <p className="text-stone-500">สั่งรวม 500 บาท หรือครบ 5 ชิ้น รับส่วนลด 10%</p>
        )}
      </section>

      <section className="rounded-xl border border-stvc-gold p-3">
        <Row label="ยอดสุทธิ" value={baht(totals.total)} strong />
        <Row label="มัดจำวันนี้" value={baht(totals.deposit)} strong />
        <Row label="ชำระที่หน้าร้านตอนรับสินค้า" value={baht(totals.balance)} />
      </section>
    </div>
  );
}
