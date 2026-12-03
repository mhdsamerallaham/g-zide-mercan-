"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const CONSENT_KEY = "gm_cookie_consent";

/*
  ANALİTİK YAPILANDIRMASI:
  Analitik betiği YALNIZCA kullanıcı çerez banner'ından veya tercihler penceresinden
  açık onay (analytics: true) verdiğinde yüklenir.
*/
const ANALYTICS_CONFIG = {
  provider: "ga4" as "ga4" | "plausible",
  ga4Id: "G-XXXXXXXXXX", // Gerçek GA4 ölçüm kimliğinizi yazın
  plausibleDomain: "ALANADI.com", // Plausible kullanıyorsanız alan adınızı yazın
};

type ConsentState = {
  necessary: true;
  analytics: boolean;
  updatedAt: string;
};

let analyticsInjected = false;

function injectAnalyticsIfApproved(consent: ConsentState) {
  if (analyticsInjected || !consent.analytics) return;

  if (ANALYTICS_CONFIG.provider === "ga4") {
    if (!ANALYTICS_CONFIG.ga4Id || ANALYTICS_CONFIG.ga4Id === "G-XXXXXXXXXX") {
      analyticsInjected = true;
      return;
    }
    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ANALYTICS_CONFIG.ga4Id)}`;
    document.head.appendChild(script);

    const w = window as unknown as {
      dataLayer?: unknown[];
      gtag?: (...args: unknown[]) => void;
    };
    w.dataLayer = w.dataLayer || [];
    w.gtag = (...args: unknown[]) => {
      w.dataLayer?.push(args);
    };
    w.gtag("js", new Date());
    w.gtag("config", ANALYTICS_CONFIG.ga4Id, { anonymize_ip: true });
    analyticsInjected = true;
  } else if (ANALYTICS_CONFIG.provider === "plausible") {
    if (!ANALYTICS_CONFIG.plausibleDomain || ANALYTICS_CONFIG.plausibleDomain === "ALANADI.com") {
      analyticsInjected = true;
      return;
    }
    const script = document.createElement("script");
    script.defer = true;
    script.dataset.domain = ANALYTICS_CONFIG.plausibleDomain;
    script.src = "https://plausible.io/js/script.js";
    document.head.appendChild(script);
    analyticsInjected = true;
  }
}

export function CookieConsent() {
  const [showBanner, setShowBanner] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [analyticsAllowed, setAnalyticsAllowed] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(CONSENT_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as ConsentState;
        setAnalyticsAllowed(Boolean(parsed.analytics));
        injectAnalyticsIfApproved(parsed);
        setShowBanner(false);
      } else {
        setShowBanner(true);
      }
    } catch {
      setShowBanner(true);
    }

    const onOpenPrefs = () => setShowModal(true);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowModal(false);
    };

    window.addEventListener("open-cookie-preferences", onOpenPrefs);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("open-cookie-preferences", onOpenPrefs);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  function persist(analytics: boolean) {
    const payload: ConsentState = {
      necessary: true,
      analytics,
      updatedAt: new Date().toISOString(),
    };
    try {
      window.localStorage.setItem(CONSENT_KEY, JSON.stringify(payload));
    } catch {
      // Depolama kapalıysa devam et
    }
    setAnalyticsAllowed(analytics);
    injectAnalyticsIfApproved(payload);
    setShowBanner(false);
    setShowModal(false);
  }

  return (
    <>
      {/* Çerez Onay Banner'ı — Kabul / Reddet / Tercihler eşit görünürlükte */}
      {showBanner && (
        <div
          id="cookie-banner"
          role="dialog"
          aria-labelledby="cookie-banner-title"
          aria-describedby="cookie-banner-desc"
          className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-[920px] rounded-[15px] border border-white/15 bg-night p-[19px] text-white shadow-[0_2px_2px_0_rgba(0,0,0,0.05)]"
        >
          <div className="flex flex-col gap-4">
            <div>
              <h2 id="cookie-banner-title" className="font-display text-[20px] font-normal text-white">
                Çerez Tercihleriniz
              </h2>
              <p id="cookie-banner-desc" className="mt-1 text-[13px] leading-[1.5] text-white/75">
                Zorunlu çerezler sitenin çalışması için gereklidir. Analitik çerezler yalnızca açık onayınızla yüklenir. Detaylar için{" "}
                <Link href="/cerez-politikasi" className="text-white underline">
                  Çerez Politikası
                </Link>
                &apos;nı inceleyebilirsiniz.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              <button
                type="button"
                onClick={() => persist(true)}
                className="min-h-[44px] cursor-pointer rounded-full border border-white/40 bg-white/10 px-4 text-[13px] font-bold text-white transition-colors hover:bg-white hover:text-night"
              >
                Kabul Et
              </button>
              <button
                type="button"
                onClick={() => persist(false)}
                className="min-h-[44px] cursor-pointer rounded-full border border-white/40 bg-white/10 px-4 text-[13px] font-bold text-white transition-colors hover:bg-white hover:text-night"
              >
                Reddet
              </button>
              <button
                type="button"
                onClick={() => setShowModal(true)}
                className="min-h-[44px] cursor-pointer rounded-full border border-white/40 bg-white/10 px-4 text-[13px] font-bold text-white transition-colors hover:bg-white hover:text-night"
              >
                Tercihler
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Çerez Tercihleri Modalı */}
      {showModal && (
        <div
          id="cookie-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cookie-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowModal(false);
          }}
          className="fixed inset-0 z-[60] grid place-items-center bg-night/75 p-4 backdrop-blur-xs"
        >
          <div className="w-full max-w-[520px] rounded-[15px] border border-hairline bg-paper p-6 text-ink">
            <h2 id="cookie-modal-title" className="type-heading text-ink">
              Çerez Tercihlerini Yönet
            </h2>
            <p className="type-body mt-2 text-muted">
              Tercihinizi dilediğiniz zaman sayfa altındaki “Çerez Tercihleri” bağlantısından güncelleyebilirsiniz.
            </p>

            <div className="mt-4 divide-y divide-hairline border-y border-hairline">
              <div className="flex items-start justify-between gap-4 py-4">
                <div>
                  <p className="text-[14px] font-semibold text-ink">Zorunlu Çerezler</p>
                  <p className="mt-0.5 text-[13px] text-muted">
                    Çerez tercihinizin hatırlanması ve sitenin temel işlevleri için gereklidir.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked
                  disabled
                  aria-label="Zorunlu çerezler aktiftir"
                  className="mt-1 h-5 w-5 accent-bordo"
                />
              </div>

              <label className="flex cursor-pointer items-start justify-between gap-4 py-4">
                <div>
                  <span className="block text-[14px] font-semibold text-ink">Analitik Çerezler</span>
                  <span className="mt-0.5 block text-[13px] text-muted">
                    Ziyaret istatistiklerini anonim olarak ölçer. Yalnızca siz onaylarsanız yüklenir.
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={analyticsAllowed}
                  onChange={(e) => setAnalyticsAllowed(e.target.checked)}
                  className="mt-1 h-5 w-5 accent-bordo"
                />
              </label>
            </div>

            <div className="mt-5 flex flex-wrap justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="min-h-[44px] cursor-pointer rounded-full border border-hairline bg-surface px-5 text-[13px] font-medium text-ink transition-colors hover:bg-hairline"
              >
                Kapat
              </button>
              <button
                type="button"
                onClick={() => persist(analyticsAllowed)}
                className="min-h-[44px] cursor-pointer rounded-full bg-bordo px-6 text-[13px] font-bold text-white transition-colors hover:bg-[#8E1B39]"
              >
                Tercihleri Kaydet
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
