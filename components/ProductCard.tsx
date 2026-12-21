import { Product } from "@/lib/products";
import { baht, parseQty } from "@/lib/pricing";

type Props = {
  product: Product;
  value: string;
  onChange: (next: string) => void;
};

export default function ProductCard({ product, value, onChange }: Props) {
  const { value: qty, error } = parseQty(value);
  const current = Number(value);
  const step = (d: number) => {
    const base = Number.isFinite(current) ? Math.trunc(current) : 0;
    onChange(String(Math.min(99, base + d)));
  };
  const lineTotal = error ? 0 : qty * product.price;
  const errId = `err-${product.id}`;

  return (
    <li className="py-4 border-b border-stvc-gold/30 last:border-b-0">
      <div className="flex items-center gap-3">
        <div className="grid h-16 w-16 shrink-0 place-items-center rounded-xl bg-stvc-green/10 text-3xl" aria-hidden>
          {product.emoji}
        </div>
        <div className="min-w-0 flex-1">
          <p className="font-semibold leading-tight">{product.name}</p>
          <p className="text-sm text-stone-600">{baht(product.price)} / {product.unit}</p>
          <div className="mt-2 flex items-center">
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label={`ลดจำนวน ${product.name}`}
              className="h-11 w-11 rounded-l-lg border border-stvc-gold bg-white text-xl active:bg-stvc-gold/20"
            >−</button>
            <input
              type="number"
              inputMode="numeric"
              value={value}
              onChange={(e) => onChange(e.target.value)}
              aria-label={`จำนวน ${product.name}`}
              aria-invalid={!!error}
              aria-describedby={error ? errId : undefined}
              className={`h-11 w-14 min-w-0 border-y text-center text-base font-semibold bg-white ${
                error ? "border-red-600 text-red-700" : "border-stvc-gold"
              }`}
            />
            <button
              type="button"
              onClick={() => step(1)}
              aria-label={`เพิ่มจำนวน ${product.name}`}
              className="h-11 w-11 rounded-r-lg border border-stvc-gold bg-white text-xl active:bg-stvc-gold/20"
            >+</button>
          </div>
        </div>
        <p className="shrink-0 text-right font-bold tabular-nums">{baht(lineTotal)}</p>
      </div>
      {error && (
        <p id={errId} role="alert" className="mt-2 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </p>
      )}
    </li>
  );
}
