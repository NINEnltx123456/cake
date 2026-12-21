export type Product = {
  id: string;
  name: string;
  emoji: string;
  price: number; // บาทต่อหน่วย
  unit: string;
};

export const PRODUCTS: Product[] = [
  { id: "butter-cake", name: "Butter Cake", emoji: "🍰", price: 320, unit: "ชิ้น" },
  { id: "butter-cookies", name: "Butter Cookies", emoji: "🍪", price: 180, unit: "กล่อง" },
];
