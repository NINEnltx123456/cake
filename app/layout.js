import { Prompt } from "next/font/google";
import "./globals.css";

const prompt = Prompt({ subsets: ["thai", "latin"], weight: ["400", "500", "600", "700"], variable: "--font-prompt" });

export const metadata = { title: "STVC Bakery | พรีออเดอร์ขนมปีใหม่ 2027", description: "สั่งจองขนมปีใหม่ล่วงหน้า" };
export const viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }) {
  return (
    <html lang="th">
      <body className={`${prompt.variable} font-sans antialiased`}>{children}</body>
    </html>
  );
}
