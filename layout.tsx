import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Qur'on — transliteratsiya va tarjima",
  description:
    "Arabcha o'qishni bilmaydiganlar uchun Qur'onni transliteratsiya (lotin) orqali o'qish, o'zbekcha, ruscha va inglizcha tarjima bilan.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="uz">
      <body>
        <header className="border-b border-slate-200 bg-white/80 backdrop-blur sticky top-0 z-10">
          <div className="mx-auto max-w-4xl px-4 py-3 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2 font-bold text-brand">
              <span className="text-2xl">☾</span>
              <span className="text-lg">Qur&apos;on o&apos;quvchi</span>
            </Link>
            <Link
              href="/"
              className="text-sm text-slate-500 hover:text-brand transition-colors"
            >
              Suralar
            </Link>
          </div>
        </header>
        <main className="mx-auto max-w-4xl px-4 py-6">{children}</main>
        <footer className="mx-auto max-w-4xl px-4 py-10 text-center text-xs text-slate-400">
          <p>
            Ma&apos;lumotlar manbasi:{" "}
            <a
              href="https://alquran.cloud"
              className="underline hover:text-brand"
              target="_blank"
              rel="noreferrer"
            >
              AlQuran Cloud API
            </a>
          </p>
        </footer>
      </body>
    </html>
  );
}
