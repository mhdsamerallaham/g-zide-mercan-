"use client";

import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export function CookiePolicyContent() {
  return (
    <>
      <Navbar />
      <main id="ana-icerik" className="bg-paper pb-[75px] pt-32">
        <article className="mx-auto max-w-[780px] px-5 md:px-6">
          <div
            role="note"
            className="mb-8 rounded-[15px] border border-hairline bg-surface p-[19px] text-[14px] text-ink"
          >
            <strong>TASLAK METİN — AVUKAT ONAYI GEREKİR:</strong> Bu Çerez Politikası taslak olarak hazırlanmıştır; yayına alınmadan önce hukuk danışmanı / avukat onayı alınmalıdır.
          </div>

          <p className="type-mono-tag mb-2 text-muted">Yasal · Çerezler</p>
          <h1 className="type-heading-lg mb-3 text-ink">Çerez Politikası</h1>
          <p className="type-body mb-8 text-muted">
            Son güncelleme: [GÜNCELLEME TARİHİ — EKLENECEK]
          </p>

          <div className="space-y-6 text-[15px] leading-[1.65] text-muted">
            <section>
              <h2 className="type-heading mb-2 text-ink">1. Zorunlu Çerezler</h2>
              <p>
                Çerez onay tercihinizi (<code>gm_cookie_consent</code>) saklamak ve sitenin temel erişilebilirlik/güvenlik işlevlerini sağlamak için kullanılır.
              </p>
            </section>
            <section>
              <h2 className="type-heading mb-2 text-ink">2. Analitik Çerezler (İsteğe Bağlı)</h2>
              <p>
                Ziyaret istatistiklerini anonim olarak ölçen analitik araçlar (GA4 veya Plausible) <strong>yalnızca</strong> açık onay verdiğinizde yüklenir; reddederseniz hiç çalıştırılmaz.
              </p>
            </section>
            <section>
              <h2 className="type-heading mb-2 text-ink">3. Tercih Yönetimi</h2>
              <p className="mb-4">
                Çerez onayınızı dilediğiniz zaman aşağıdaki butondan veya sayfa altındaki “Çerez Tercihleri” bağlantısından değiştirebilirsiniz.
              </p>
              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent("open-cookie-preferences"))}
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full border border-hairline bg-surface px-6 text-[13px] font-medium text-ink transition-colors hover:bg-hairline"
              >
                Çerez Tercihlerini Aç
              </button>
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
