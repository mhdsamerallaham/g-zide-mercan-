import type { Metadata } from "next";
import { Fraunces, Inter_Tight, JetBrains_Mono } from "next/font/google";
import { CookieConsent } from "@/components/CookieConsent";
import "./globals.css";

// Türkçe glifler (İ, ı, ş, ğ, ç, ö, ü) için latin-ext alt kümesi ve swap zorunlu
const fraunces = Fraunces({
  subsets: ["latin", "latin-ext"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

const interTight = Inter_Tight({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter-tight",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://g-zide-mercan.vercel.app"),
  title: "Güzide Mertcan — Mutfaktan edebiyata, tadı hikâyeye çeviren yazar",
  description:
    "Şef, girişimci ve ilk romanı Bal Kabaklı Cheesecake (Ephesus Yayınları) ile okurlarla buluşan Güzide Mertcan'ın resmî yazar web sitesi.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    siteName: "Güzide Mertcan",
    title: "Güzide Mertcan — Mutfaktan edebiyata, tadı hikâyeye çeviren yazar",
    description:
      "İlk romanı Bal Kabaklı Cheesecake (Ephesus Yayınları) ile okurlarla buluşan Güzide Mertcan'ın resmî yazar web sitesi.",
    url: "https://g-zide-mercan.vercel.app/",
    images: [
      {
        url: "https://g-zide-mercan.vercel.app/og-image.jpg?v=2",
        secureUrl: "https://g-zide-mercan.vercel.app/og-image.jpg?v=2",
        type: "image/jpeg",
        width: 1200,
        height: 630,
        alt: "Güzide Mertcan — Bal Kabaklı Cheesecake resmî yazar web sitesi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@GuzideMertcan",
    creator: "@GuzideMertcan",
    title: "Güzide Mertcan — Yazar & Şef",
    description:
      "Mutfaktan edebiyata, tadı hikâyeye çeviren yazar. İlk romanı Bal Kabaklı Cheesecake.",
    images: ["https://g-zide-mercan.vercel.app/og-image.jpg?v=2"],
  },
  icons: {
    icon: [
      { url: "/favicon.png?v=2", type: "image/png", sizes: "192x192" },
      { url: "/favicon.ico?v=2", sizes: "any" },
    ],
    shortcut: [{ url: "/favicon.ico?v=2" }],
    apple: [{ url: "/apple-touch-icon.png?v=2", sizes: "180x180" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tr"
      className={`${fraunces.variable} ${interTight.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <a href="#ana-icerik" className="skip-link">
          Ana içeriğe geç
        </a>
        {children}
        <CookieConsent />
      </body>
    </html>
  );
}
