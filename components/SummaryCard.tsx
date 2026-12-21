import { Summary, baht } from "@/lib/pricing";

type Props = {
  lines: { name: string; qty: number; total: number }[];
  summary: Summary;
};

export default function SummaryCard({ lines, summary }: Props) {
  return (
    <div className="space-y-3">
      <section className="rounded-xl border border-stvc-gold bg-white/60 p-4">
        <h3 className="mb-2 font-semibold">สรุปรายการ</h3>
        <ul className="space-y-1 text-sm">
          {lines.map((l) => (
            <li key={l.name} className="flex justify-between">
              <span>{l.name} ×{l.qty}</span>
              <span className="tabular-nums">{baht(l.total)}</span>
            </li>
          ))}
        </ul>
        <div className="mt-3 flex justify-between border-t border-stvc-gold/40 pt-3 font-bold">
          <span>ยอดรวม</span>
          <span className="tabular-nums">{baht(summary.subtotal)}</span>
        </div>
      </section>

      {summary.discountLabel ? (
        <section className="flex justify-between rounded-xl border border-stvc-gold bg-white/60 p-4 text-sm font-semibold">
          <span>🏷️ {summary.discountLabel}</span>
          <span className="tabular-nums text-stvc-green">−{baht(summary.discount)}</span>
        </section>
      ) : (
        <p className="rounded-xl border border-dashed border-stvc-gold/60 p-3 text-sm text-stone-600">
          ยอดรวมตั้งแต่ ฿500 ลด 10% หรือซื้อครบ 5 ชิ้น ลด 5%
        </p>
      )}

      <section className="space-y-2 rounded-xl border border-stvc-gold bg-white/60 p-4 text-sm">
        <div className="flex justify-between font-bold">
          <span>มัดจำตอนนี้</span>
          <span className="tabular-nums">{baht(summary.deposit)}</span>
        </div>
        <div className="flex justify-between border-t border-stvc-gold/40 pt-2">
          <span>ชำระส่วนที่เหลือตอนรับของ</span>
          <span className="tabular-nums">{baht(summary.balance)}</span>
        </div>
      </section>
    </div>
  );
}
