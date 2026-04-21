import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "QA Prep Tracker - 21-Day Software Test Engineer Interview Prep",
  description:
    "Comprehensive 21-day interview preparation for Junior/Mid-Level Software Test Engineers. Manual testing, Selenium, Playwright, SQL, API testing, JMeter, and more.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}

function SiteHeader() {
  return (
    <header className="border-b border-[var(--border)] bg-[var(--background)]/80 backdrop-blur sticky top-0 z-10">
      <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent)] text-white font-bold text-sm shadow-sm group-hover:scale-105 transition">
            QA
          </span>
          <span className="font-semibold tracking-tight">QA Prep Tracker</span>
        </Link>
        <nav className="text-sm text-[var(--muted)]">
          <span>21-day sprint - STE interview</span>
        </nav>
      </div>
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className="border-t border-[var(--border)] mt-16 py-6">
      <div className="max-w-4xl mx-auto px-6 text-xs text-[var(--muted)] flex justify-between">
        <span>Started 2026-04-21 - Target 2026-05-12</span>
        <span>
          Notes in{" "}
          <code className="font-mono text-[var(--foreground)]">
            content/days/
          </code>
        </span>
      </div>
    </footer>
  );
}
