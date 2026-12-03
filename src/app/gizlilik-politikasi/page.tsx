import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Gizlilik Politikası ve KVKK Aydınlatma Metni — Güzide Mertcan",
  description:
    "Güzide Mertcan resmî web sitesi Gizlilik Politikası ve 6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) kapsamında aydınlatma metni.",
  alternates: { canonical: "/gizlilik-politikasi/" },
};

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <main id="ana-icerik" className="bg-paper pb-[75px] pt-32">
        <article className="mx-auto max-w-[780px] px-5 md:px-6">
          <div
            role="note"
            className="mb-8 rounded-[15px] border border-hairline bg-surface p-[19px] text-[14px] text-ink"
          >
            <strong>TASLAK METİN — AVUKAT ONAYI GEREKİR:</strong> Bu metin, 6698 sayılı KVKK için başlangıç taslağı olarak hazırlanmıştır. Yayına alınmadan önce hukuk danışmanı / avukat tarafından onaylanmalı ve köşeli parantez içindeki yer tutucular doldurulmalıdır.
          </div>

          <p className="type-mono-tag mb-2 text-muted">Yasal · KVKK</p>
          <h1 className="type-heading-lg mb-3 text-ink">
            Gizlilik Politikası ve KVKK Aydınlatma Metni
          </h1>
          <p className="type-body mb-8 text-muted">
            Son güncelleme: [GÜNCELLEME TARİHİ — EKLENECEK]
          </p>

          <div className="space-y-6 text-[15px] leading-[1.65] text-muted">
            <section>
              <h2 className="type-heading mb-2 text-ink">1. Veri Sorumlusu</h2>
              <p>
                6698 sayılı Kişisel Verilerin Korunması Kanunu (“KVKK”) uyarınca kişisel verileriniz, veri sorumlusu sıfatıyla{" "}
                <strong className="text-ink">[VERİ SORUMLUSU AD-SOYAD / ŞİRKET UNVANI — EKLENECEK]</strong> tarafından işlenebilir.
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5">
                <li>Adres: [TEBLİGAT ADRESİ — EKLENECEK]</li>
                <li>E-posta: [KVKK / İLETİŞİM E-POSTA ADRESİ — EKLENECEK]</li>
                <li>Web Sitesi: https://g-zide-mercan.vercel.app</li>
              </ul>
            </section>

            <section>
              <h2 className="type-heading mb-2 text-ink">2. İşlenen Kişisel Veriler</h2>
              <ul className="list-disc space-y-1 pl-5">
                <li>İletişim formu: Ad soyad, e-posta adresi, mesaj içeriği.</li>
                <li>Okur bülteni: E-posta adresi ve açık rıza kayıt bilgisi.</li>
                <li>Çerez ve işlem güvenliği: Çerez onay tercihi ve yalnızca açık onay verilmesi hâlinde anonimleştirilmiş ziyaret istatistikleri.</li>
              </ul>
            </section>

            <section>
              <h2 className="type-heading mb-2 text-ink">3. İşleme Amaçları ve Hukuki Sebepler</h2>
              <p>
                Kişisel verileriniz; iletişim taleplerinin yanıtlanması (KVKK m. 5/2-f meşru menfaat veya m. 5/1 açık rıza), okur bülteni gönderimi (KVKK m. 5/1 açık rıza), site güvenliğinin sağlanması ve açık onayınız varsa anonim analitik ölçümleme amaçlarıyla işlenir.
              </p>
            </section>

            <section>
              <h2 className="type-heading mb-2 text-ink">4. KVKK m. 11 Kapsamındaki Haklarınız</h2>
              <p>
                Kişisel verilerinizin işlenip işlenmediğini öğrenme, bilgi talep etme, düzeltilmesini veya silinmesini isteme ve kanuna aykırı işleme nedeniyle zararın giderilmesini talep etme haklarınız için{" "}
                <strong className="text-ink">[KVKK / İLETİŞİM E-POSTA ADRESİ — EKLENECEK]</strong> adresine başvurabilirsiniz.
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
