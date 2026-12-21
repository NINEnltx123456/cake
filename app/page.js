"use client";
import { useMemo, useState } from "react";
import ProductCard from "@/components/ProductCard";
import SummaryCard from "@/components/SummaryCard";
import { PRODUCTS, parseQty, calcTotals, baht } from "@/lib/pricing";

const DATES = ["31 ธ.ค. 2026", "1 ม.ค. 2027"];
const primary =
  "h-14 w-full rounded-xl bg-stvc-green text-base font-semibold text-white shadow active:scale-[.99] disabled:cursor-not-allowed disabled:bg-stone-400";

export default function Page() {
  const [step, setStep] = useState(1);
  const [raw, setRaw] = useState({ cake: "1", cookie: "2" });
  const [mode, setMode] = useState("pickup");
  const [date, setDate] = useState(DATES[0]);
  const [pay, setPay] = useState("Apple Pay");
  const [orderNo, setOrderNo] = useState("");

  const parsed = useMemo(
    () => PRODUCTS.map((p) => ({ ...p, ...parseQty(raw[p.id]) })),
    [raw]
  );
  const hasError = parsed.some((l) => l.error);
  const totals = useMemo(() => calcTotals(parsed), [parsed]);

  const confirm = () => {
    setOrderNo(`STVC-2027-NY${String(Math.floor(Math.random() * 900) + 100)}`);
    setStep(3);
  };

  const headers = { 1: "STVC BAKERY", 2: "สรุปและชำระเงิน", 3: "ยืนยันการสั่งซื้อ" };

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-[430px] flex-col px-3 py-4">
      <div className="flex flex-1 flex-col overflow-hidden rounded-3xl border-2 border-stvc-gold bg-stvc-cream shadow-xl">
        <header className="bg-stvc-green px-4 py-4 text-center text-white">
          <h1 className="text-lg font-semibold">{headers[step]}</h1>
          {step === 1 && <p className="text-xs text-stvc-gold">ขนมปีใหม่ 2027 · พรีออเดอร์</p>}
        </header>
        <div className="h-1 bg-stvc-gold" />

        <div className="flex-1 space-y-4 p-4">
          {step === 1 && (
            <>
              <h2 className="text-center text-xl font-bold">แบบฟอร์มสั่งซื้อ</h2>
              <div>
                {PRODUCTS.map((p, i) => (
                  <ProductCard
                    key={p.id}
                    product={p}
                    value={raw[p.id]}
                    error={parsed[i].error}
                    onChange={(v) => setRaw((r) => ({ ...r, [p.id]: v }))}
                  />
                ))}
              </div>

              <div className="rounded-xl bg-white p-3 text-sm">
                <div className="flex justify-between font-semibold">
                  <span>ยอดรวมตอนนี้</span>
                  <span>{baht(hasError ? 0 : totals.total)}</span>
                </div>
                {!hasError && totals.reason && (
                  <p className="mt-1 text-stvc-green">ได้รับส่วนลด 10% แล้ว (−{baht(totals.discount)})</p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-1 rounded-xl border border-stvc-gold bg-white p-1" role="group" aria-label="วิธีรับสินค้า">
                {[["pickup", "รับที่ร้าน"], ["delivery", "จัดส่ง"]].map(([k, label]) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setMode(k)}
                    aria-pressed={mode === k}
                    className={`h-11 rounded-lg text-sm font-semibold ${mode === k ? "bg-stvc-green text-white" : "text-stvc-green"}`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <label className="block text-sm font-medium">
                วันที่รับสินค้า
                <select
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="mt-1 h-12 w-full rounded-xl border border-stvc-gold bg-white px-3 text-base"
                >
                  {DATES.map((d) => <option key={d}>{d}</option>)}
                </select>
              </label>

              <button className={primary} disabled={hasError} onClick={() => setStep(2)}>
                ไปหน้าสรุปรายการ
              </button>
              {hasError && <p className="text-center text-sm text-red-700">แก้จำนวนสินค้าให้ถูกต้องก่อนไปต่อ</p>}
            </>
          )}

          {step === 2 && (
            <>
              <SummaryCard lines={parsed} totals={totals} />
              <label className="block text-sm font-medium">
                ช่องทางชำระเงิน
                <select
                  value={pay}
                  onChange={(e) => setPay(e.target.value)}
                  className="mt-1 h-12 w-full rounded-xl border border-stvc-gold bg-white px-3 text-base"
                >
                  <option>Apple Pay</option>
                  <option>บัตรเครดิต/เดบิต</option>
                  <option>พร้อมเพย์</option>
                </select>
              </label>
              <button className={primary} onClick={confirm}>ยืนยันและชำระมัดจำ {baht(totals.deposit)}</button>
              <button className="h-12 w-full text-sm font-semibold text-stvc-green underline" onClick={() => setStep(1)}>
                กลับไปแก้ไขรายการ
              </button>
            </>
          )}

          {step === 3 && (
            <div className="space-y-4 text-center">
              <div className="text-5xl" aria-hidden>✅</div>
              <h2 className="text-xl font-bold">สั่งซื้อสำเร็จ</h2>
              <p className="break-all text-2xl font-bold tracking-wide">{orderNo}</p>
              <div className="rounded-xl border border-stvc-gold p-3 text-left text-sm">
                <p className="font-semibold">สถานะ</p>
                <p className="mb-2">ยืนยันแล้ว · จองสินค้าเรียบร้อย</p>
                <p className="font-semibold">{mode === "pickup" ? "รับสินค้า" : "จัดส่ง"}</p>
                <p>{date} · STVC Bakery สาขาหลัก</p>
                <p className="mt-2 text-stone-500">มัดจำแล้ว {baht(totals.deposit)} · ชำระเพิ่ม {baht(totals.balance)}</p>
              </div>
              <button className={primary} onClick={() => { setStep(1); setRaw({ cake: "1", cookie: "2" }); }}>
                สั่งซื้อรายการใหม่
              </button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
