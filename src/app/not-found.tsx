import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Sayfa Bulunamadı (404) — Güzide Mertcan",
  description:
    "Aradığınız sayfa bulunamadı. Güzide Mertcan ana sayfasına dönebilir veya Bal Kabaklı Cheesecake romanını inceleyebilirsiniz.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main id="ana-icerik" className="grid min-h-[82svh] place-items-center bg-paper px-5 pt-28 pb-16">
        <div className="max-w-[540px] rounded-[15px] border border-hairline bg-surface p-8 text-center">
          <p className="type-mono-tag text-muted">404 · Kayıp Sayfa</p>
          <h1 className="type-heading-lg mt-3 text-ink">
            Bu sayfa henüz yazılmamış
          </h1>
          <p className="type-body mt-3 text-muted">
            Aradığınız bağlantı taşınmış ya da hiç var olmamış olabilir. Ana sayfaya dönebilir veya <em>Bal Kabaklı Cheesecake</em>&apos;e göz atabilirsiniz.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-[11px]">
            <Link
              href="/#kitap"
              className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-bordo px-6 text-[13px] font-bold text-white no-underline transition-colors hover:bg-[#8E1B39]"
            >
              Kitabı Edin
            </Link>
            <Link
              href="/"
              className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-hairline bg-paper px-6 text-[13px] font-medium text-ink no-underline transition-colors hover:bg-hairline"
            >
              Ana Sayfaya Dön
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
