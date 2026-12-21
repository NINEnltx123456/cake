/** QR จำลองจากรหัสออเดอร์ (ตัวอย่างเท่านั้น ไม่ใช่ QR จริง) */
export default function QrPattern({ seed }: { seed: string }) {
  const N = 21;
  let h = 2166136261;
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0;
  const cells: boolean[] = [];
  for (let i = 0; i < N * N; i++) {
    h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0;
    cells.push((h & 1) === 1);
  }
  const finder = (x: number, y: number) =>
    [[0, 0], [N - 7, 0], [0, N - 7]].some(([fx, fy]) => x >= fx && x < fx + 7 && y >= fy && y < fy + 7);
  const finderOn = (x: number, y: number) => {
    const [fx, fy] = [[0, 0], [N - 7, 0], [0, N - 7]].find(([a, b]) => x >= a && x < a + 7 && y >= b && y < b + 7)!;
    const dx = x - fx, dy = y - fy;
    return dx === 0 || dy === 0 || dx === 6 || dy === 6 || (dx >= 2 && dx <= 4 && dy >= 2 && dy <= 4);
  };
  return (
    <svg viewBox={`0 0 ${N} ${N}`} className="h-28 w-28" role="img" aria-label="QR code ตัวอย่างสำหรับรับสินค้า" shapeRendering="crispEdges">
      <rect width={N} height={N} fill="#fff" />
      {cells.map((on, i) => {
        const x = i % N, y = Math.floor(i / N);
        const fill = finder(x, y) ? finderOn(x, y) : on;
        return fill ? <rect key={i} x={x} y={y} width={1} height={1} fill="#1b1b18" /> : null;
      })}
    </svg>
  );
}
