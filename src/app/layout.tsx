import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { ServiceWorkerRegistrar } from "@/components/ServiceWorkerRegistrar";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { THEME_INIT_SCRIPT } from "@/lib/theme";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  manifest: "/manifest.webmanifest",
  title: {
    default: `${SITE_NAME} | JLPT N5–N1 Japanese Learning`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Free, offline-friendly Japanese study tools for JLPT N5 through N1: kanji, vocabulary, grammar, kana drills, and spaced repetition with no account required.",
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    url: SITE_URL,
    locale: "en_US",
    images: [
      {
        url: "/og-cover.png",
        width: 1200,
        height: 630,
        alt: `${SITE_NAME} — free JLPT N5–N1 kanji and vocabulary study`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og-cover.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <Script id="tokyolearn-theme-init" strategy="beforeInteractive">
          {THEME_INIT_SCRIPT}
        </Script>
      </head>
      <body className="min-h-screen bg-slate-50 font-sans text-slate-900 antialiased dark:bg-slate-950 dark:text-slate-50">
        <div className="flex min-h-screen flex-col">
          <ServiceWorkerRegistrar />
          <Navbar />

          <div className="flex-1">{children}</div>

          <footer className="border-t border-slate-200 bg-white/60 py-8 dark:border-slate-800 dark:bg-slate-950/60">
            <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-5 text-sm text-slate-600 sm:px-8 dark:text-slate-400">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p>© {new Date().getFullYear()} TokyoLearn. Study at your own pace.</p>
                <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2 font-semibold">
                  <Link href="/blog/" className="hover:text-emerald-700 hover:underline dark:hover:text-emerald-400">Blog</Link>
                  <Link href="/progress/" className="hover:text-emerald-700 hover:underline dark:hover:text-emerald-400">Progress</Link>
                  <Link href="/about/" className="hover:text-emerald-700 hover:underline dark:hover:text-emerald-400">About</Link>
                  <Link href="/open-source/" className="hover:text-emerald-700 hover:underline dark:hover:text-emerald-400">Open Data</Link>
                  <Link href="/privacy/" className="hover:text-emerald-700 hover:underline dark:hover:text-emerald-400">Privacy</Link>
                  <Link href="/terms/" className="hover:text-emerald-700 hover:underline dark:hover:text-emerald-400">Terms</Link>
                </nav>
              </div>
              <p>Static site · No login · Progress saved locally</p>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
