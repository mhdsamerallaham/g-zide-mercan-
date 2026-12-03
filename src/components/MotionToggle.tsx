"use client";

import { useEffect, useState } from "react";

export const FORCE_MOTION_KEY = "gm_force_motion";
export const MOTION_EVENT = "gm-motion-change";

export function shouldRunMotion(): boolean {
  if (typeof window === "undefined") return false;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduced) return true;
  try {
    return window.localStorage.getItem(FORCE_MOTION_KEY) === "1";
  } catch {
    return false;
  }
}

/*
  Erişilebilirlik (prefers-reduced-motion) açık olan sistemlerde kullanıcıya
  tek tıkla 3D scroll deneyimini açıp kapatma kontrolü sunar.
  Sistem animasyonları zaten açıksa görünmez.
*/
export function MotionToggle() {
  const [osReduced, setOsReduced] = useState(false);
  const [forced, setForced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      setOsReduced(mq.matches);
      try {
        setForced(window.localStorage.getItem(FORCE_MOTION_KEY) === "1");
      } catch {
        setForced(false);
      }
    };
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  if (!osReduced) return null;

  const toggle = () => {
    const next = !forced;
    try {
      window.localStorage.setItem(FORCE_MOTION_KEY, next ? "1" : "0");
    } catch {
      // Depolama kapalıysa bellek üzerinden devam et
    }
    setForced(next);
    window.dispatchEvent(new CustomEvent(MOTION_EVENT, { detail: { forced: next } }));
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={forced}
      className="fixed bottom-4 right-4 z-40 inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-white/20 bg-night/92 px-4 text-[12px] font-medium text-white shadow-[0_2px_2px_0_rgba(0,0,0,0.05)] backdrop-blur-md transition-colors hover:bg-bordo"
    >
      <span
        aria-hidden="true"
        className={`h-2 w-2 rounded-full ${forced ? "bg-white" : "bg-white/40"}`}
      />
      <span>{forced ? "3D Scroll: Açık" : "3D Scroll'u Aç"}</span>
    </button>
  );
}
