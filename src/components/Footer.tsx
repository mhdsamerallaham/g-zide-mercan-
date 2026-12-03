"use client";

import Link from "next/link";
import Image from "next/image";

const SECTION_LINKS = [
  { label: "Hakkımda", href: "/#hakkimda" },
  { label: "Kitap", href: "/#kitap" },
  { label: "Alıntılar", href: "/#alintilar" },
  { label: "Basında", href: "/#basinda" },
  { label: "SSS", href: "/#sss" },
  { label: "İletişim & Bülten", href: "/#iletisim" },
];

const SOCIAL_LINKS = [
  { label: "Instagram", href: "https://www.instagram.com/guzidemertcan/" },
  { label: "YouTube", href: "https://www.youtube.com/@Guzide_Mertcan" },
  { label: "TikTok", href: "https://www.tiktok.com/@gzidemertcan" },
  { label: "X (Twitter)", href: "https://x.com/GuzideMertcan" },
];

export function Footer() {
  const openCookiePrefs = () => {
    window.dispatchEvent(new CustomEvent("open-cookie-preferences"));
  };

  return (
    <footer className="bg-night py-[56px] text-white">
      <div className="mx-auto max-w-[1200px] px-5 md:px-6">
        <div className="grid gap-8 border-b border-white/12 pb-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link
              href="/#hero"
              className="inline-flex items-center gap-[11px] text-white no-underline"
            >
              <span
                aria-hidden="true"
                className="relative h-8 w-8 overflow-hidden rounded-full border border-white/20 bg-bordo shrink-0"
              >
                <Image
                  src="/photos/avatar.webp"
                  alt=""
                  width={32}
                  height={32}
                  className="h-full w-full object-cover object-top"
                />
              </span>
              <span className="font-display text-[20px] leading-none tracking-[-0.015em]">
                Güzide Mertcan
              </span>
            </Link>
            <p className="type-body mt-4 max-w-[36ch] text-white/65">
              Mutfaktan edebiyata, tadı hikâyeye çeviren yazar. İlk romanı{" "}
              <em>Bal Kabaklı Cheesecake</em>, Ephesus Yayınları.
            </p>
            <div className="mt-5">
              <Link
                href="/#kitap"
                className="inline-flex min-h-[42px] items-center justify-center rounded-full bg-bordo px-5 text-[13px] font-bold text-white no-underline transition-colors duration-200 hover:bg-[#8E1B39]"
              >
                Kitabı Edin
              </Link>
            </div>
          </div>

          <div className="md:col-span-2">
            <h2 className="type-mono-tag mb-3 text-white/50">Bölümler</h2>
            <ul className="m-0 flex list-none flex-col gap-2 p-0">
              {SECTION_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-[32px] items-center text-[14px] text-white/75 no-underline transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h2 className="type-mono-tag mb-3 text-white/50">Sosyal</h2>
            <ul className="m-0 flex list-none flex-col gap-2 p-0">
              {SOCIAL_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[32px] items-center text-[14px] text-white/75 no-underline transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="type-mono-tag mb-3 text-white/50">Yasal &amp; Gizlilik</h2>
            <ul className="m-0 flex list-none flex-col gap-2 p-0">
              <li>
                <Link
                  href="/gizlilik-politikasi"
                  className="inline-flex min-h-[32px] items-center text-[14px] text-white/75 no-underline transition-colors hover:text-white"
                >
                  Gizlilik Politikası &amp; KVKK
                </Link>
              </li>
              <li>
                <Link
                  href="/kullanim-sartlari"
                  className="inline-flex min-h-[32px] items-center text-[14px] text-white/75 no-underline transition-colors hover:text-white"
                >
                  Kullanım Şartları
                </Link>
              </li>
              <li>
                <Link
                  href="/cerez-politikasi"
                  className="inline-flex min-h-[32px] items-center text-[14px] text-white/75 no-underline transition-colors hover:text-white"
                >
                  Çerez Politikası
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={openCookiePrefs}
                  className="inline-flex min-h-[32px] cursor-pointer items-center border-0 bg-transparent p-0 text-left text-[14px] text-white/75 underline transition-colors hover:text-white"
                >
                  Çerez Tercihleri
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-[12px] text-white/50">
          <span>&copy; 2026 Güzide Mertcan. Tüm hakları saklıdır.</span>
          <span className="type-mono-tag">ISBN 9786256090903 · Ephesus Yayınları</span>
        </div>
      </div>
    </footer>
  );
}
