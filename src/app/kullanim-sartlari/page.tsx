import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Kullanım Şartları — Güzide Mertcan",
  description:
    "Güzide Mertcan resmî web sitesi Kullanım Şartları, telif hakları ve dış bağlantılara ilişkin sorumluluk sınırları.",
  alternates: { canonical: "/kullanim-sartlari/" },
};

export default function TermsPage() {
  return (
    <>
      <Navbar />
      <main id="ana-icerik" className="bg-paper pb-[75px] pt-32">
        <article className="mx-auto max-w-[780px] px-5 md:px-6">
          <div
            role="note"
            className="mb-8 rounded-[15px] border border-hairline bg-surface p-[19px] text-[14px] text-ink"
          >
            <strong>TASLAK METİN — AVUKAT ONAYI GEREKİR:</strong> Bu Kullanım Şartları taslak olarak hazırlanmıştır; yayına alınmadan önce hukuk danışmanı / avukat onayı alınmalıdır.
          </div>

          <p className="type-mono-tag mb-2 text-muted">Yasal · Koşullar</p>
          <h1 className="type-heading-lg mb-3 text-ink">Kullanım Şartları</h1>
          <p className="type-body mb-8 text-muted">
            Son güncelleme: [GÜNCELLEME TARİHİ — EKLENECEK]
          </p>

          <div className="space-y-6 text-[15px] leading-[1.65] text-muted">
            <section>
              <h2 className="type-heading mb-2 text-ink">1. Kapsam</h2>
              <p>
                Bu web sitesi (https://g-zide-mercan.vercel.app), yazar Güzide Mertcan hakkında bilgilendirme yapmak, ilk romanı <em>Bal Kabaklı Cheesecake</em>&apos;i tanıtmak ve okur/basın iletişimini sağlamak amacıyla hazırlanmıştır.
              </p>
            </section>
            <section>
              <h2 className="type-heading mb-2 text-ink">2. Fikri Mülkiyet Hakları</h2>
              <p>
                Sitede yer alan tüm özgün metinler, fotoğraflar ve tasarım öğeleri 5846 sayılı Fikir ve Sanat Eserleri Kanunu kapsamında korunur. <em>Bal Kabaklı Cheesecake</em> kitabına ilişkin basılı içerik, kapak ve yayınevi hakları yazar ve Ephesus Yayınları&apos;na aittir.
              </p>
            </section>
            <section>
              <h2 className="type-heading mb-2 text-ink">3. Dış Bağlantılar ve Yetki</h2>
              <p>
                Basın haberleri ve sosyal medya hesaplarına verilen bağlantılar yalnızca bilgilendirme amaçlıdır. Bu şartlar Türkiye Cumhuriyeti kanunlarına tabidir; yetkili merci{" "}
                <strong className="text-ink">[YETKİLİ MAHKEME — EKLENECEK]</strong>&apos;dir.
              </p>
            </section>
          </div>

          <div className="mt-10 border-t border-hairline pt-6">
            <Link
              href="/#kitap"
              className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-bordo px-6 text-[13px] font-bold text-white no-underline transition-colors hover:bg-[#8E1B39]"
            >
              Kitabı Edin
            </Link>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
