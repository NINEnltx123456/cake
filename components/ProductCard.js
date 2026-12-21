"use client";
import { baht } from "@/lib/pricing";

export default function ProductCard({ product, value, error, onChange }) {
  const num = Number(value);
  const step = (d) => onChange(String(Math.max(0, (Number.isFinite(num) ? num : 0) + d)));
  const btn =
    "h-11 w-11 shrink-0 rounded-lg border border-stvc-gold bg-white text-xl font-semibold text-stvc-green active:bg-stvc-cream";

  return (
    <div className="border-b border-stone-200 py-4 last:border-0">
      <div className="flex items-center gap-3">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-3xl" aria-hidden>
          {product.emoji}
        </div>
        <div className="min-w-0 flex-1">
          <p className="font-semibold">{product.name}</p>
          <p className="text-sm text-stone-500">{baht(product.price)} / {product.unit}</p>
        </div>
        <p className="font-semibold text-stvc-green">{baht(error ? 0 : num * product.price)}</p>
      </div>

      <div className="mt-3 flex items-center gap-2">
        <button type="button" className={btn} onClick={() => step(-1)} aria-label={`ลด${product.name}`}>−</button>
        <input
          type="number"
          inputMode="numeric"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-label={`จำนวน${product.name}`}
          aria-invalid={!!error}
          className={`h-11 w-full min-w-0 rounded-lg border bg-white text-center text-lg font-semibold outline-none focus:ring-2 focus:ring-stvc-gold ${
            error ? "border-red-600 bg-red-50" : "border-stvc-gold"
          }`}
        />
        <button type="button" className={btn} onClick={() => step(1)} aria-label={`เพิ่ม${product.name}`}>+</button>
      </div>
      {error && <p role="alert" className="mt-2 text-sm font-medium text-red-700">{error}</p>}
    </div>
  );
}
