import type { Metadata, Viewport } from "next";
import { Noto_Sans_Thai, Fraunces } from "next/font/google";
import "./globals.css";

const body = Noto_Sans_Thai({ subsets: ["thai", "latin"], variable: "--font-body", weight: ["400", "500", "600", "700"] });
const display = Fraunces({ subsets: ["latin"], variable: "--font-display", weight: ["600", "700"] });

export const metadata: Metadata = {
  title: "STVC Bakery · New Year Treats 2027",
  description: "พรีออเดอร์ขนมปีใหม่ รับที่ร้านหรือจัดส่ง",
};
export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th" className={`${body.variable} ${display.variable}`}>
      <body className="font-body min-h-dvh">{children}</body>
    </html>
  );
}
