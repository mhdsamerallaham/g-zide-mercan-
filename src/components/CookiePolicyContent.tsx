"use client";

import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const COOKIE_ROWS = [
  {
    name: "gm_cookie_consent",
    type: "Zorunlu (Birinci Taraf · localStorage)",
    purpose:
      "Ziyaretçinin çerez tercihini (zorunlu ve analitik onay durumu ile güncelleme tarihini) tarayıcıda saklar; her sayfa yenilemesinde banner'ın tekrar açılmasını önler.",
    duration: "Tarayıcı verileri temizlenene kadar",
    basis: "Meşru menfaat (KVKK m. 5/2-f) — Açık rıza gerektirmez",
  },
  {
    name: "_ga, _ga_* (GA4) veya Plausible",
    type: "Analitik (İsteğe Bağlı)",
    purpose:
      "Sayfa görüntülenme sayılarını ve en çok okunan bölümleri anonim/toplu istatistiklerle ölçer (IP anonimleştirme açık). Yalnızca çerez banner'ından veya tercihler penceresinden açık onay verdiğinizde yüklenir.",
    duration: "GA4 için en fazla 13 ay · Plausible çerezsiz",
    basis: "Açık rıza (KVKK m. 5/1)",
  },
];

export function CookiePolicyContent() {
  return (
    <>
      <Navbar />
      <main id="ana-icerik" className="bg-paper pb-[75px] pt-32">
        <article className="mx-auto max-w-[820px] px-5 md:px-6">
          <div
            role="note"
            className="mb-8 rounded-[15px] border border-hairline bg-surface p-[19px] text-[14px] leading-[1.6] text-ink"
          >
            <strong>TASLAK METİN — AVUKAT ONAYI GEREKİR:</strong> Bu Çerez Politikası, 6698 sayılı KVKK ve Kişisel Verileri Koruma Kurumu&apos;nun Çerez Uygulamaları Rehberi doğrultusunda hazırlanmış taslaktır. Resmî kullanım öncesinde hukuk danışmanı onayı alınmalı ve köşeli parantez içindeki yer tutucular doldurulmalıdır.
          </div>

          <p className="type-mono-tag mb-2 text-muted">Yasal · Çerez Aydınlatma Metni</p>
          <h1 className="type-heading-lg mb-3 text-ink">Çerez Politikası</h1>
          <p className="type-body mb-8 text-muted">
            Alan adı: <span className="text-ink">https://g-zide-mercan.vercel.app</span> · Son güncelleme: 03.12.2026
          </p>

          <div className="space-y-8 text-[15px] leading-[1.65] text-muted">
            <section>
              <h2 className="type-heading mb-3 text-ink">1. Amaç ve Kapsam</h2>
              <p>
                Bu Çerez Politikası, yazar Güzide Mertcan&apos;ın resmî web sitesini ziyaret ettiğinizde tarayıcınızda saklanan çerezler ve yerel depolama (<code>localStorage</code>) kayıtları hakkında 6698 sayılı Kişisel Verilerin Korunması Kanunu (“KVKK”) kapsamında şeffaf biçimde bilgilendirme yapmak amacıyla hazırlanmıştır.
              </p>
            </section>

            <section>
              <h2 className="type-heading mb-3 text-ink">2. Çerez ve Yerel Depolama Nedir?</h2>
              <p>
                Çerezler, bir web sitesini ziyaret ettiğinizde tarayıcınız aracılığıyla cihazınıza kaydedilen küçük metin dosyalarıdır. Yerel depolama (<code>localStorage</code>) ise tercihlerinizin sunucuya gönderilmeden yalnızca kendi tarayıcınızda tutulmasını sağlayan modern bir tarayıcı belleğidir. Sitemizde yalnızca sitenin sağlıklı çalışması için gerekli kayıtlar ve açık rızanıza bağlı anonim ölçümleme araçları yer alır.
              </p>
            </section>

            <section>
              <h2 className="type-heading mb-3 text-ink">3. Sitemizde Kullanılan Çerez ve Depolama Kayıtları</h2>
              <p className="mb-4">
                Sitemizde <strong>reklam, yeniden pazarlama (remarketing) veya davranışsal profilleme çerezleri kullanılmamaktadır.</strong> Aktif ve isteğe bağlı kayıtların dökümü aşağıdadır:
              </p>

              <div className="overflow-x-auto rounded-[15px] border border-hairline">
                <table className="w-full border-collapse text-left text-[13px] leading-[1.5]">
                  <thead>
                    <tr className="border-b border-hairline bg-surface text-ink">
                      <th className="p-3.5 font-semibold">Ad / Kaynak</th>
                      <th className="p-3.5 font-semibold">Kategori</th>
                      <th className="p-3.5 font-semibold">Kullanım Amacı</th>
                      <th className="p-3.5 font-semibold">Saklama Süresi</th>
                      <th className="p-3.5 font-semibold">Hukuki Sebep</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-hairline bg-paper">
                    {COOKIE_ROWS.map((row) => (
                      <tr key={row.name} className="align-top">
                        <td className="p-3.5 font-mono text-[12px] text-ink">{row.name}</td>
                        <td className="p-3.5 text-ink">{row.type}</td>
                        <td className="p-3.5 text-muted">{row.purpose}</td>
                        <td className="p-3.5 text-muted">{row.duration}</td>
                        <td className="p-3.5 text-muted">{row.basis}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section>
              <h2 className="type-heading mb-3 text-ink">4. Çerezlerin Çalışma Prensibi ve Yurt Dışı Aktarım</h2>
              <p>
                Ziyaretiniz başladığında analitik betikler <strong>varsayılan olarak devre dışıdır</strong> ve cihazınıza herhangi bir analitik çerez yerleştirilmez. Yalnızca çerez onay penceresinden “Kabul Et” seçeneğini veya Tercihler ekranından “Analitik Çerezler” onayını işaretlemeniz hâlinde ilgili ölçümleme betiği etkinleşir. Web sitemizin statik barındırma altyapısı (Vercel) ve onay vermeniz hâlinde isteğe bağlı analitik sağlayıcılar yurt dışı merkezli sunucular kullanabilir; bu süreçte KVKK m. 9 kapsamındaki güvenceler esas alınır.
              </p>
            </section>

            <section>
              <h2 className="type-heading mb-3 text-ink">5. Çerez Tercihlerinizi Yönetme ve Geri Alma</h2>
              <p className="mb-4">
                Verdiğiniz onayı dilediğiniz zaman hiçbir kısıtlama olmadan değiştirebilir veya geri alabilirsiniz:
              </p>
              <div className="mb-5 rounded-[15px] border border-hairline bg-surface p-[19px]">
                <p className="mb-3 text-[14px] text-ink">
                  Sitemiz üzerindeki anlık tercih panelinden analitik çerezleri tek tıkla açıp kapatabilirsiniz:
                </p>
                <button
                  type="button"
                  onClick={() => window.dispatchEvent(new CustomEvent("open-cookie-preferences"))}
                  className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full border border-hairline bg-paper px-6 text-[13px] font-medium text-ink transition-colors hover:bg-hairline"
                >
                  Çerez Tercihlerini Yönet
                </button>
              </div>
              <p className="mb-2 text-ink font-medium">Tarayıcı ayarlarından çerez silme / engelleme:</p>
              <ul className="list-disc space-y-1 pl-5">
                <li><strong>Google Chrome:</strong> Ayarlar &rarr; Gizlilik ve güvenlik &rarr; Üçüncü taraf çerezleri / Site verileri</li>
                <li><strong>Safari:</strong> Ayarlar &rarr; Gizlilik &rarr; Web Sitesi Verilerini Yönet</li>
                <li><strong>Mozilla Firefox:</strong> Ayarlar &rarr; Gizlilik ve Güvenlik &rarr; Çerezler ve Site Verileri</li>
                <li><strong>Microsoft Edge:</strong> Ayarlar &rarr; Çerezler ve site izinleri &rarr; Çerezleri ve site verilerini yönet ve sil</li>
              </ul>
            </section>

            <section>
              <h2 className="type-heading mb-3 text-ink">6. İlgili Kişi Hakları ve İletişim</h2>
              <p>
                KVKK m. 11 kapsamındaki haklarınız ve veri sorumlusu bilgileri hakkında ayrıntılı bilgi için{" "}
                <Link href="/gizlilik-politikasi" className="text-ink underline">
                  Gizlilik Politikası ve KVKK Aydınlatma Metni
                </Link>{" "}
                sayfamızı inceleyebilir, çerezlere ilişkin taleplerinizi{" "}
                <strong className="text-ink">[KVKK / İLETİŞİM E-POSTA ADRESİ — EKLENECEK]</strong> adresine iletebilirsiniz.
              </p>
            </section>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-6">
            <Link href="/" className="text-[14px] text-muted underline hover:text-ink">
              &larr; Ana sayfaya dön
            </Link>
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
