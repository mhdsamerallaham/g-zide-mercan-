"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";

/*
  YAPILANDIRILABİLİR FORM ENDPOINT'LERİ:
  Formspree için: https://formspree.io/f/XXXXXXXX
  Netlify Forms için: form etiketine data-netlify="true" ekleyip endpoint'i "/" yapın.
*/
const FORM_ENDPOINT = "https://formspree.io/f/YER_TUTUCU_ILETISIM_ID";
const NEWSLETTER_ENDPOINT = "https://formspree.io/f/YER_TUTUCU_BULTEN_ID";

const SOCIAL_LINKS = [
  { label: "Instagram", href: "https://www.instagram.com/guzidemertcan/" },
  { label: "YouTube", href: "https://www.youtube.com/@Guzide_Mertcan" },
  { label: "TikTok", href: "https://www.tiktok.com/@gzidemertcan" },
  { label: "X (Twitter)", href: "https://x.com/GuzideMertcan" },
];

function isValidEmail(val: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val.trim());
}

export function ContactSection() {
  // İletişim formu durumları
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [kvkk, setKvkk] = useState(false);
  const [hpContact, setHpContact] = useState("");
  const [contactError, setContactError] = useState("");
  const [contactSuccess, setContactSuccess] = useState("");
  const [contactBusy, setContactBusy] = useState(false);

  // Bülten formu durumları
  const [newsEmail, setNewsEmail] = useState("");
  const [newsKvkk, setNewsKvkk] = useState(false);
  const [hpNews, setHpNews] = useState("");
  const [newsError, setNewsError] = useState("");
  const [newsSuccess, setNewsSuccess] = useState("");
  const [newsBusy, setNewsBusy] = useState(false);

  async function handleContactSubmit(e: FormEvent) {
    e.preventDefault();
    setContactError("");
    setContactSuccess("");

    if (hpContact.trim() !== "") {
      setContactSuccess("Mesajınız alındı. Teşekkür ederiz.");
      return;
    }
    if (name.trim().length < 2) {
      setContactError("Lütfen adınızı ve soyadınızı girin.");
      return;
    }
    if (!isValidEmail(email)) {
      setContactError("Lütfen geçerli bir e-posta adresi girin.");
      return;
    }
    if (message.trim().length < 10) {
      setContactError("Lütfen en az 10 karakterlik bir mesaj yazın.");
      return;
    }
    if (!kvkk) {
      setContactError("Devam etmek için KVKK aydınlatma onayını işaretlemeniz gerekir.");
      return;
    }

    setContactBusy(true);
    try {
      if (FORM_ENDPOINT.includes("YER_TUTUCU")) {
        setContactSuccess(
          "Form doğrulaması başarılı. (Önizleme modu: Gerçek gönderim için ContactSection.tsx içindeki FORM_ENDPOINT sabitini Formspree veya Netlify Forms adresinizle güncelleyin.)"
        );
      } else {
        const res = await fetch(FORM_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ name, email, message }),
        });
        if (!res.ok) throw new Error("submit-failed");
        setContactSuccess("Mesajınız başarıyla iletildi. En kısa sürede dönüş yapılacaktır.");
      }
      setName("");
      setEmail("");
      setMessage("");
      setKvkk(false);
    } catch {
      setContactError("Mesaj şu an gönderilemedi. Lütfen biraz sonra tekrar deneyin.");
    } finally {
      setContactBusy(false);
    }
  }

  async function handleNewsletterSubmit(e: FormEvent) {
    e.preventDefault();
    setNewsError("");
    setNewsSuccess("");

    if (hpNews.trim() !== "") {
      setNewsSuccess("Okur bültenine kaydınız alındı.");
      return;
    }
    if (!isValidEmail(newsEmail)) {
      setNewsError("Lütfen geçerli bir e-posta adresi girin.");
      return;
    }
    if (!newsKvkk) {
      setNewsError("Bültene katılmak için KVKK onayını işaretlemeniz gerekir.");
      return;
    }

    setNewsBusy(true);
    try {
      if (NEWSLETTER_ENDPOINT.includes("YER_TUTUCU")) {
        setNewsSuccess(
          "Bülten kaydı doğrulandı. (Önizleme modu: Gerçek kayıt için ContactSection.tsx içindeki NEWSLETTER_ENDPOINT sabitini güncelleyin.)"
        );
      } else {
        const res = await fetch(NEWSLETTER_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ email: newsEmail }),
        });
        if (!res.ok) throw new Error("submit-failed");
        setNewsSuccess("Hoş geldiniz! Okur bültenine kaydınız tamamlandı.");
      }
      setNewsEmail("");
      setNewsKvkk(false);
    } catch {
      setNewsError("Kayıt sırasında bir sorun oluştu. Lütfen tekrar deneyin.");
    } finally {
      setNewsBusy(false);
    }
  }

  return (
    <section
      id="iletisim"
      aria-labelledby="iletisim-baslik"
      className="scroll-mt-24 border-t border-hairline bg-surface py-[56px] md:py-[75px]"
    >
      <div className="mx-auto max-w-[1200px] px-5 md:px-6">
        <div className="mb-8 md:mb-10">
          <p className="type-mono-tag mb-2 text-muted">06 · İletişim &amp; Bülten</p>
          <h2
            id="iletisim-baslik"
            className="font-display text-[36px] leading-[1.12] tracking-[-0.015em] font-normal text-ink md:text-[52px]"
          >
            Mesaj bırakın, bültene katılın
          </h2>
        </div>

        <div className="grid items-start gap-[11px] md:grid-cols-12 md:gap-6">
          {/* Sol: İletişim Formu */}
          <div className="rounded-[15px] border border-hairline bg-paper p-[19px] md:col-span-7 md:p-7">
            <h3 className="type-heading text-ink">İletişim Formu</h3>
            <p className="type-body mt-1 text-muted">
              Doğrudan e-posta: <span className="text-ink">[E-POSTA ADRESİ — EKLENECEK]</span>
            </p>

            <form onSubmit={handleContactSubmit} noValidate className="mt-5 flex flex-col gap-[11px]">
              {/* Spam koruması: Honeypot */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="hp-contact">Web sitesi</label>
                <input
                  id="hp-contact"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={hpContact}
                  onChange={(e) => setHpContact(e.target.value)}
                />
              </div>

              <div>
                <label htmlFor="contact-name" className="mb-1 block text-[13px] font-medium text-ink">
                  Ad Soyad *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  autoComplete="name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="min-h-[44px] w-full rounded-[5px] border border-hairline bg-paper px-3 text-[15px] text-ink focus:border-ink focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="mb-1 block text-[13px] font-medium text-ink">
                  E-posta Adresi *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="min-h-[44px] w-full rounded-[5px] border border-hairline bg-paper px-3 text-[15px] text-ink focus:border-ink focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="mb-1 block text-[13px] font-medium text-ink">
                  Mesajınız *
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full rounded-[5px] border border-hairline bg-paper p-3 text-[15px] text-ink focus:border-ink focus:outline-none"
                />
              </div>

              <label className="flex min-h-[44px] cursor-pointer items-start gap-3 pt-1 text-[13px] leading-[1.5] text-muted">
                <input
                  type="checkbox"
                  checked={kvkk}
                  onChange={(e) => setKvkk(e.target.checked)}
                  className="mt-0.5 h-5 w-5 shrink-0 accent-bordo"
                />
                <span>
                  <Link href="/gizlilik-politikasi" className="text-ink underline">
                    Gizlilik Politikası ve KVKK Aydınlatma Metni
                  </Link>
                  &apos;ni okudum; talebimin yanıtlanması amacıyla verilerimin işlenmesini onaylıyorum.
                </span>
              </label>

              {contactError && (
                <p role="alert" className="rounded-[5px] border border-hairline bg-surface px-3 py-2 text-[13px] text-ink">
                  {contactError}
                </p>
              )}
              {contactSuccess && (
                <p role="status" aria-live="polite" className="rounded-[5px] border border-hairline bg-surface px-3 py-2 text-[13px] text-ink">
                  {contactSuccess}
                </p>
              )}

              <div className="pt-1">
                <button
                  type="submit"
                  disabled={contactBusy}
                  className="inline-flex min-h-[46px] cursor-pointer items-center justify-center rounded-full bg-bordo px-7 text-[14px] font-bold text-white transition-colors duration-200 hover:bg-[#8E1B39] disabled:opacity-60"
                >
                  {contactBusy ? "Gönderiliyor..." : "Mesajı Gönder"}
                </button>
              </div>
            </form>
          </div>

          {/* Sağ: Bülten & Sosyal Hesaplar */}
          <div className="flex flex-col gap-[11px] md:col-span-5 md:gap-5">
            <div className="rounded-[15px] border border-hairline bg-paper p-[19px] md:p-7">
              <p className="type-mono-tag text-muted">Okur Bülteni</p>
              <h3 className="type-heading mt-1 text-ink">Küçük anlardan mektuplar</h3>
              <p className="type-body mt-2 text-muted">
                İmza günleri, yeni yazılar ve kitap duyuruları için arada bir gelen sakin notlar.
              </p>

              <form onSubmit={handleNewsletterSubmit} noValidate className="mt-4 flex flex-col gap-[11px]">
                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="hp-news">Şirket</label>
                  <input
                    id="hp-news"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={hpNews}
                    onChange={(e) => setHpNews(e.target.value)}
                  />
                </div>

                <div>
                  <label htmlFor="newsletter-email" className="mb-1 block text-[13px] font-medium text-ink">
                    E-posta Adresiniz *
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    autoComplete="email"
                    placeholder="ornek@eposta.com"
                    required
                    value={newsEmail}
                    onChange={(e) => setNewsEmail(e.target.value)}
                    className="min-h-[44px] w-full rounded-[5px] border border-hairline bg-paper px-3 text-[15px] text-ink focus:border-ink focus:outline-none"
                  />
                </div>

                <label className="flex min-h-[44px] cursor-pointer items-start gap-3 text-[13px] leading-[1.5] text-muted">
                  <input
                    type="checkbox"
                    checked={newsKvkk}
                    onChange={(e) => setNewsKvkk(e.target.checked)}
                    className="mt-0.5 h-5 w-5 shrink-0 accent-bordo"
                  />
                  <span>
                    <Link href="/gizlilik-politikasi" className="text-ink underline">
                      KVKK Aydınlatma Metni
                    </Link>{" "}
                    kapsamında bülten almayı onaylıyorum.
                  </span>
                </label>

                {newsError && (
                  <p role="alert" className="rounded-[5px] border border-hairline bg-surface px-3 py-2 text-[13px] text-ink">
                    {newsError}
                  </p>
                )}
                {newsSuccess && (
                  <p role="status" aria-live="polite" className="rounded-[5px] border border-hairline bg-surface px-3 py-2 text-[13px] text-ink">
                    {newsSuccess}
                  </p>
                )}

                <div>
                  <button
                    type="submit"
                    disabled={newsBusy}
                    className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full bg-bordo px-6 text-[13px] font-bold text-white transition-colors duration-200 hover:bg-[#8E1B39] disabled:opacity-60"
                  >
                    {newsBusy ? "Kaydediliyor..." : "Bültene Katıl"}
                  </button>
                </div>
              </form>
            </div>

            <div className="rounded-[15px] border border-hairline bg-paper p-[19px] md:p-7">
              <p className="type-mono-tag text-muted">Resmî Hesaplar</p>
              <ul className="mt-3 flex list-none flex-wrap gap-2 p-0">
                {SOCIAL_LINKS.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center rounded-full border border-hairline bg-surface px-4 text-[13px] font-medium text-ink no-underline transition-colors duration-200 hover:bg-ink hover:text-white"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
