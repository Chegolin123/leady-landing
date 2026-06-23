import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://leadycrm.ru"),
  title: "Leady — CRM в Telegram для малого бизнеса",
  description:
    "Управляй сделками и клиентами не выходя из мессенджера. Быстрая CRM для бизнеса от 999 ₽/мес.",
  keywords: "CRM, telegram, бот, сделки, продажи, малый бизнес, автоматизация, leady",
  icons: { icon: "/icon.svg" },
  openGraph: {
    title: "Leady — CRM в Telegram",
    description: "Управляй сделками и клиентами не выходя из мессенджера. От 999 ₽/мес.",
    url: "https://leadycrm.ru",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className="dark scroll-smooth">
      <body className="antialiased bg-background text-text-primary font-body">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
