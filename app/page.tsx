"use client";

import { useMemo, useState } from "react";
import Shell from "@/components/Shell";
import ProductCard from "@/components/ProductCard";
import SummaryCard from "@/components/SummaryCard";
import QrPattern from "@/components/QrPattern";
import { PRODUCTS } from "@/lib/products";
import { calcSummary, parseQty, baht } from "@/lib/pricing";

type Step = "form" | "summary" | "done";
type Method = "pickup" | "delivery";

const DATES = ["31 ธ.ค. 2026", "1 ม.ค. 2027"];
const PRIMARY = "h-14 w-full rounded-xl bg-stvc-green text-base font-bold text-white shadow active:bg-stvc-green-dark disabled:cursor-not-allowed disabled:bg-stone-400";

export default function Page() {
  const [step, setStep] = useState<Step>("form");
  const [qtys, setQtys] = useState<Record<string, string>>({ "butter-cake": "1", "butter-cookies": "2" });
  const [method, setMethod] = useState<Method>("pickup");
  const [date, setDate] = useState(DATES[0]);
  const [payment, setPayment] = useState("Apple Pay / Card");
  const [orderCode, setOrderCode] = useState("");

  const parsed = PRODUCTS.map((p) => ({ product: p, ...parseQty(qtys[p.id] ?? "") }));
  const hasError = parsed.some((p) => p.error);
  const validLines = parsed.filter((p) => !p.error).map((p) => ({ product: p.product, qty: p.value }));
  const summary = useMemo(() => calcSummary(validLines), [qtys]); // eslint-disable-line react-hooks/exhaustive-deps

  const confirm = () => {
    setOrderCode(`STVC-2027-NY${String(Math.floor(Math.random() * 900) + 100).padStart(3, "0")}`);
    setStep("done");
  };

  if (step === "form") {
    return (
      <Shell
        title={<h1 className="font-display text-xl font-bold">STVC Bakery <span className="block text-xs font-normal opacity-80">New Year Treats 2027</span></h1>}
        footer={
          <>
            <div className="mb-3 flex items-center justify-between rounded-xl bg-white/70 px-4 py-3">
              <span className="text-sm">ยอดรวม ({summary.totalQty} ชิ้น)</span>
              <span className="text-lg font-bold tabular-nums">{baht(summary.subtotal)}</span>
            </div>
            <button className={PRIMARY} disabled={hasError || summary.totalQty === 0} onClick={() => setStep("summary")}>
              ไปที่สรุปรายการ
            </button>
          </>
        }
      >
        <h2 className="mb-1 text-center font-display text-2xl font-bold">แบบฟอร์มสั่งซื้อ</h2>
        <p className="mb-4 text-center text-sm text-stone-600">พรีออเดอร์ขนมปีใหม่</p>

        <ul>
          {PRODUCTS.map((p) => (
            <ProductCard key={p.id} product={p} value={qtys[p.id] ?? ""} onChange={(v) => setQtys((s) => ({ ...s, [p.id]: v }))} />
          ))}
        </ul>

        {summary.discountLabel && (
          <p className="mt-3 rounded-lg bg-stvc-green/10 px-3 py-2 text-sm font-medium text-stvc-green">
            🎉 ได้รับส่วนลด {Math.round(summary.discountRate * 100)}% (−{baht(summary.discount)})
          </p>
        )}

        <div role="radiogroup" aria-label="วิธีรับสินค้า" className="mt-5 grid grid-cols-2 rounded-xl border border-stvc-gold bg-white p-1">
          {(["pickup", "delivery"] as Method[]).map((m) => (
            <button
              key={m}
              role="radio"
              aria-checked={method === m}
              onClick={() => setMethod(m)}
              className={`h-12 rounded-lg text-sm font-semibold ${method === m ? "bg-stvc-green text-white" : "text-stvc-green"}`}
            >
              {m === "pickup" ? "รับที่ร้าน" : "จัดส่ง"}
            </button>
          ))}
        </div>

        <label className="mt-3 block">
          <span className="mb-1 block text-sm font-medium">วันที่รับสินค้า</span>
          <select value={date} onChange={(e) => setDate(e.target.value)} className="h-12 w-full rounded-xl border border-stvc-gold bg-white px-3">
            {DATES.map((d) => <option key={d}>{d}</option>)}
          </select>
        </label>
      </Shell>
    );
  }

  if (step === "summary") {
    return (
      <Shell
        title={<h1 className="text-base font-semibold">สรุปและชำระเงิน</h1>}
        footer={
          <div className="space-y-2">
            <button className={PRIMARY} onClick={confirm}>ยืนยันและชำระมัดจำ {baht(summary.deposit)}</button>
            <button className="h-12 w-full rounded-xl text-sm font-medium text-stvc-green underline" onClick={() => setStep("form")}>แก้ไขรายการ</button>
          </div>
        }
      >
        <SummaryCard
          lines={validLines.map((l) => ({ name: l.product.name, qty: l.qty, total: l.qty * l.product.price }))}
          summary={summary}
        />
        <label className="mt-5 block">
          <span className="mb-1 block font-semibold">วิธีชำระเงิน</span>
          <select value={payment} onChange={(e) => setPayment(e.target.value)} className="h-12 w-full rounded-xl border border-stvc-gold bg-white px-3">
            <option>Apple Pay / Card</option>
            <option>PromptPay QR</option>
          </select>
        </label>
      </Shell>
    );
  }

  return (
    <Shell
      title={<h1 className="text-base font-semibold">ยืนยันออเดอร์</h1>}
      footer={
        <div className="space-y-2">
          <button className={PRIMARY} onClick={() => window.print()}>เพิ่มลงปฏิทิน / ดูใบเสร็จ</button>
          <button className="h-12 w-full rounded-xl text-sm font-medium text-stvc-green underline" onClick={() => setStep("form")}>สั่งเพิ่ม</button>
        </div>
      }
    >
      <div className="text-center">
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-stvc-green text-3xl text-white" aria-hidden>✓</div>
        <h2 className="mt-3 font-display text-2xl font-bold">สั่งซื้อสำเร็จ!</h2>
        <p className="mt-2 break-all text-xl font-bold tracking-wide">{orderCode}</p>
      </div>
      <dl className="mt-4 space-y-3 rounded-xl border border-stvc-gold bg-white/60 p-4 text-sm">
        <div><dt className="font-semibold">สถานะ</dt><dd>ยืนยันแล้ว / จองพรีออเดอร์เรียบร้อย</dd></div>
        <div><dt className="font-semibold">{method === "pickup" ? "รับสินค้า" : "จัดส่ง"}</dt><dd>{date} เวลา 14:00 น. · STVC Bakery สาขาหลัก</dd></div>
        <div><dt className="font-semibold">มัดจำแล้ว / คงเหลือ</dt><dd>{baht(summary.deposit)} / {baht(summary.balance)}</dd></div>
      </dl>
      <div className="mt-4 flex justify-center"><QrPattern seed={orderCode} /></div>
    </Shell>
  );
}
