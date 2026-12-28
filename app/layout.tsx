import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { LanguageProvider } from "../components/Language";
import { getDict, getLang, getTheme } from "../lib/i18n/server";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PoloForge | Quality Polos & Apparel",
  description: "PoloForge.com: quality polos and apparel.",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const [lang, t, theme] = await Promise.all([getLang(), getDict(), getTheme()]);
  return (
    <html suppressHydrationWarning
      lang={lang}
      dir={lang === "ar" ? "rtl" : "ltr"}
      data-theme={theme}
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <LanguageProvider lang={lang} t={t}>{children}</LanguageProvider>
      </body>
    </html>
  );
}
