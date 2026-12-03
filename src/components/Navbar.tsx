"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

const NAV_ITEMS = [
  { label: "Hakkımda", href: "/#hakkimda" },
  { label: "Kitap", href: "/#kitap" },
  { label: "Basında", href: "/#basinda" },
  { label: "İletişim", href: "/#iletisim" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header className="fixed top-4 left-0 right-0 z-50 px-4">
      <div className="mx-auto max-w-[1200px]">
        {/* Yüzen hap kapsül navbar: --color-night dolgulu, 15px radius, 12px dikey / 19px yatay */}
        <div className="flex items-center justify-between gap-4 rounded-[15px] bg-night/92 px-[19px] py-[12px] text-white backdrop-blur-md border border-white/10 shadow-[0_2px_2px_0_rgba(0,0,0,0.05)]">
          {/* Sol: Marka işareti (bordo) + beyaz isim */}
          <Link
            href="/#hero"
            className="inline-flex min-h-[40px] items-center gap-[11px] text-white no-underline focus-visible:outline-white"
            aria-label="Güzide Mertcan — Ana Sayfa"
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
                priority
                className="h-full w-full object-cover object-top"
              />
            </span>
            <span className="font-display text-[19px] leading-none tracking-[-0.015em] text-white">
              Güzide Mertcan
            </span>
          </Link>

          {/* Orta: %60 opaklıklı beyaz linkler */}
          <nav aria-label="Ana gezinme" className="hidden md:block">
            <ul className="m-0 flex list-none items-center gap-6 p-0">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="inline-flex min-h-[40px] items-center text-[14px] leading-[1.4] tracking-[-0.005em] text-white/60 no-underline transition-colors duration-200 hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Sağ: Dolu bordo hap CTA + mobil menü butonu */}
          <div className="flex items-center gap-2">
            <a
              href="/#kitap"
              className="hidden sm:inline-flex min-h-[40px] items-center justify-center rounded-full bg-bordo px-5 text-[13px] font-bold tracking-[-0.005em] text-white no-underline transition-colors duration-200 hover:bg-[#8E1B39]"
            >
              Kitabı Edin
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? "Menüyü kapat" : "Menüyü aç"}
              className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors duration-200 hover:bg-white/10 md:hidden"
            >
              <span className="flex w-[18px] flex-col gap-[4.5px]" aria-hidden="true">
                <span
                  className={`block h-[1.5px] w-full bg-white transition-transform duration-200 ${
                    menuOpen ? "translate-y-[6px] rotate-45" : ""
                  }`}
                />
                <span
                  className={`block h-[1.5px] w-full bg-white transition-opacity duration-200 ${
                    menuOpen ? "opacity-0" : ""
                  }`}
                />
                <span
                  className={`block h-[1.5px] w-full bg-white transition-transform duration-200 ${
                    menuOpen ? "-translate-y-[6px] -rotate-45" : ""
                  }`}
                />
              </span>
            </button>
          </div>
        </div>

        {/* Mobil Erişilebilir Menü Paneli */}
        {menuOpen && (
          <nav
            id="mobile-nav-drawer"
            aria-label="Mobil gezinme"
            className="mt-2 rounded-[15px] border border-white/10 bg-night/98 p-[19px] text-white backdrop-blur-md md:hidden"
          >
            <ul className="m-0 flex list-none flex-col gap-1 p-0">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex min-h-[44px] items-center justify-between border-b border-white/10 py-2 font-display text-[22px] leading-[1.25] tracking-[-0.012em] text-white/85 no-underline hover:text-white"
                  >
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-4">
              <a
                href="#kitap"
                onClick={() => setMenuOpen(false)}
                className="inline-flex min-h-[46px] w-full items-center justify-center rounded-full bg-bordo px-6 text-[14px] font-bold tracking-[-0.005em] text-white no-underline transition-colors duration-200 hover:bg-[#8E1B39]"
              >
                Kitabı Edin
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
