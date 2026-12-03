"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MILESTONES } from "@/data/profile";
import { MOTION_EVENT, shouldRunMotion } from "@/components/MotionToggle";

/*
  SİNEMATİK TEK-ÇEKİM 3D SCROLL SAHNESİ (GÖLGELENMESİZ / 60FPS CANVAS)
  - 25 karelik optik akış dizisi (/photos/seq/f-00.webp .. f-24.webp) tek bir <canvas>
    üzerine çizilir; aynı anda yalnızca TEK bir net kare görünür (çift pozlama/gölgelenme yok).
  - Gözler ilk kareden itibaren doğrudan izleyiciye bakar; kaydırdıkça yalnızca Güzide Mertcan
    bağımsız sıcak ışık halesi önünde 3D derinlik ve ince Y-ekseni dönüşüyle sağdan sola
    süzülürken ifadesi sakin göz temasından sıcak bir tebessüme akıcı biçimde açılır.
  - gsap.ticker ile eylemsizlik yumuşatması (inertial damping) fare tekerleğindeki adım
    sıçramalarını ipek gibi yumuşatır.
*/

const FRAME_COUNT = 25;
const CANVAS_W = 640;
const CANVAS_H = 854;

function frameUrl(index: number) {
  return `/photos/seq/f-${String(index).padStart(2, "0")}.webp`;
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const haloRef = useRef<HTMLDivElement>(null);
  const auraRef = useRef<HTMLDivElement>(null);
  const personRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const storyRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);

  const [motionEnabled, setMotionEnabled] = useState(false);
  const [canvasReady, setCanvasReady] = useState(false);

  // 25 kareyi arka planda önbelleğe al ve 0. kare hazır olur olmaz canvas'a çiz
  const imagesRef = useRef<(HTMLImageElement | null)[]>(Array(FRAME_COUNT).fill(null));
  const lastDrawnRef = useRef<number>(-1);

  const drawFrame = (idx: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const clamped = Math.max(0, Math.min(FRAME_COUNT - 1, idx));
    if (clamped === lastDrawnRef.current) return;

    // İstenen kare henüz inmediyse en yakın hazır kareyi çiz (asla boş kare gösterme)
    let img = imagesRef.current[clamped];
    if (!img || !img.complete || img.naturalWidth === 0) {
      for (let d = 1; d < FRAME_COUNT; d++) {
        const left = imagesRef.current[clamped - d];
        if (left && left.complete && left.naturalWidth > 0) {
          img = left;
          break;
        }
        const right = imagesRef.current[clamped + d];
        if (right && right.complete && right.naturalWidth > 0) {
          img = right;
          break;
        }
      }
    }
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const ctx2d = canvas.getContext("2d");
    if (!ctx2d) return;
    ctx2d.clearRect(0, 0, CANVAS_W, CANVAS_H);
    ctx2d.drawImage(img, 0, 0, CANVAS_W, CANVAS_H);
    lastDrawnRef.current = clamped;
  };

  useEffect(() => {
    let cancelled = false;
    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new window.Image();
      img.decoding = "async";
      img.src = frameUrl(i);
      img.onload = () => {
        if (cancelled) return;
        imagesRef.current[i] = img;
        if (i === 0) {
          lastDrawnRef.current = -1;
          drawFrame(0);
          setCanvasReady(true);
        }
      };
    }
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setMotionEnabled(shouldRunMotion());
    sync();
    mq.addEventListener("change", sync);
    window.addEventListener(MOTION_EVENT, sync);
    return () => {
      mq.removeEventListener("change", sync);
      window.removeEventListener(MOTION_EVENT, sync);
    };
  }, []);

  useEffect(() => {
    if (!motionEnabled) {
      lastDrawnRef.current = -1;
      drawFrame(0);
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });

    const section = sectionRef.current;
    const halo = haloRef.current;
    const aura = auraRef.current;
    const person = personRef.current;
    const content = contentRef.current;
    const story = storyRef.current;
    const progress = progressRef.current;
    if (!section || !halo || !aura || !person || !content || !story || !progress) return;

    // İpek gibi akıcı kare ilerleyişi için eylemsizlik (inertial lerp)
    let targetProg = 0;
    let smoothProg = 0;

    const tick = (_time: number, deltaTime: number) => {
      const dt = Math.min(0.05, deltaTime / 1000);
      const factor = 1 - Math.exp(-9 * dt);
      smoothProg += (targetProg - smoothProg) * factor;
      // %8..%82 kaydırma aralığında 0..24 kareleri kesintisiz ilerler
      const norm = Math.max(0, Math.min(1, (smoothProg - 0.08) / 0.74));
      const idx = Math.round(norm * (FRAME_COUNT - 1));
      drawFrame(idx);
    };
    gsap.ticker.add(tick);

    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: "(min-width: 768px)",
        isMobile: "(max-width: 767px)",
      },
      (ctx) => {
        const { isDesktop } = ctx.conditions as { isDesktop: boolean; isMobile: boolean };

        gsap.from(content.children, {
          y: 16,
          opacity: 0,
          duration: 0.38,
          stagger: 0.07,
          ease: "power2.out",
          clearProps: "transform,opacity",
        });

        const startX = isDesktop ? "18vw" : "0vw";
        const midX = isDesktop ? "-1vw" : "0vw";
        const endX = isDesktop ? "-21vw" : "0vw";
        const startY = isDesktop ? "2vh" : "0vh";
        const endY = isDesktop ? "3vh" : "-1vh";

        gsap.set(person, {
          x: startX,
          y: startY,
          z: 0,
          scale: isDesktop ? 1.03 : 1.04,
          rotationY: isDesktop ? 6 : 3,
          transformOrigin: "50% 34%",
        });

        gsap.set(halo, {
          x: isDesktop ? "18vw" : "0vw",
          y: isDesktop ? "-4vh" : "-19vh",
          scale: isDesktop ? 1.0 : 0.92,
        });

        gsap.set(aura, {
          x: isDesktop ? "14vw" : "0vw",
          y: isDesktop ? "-2vh" : "-16vh",
          scale: 1,
          opacity: 0.8,
        });

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: isDesktop ? "+=220%" : "+=175%",
            pin: true,
            scrub: 0.95, // İpek gibi yumuşak sinematik eylemsizlik
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              targetProg = self.progress;
            },
          },
        });

        // 1) Hero metni yukarı süzülerek çekilir
        tl.to(content, { autoAlpha: 0, y: -44, duration: 0.18, ease: "power1.out" }, 0);

        // 2) Bağımsız arka ışık halesi daha yavaş parallax ile kişiyi takip eder
        tl.to(
          halo,
          {
            x: isDesktop ? "-19vw" : "0vw",
            y: isDesktop ? "-2vh" : "-21vh",
            scale: isDesktop ? 1.08 : 0.86,
            duration: 0.64,
            ease: "sine.inOut",
          },
          0.06
        ).to(
          aura,
          {
            x: isDesktop ? "-24vw" : "0vw",
            y: isDesktop ? "0vh" : "-19vh",
            scale: 1.16,
            opacity: 0.6,
            duration: 0.72,
            ease: "sine.inOut",
          },
          0.08
        );

        // 3) YALNIZCA KİŞİ: Tek kesintisiz 3D süzülüş (sağdan sola + derinlik + Y-ekseni dönüşü)
        tl.to(
          person,
          {
            x: midX,
            z: isDesktop ? 82 : 34,
            scale: isDesktop ? 1.07 : 1.0,
            rotationY: isDesktop ? -2 : -2,
            duration: 0.3,
            ease: "sine.inOut",
          },
          0.06
        ).to(
          person,
          {
            x: endX,
            y: endY,
            z: isDesktop ? 24 : 0,
            scale: isDesktop ? 1.0 : 0.92,
            rotationY: isDesktop ? -6 : 2,
            duration: 0.32,
            ease: "sine.inOut",
          },
          0.36
        );

        // 4) Kişi solda bize gülümseyerek bakarken sağda mesleki duraklar sırayla belirir
        tl.to(story, { autoAlpha: 1, duration: 0.06 }, 0.46).fromTo(
          progress,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.48 },
          0.5
        );

        const chapters = gsap.utils.toArray<HTMLElement>("[data-hero-chapter]", story);
        const slot = 0.48 / chapters.length;
        chapters.forEach((el, i) => {
          const t = 0.5 + i * slot;
          tl.fromTo(el, { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: slot * 0.44, ease: "power1.out" }, t);
          if (i < chapters.length - 1) {
            tl.to(el, { autoAlpha: 0, y: -20, duration: slot * 0.26, ease: "power1.in" }, t + slot * 0.74);
          }
        });

        tl.to({}, { duration: 0.04 });
      }
    );

    return () => {
      gsap.ticker.remove(tick);
      mm.revert();
    };
  }, [motionEnabled]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      aria-labelledby="hero-heading"
      className="relative flex min-h-[100svh] w-full items-end overflow-hidden bg-night text-white [transform:translateZ(0)] [backface-visibility:hidden]"
    >
      {/* 3D Sahne: Bağımsız ışık katmanları + tek-kare 60fps şeffaf kişi katmanı */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden [perspective:1400px] [perspective-origin:50%_46%]">
        {/* Uzak derinlik: atmosferik bordo aura */}
        <div
          ref={auraRef}
          aria-hidden="true"
          className="absolute inset-0 m-auto h-[110vmin] w-[110vmin] rounded-full opacity-80 will-change-transform"
          style={{
            background:
              "radial-gradient(circle, rgba(122,22,48,0.55) 0%, rgba(90,15,31,0.3) 44%, rgba(26,10,14,0) 72%)",
          }}
        />

        {/* Orta derinlik: sıcak sinematik ışık halesi */}
        <div
          ref={haloRef}
          aria-hidden="true"
          className="absolute inset-0 m-auto h-[78vmin] w-[78vmin] rounded-full will-change-transform md:translate-x-[18vw]"
          style={{
            background:
              "radial-gradient(circle, rgba(232,148,70,0.78) 0%, rgba(192,90,42,0.5) 38%, rgba(122,22,48,0.24) 62%, rgba(26,10,14,0) 76%)",
            filter: "blur(20px)",
          }}
        />

        {/* Ön 3D katman: YALNIZCA KİŞİ (gölgelenmesiz tek canvas, sıfır çerçeve/kutu) */}
        <div className="absolute inset-0 flex items-start justify-center pt-[64px] [transform-style:preserve-3d] md:items-end md:pt-0">
          <div
            ref={personRef}
            className="relative h-[68svh] w-[108vw] max-w-[460px] will-change-transform md:h-[86svh] md:max-h-[860px] md:w-[min(92vw,640px)] md:max-w-none md:translate-x-[18vw]"
          >
            {/* İlk boyama (LCP) için anında görünen ilk kare — canvas hazır olunca gizlenir */}
            {!canvasReady && (
              <Image
                src="/photos/seq/f-00.webp"
                alt="Yazar ve şef Güzide Mertcan'ın editoryal portresi"
                fill
                priority
                sizes="(max-width: 768px) 108vw, 640px"
                className="object-contain object-top select-none md:object-bottom"
              />
            )}

            <canvas
              ref={canvasRef}
              width={CANVAS_W}
              height={CANVAS_H}
              role="img"
              aria-label="Yazar ve şef Güzide Mertcan'ın editoryal portresi"
              className={`h-full w-full object-contain object-top select-none md:object-bottom ${
                canvasReady ? "opacity-100" : "opacity-0"
              }`}
            />
          </div>
        </div>
      </div>

      {/* Alt ve sol kenarda metin okunabilirliği için yumuşak gece scrim'i */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-[linear-gradient(180deg,rgba(26,10,14,0.16)_0%,rgba(26,10,14,0)_45%,rgba(26,10,14,0.82)_84%,rgba(26,10,14,0.98)_100%)] md:bg-[linear-gradient(90deg,rgba(26,10,14,0.86)_0%,rgba(26,10,14,0.42)_38%,rgba(26,10,14,0)_64%),linear-gradient(180deg,rgba(26,10,14,0.1)_0%,rgba(26,10,14,0)_62%,rgba(26,10,14,0.86)_100%)]"
      />

      {/* Bilgi katmanı: kişi sola gelip bize bakarken sağda duraklar belirir */}
      <div
        ref={storyRef}
        aria-hidden="true"
        className="pointer-events-none invisible absolute left-[6%] right-[6%] top-[68%] z-20 opacity-0 md:left-[54%] md:right-[6%] md:top-1/2 md:-translate-y-1/2"
      >
        <span className="mb-5 block h-px w-full max-w-[420px] overflow-hidden bg-white/15">
          <span ref={progressRef} className="block h-full w-full origin-left scale-x-0 bg-white/75" />
        </span>
        <div className="relative min-h-[120px] md:min-h-[150px]">
          {MILESTONES.map((item, i) => (
            <div key={item.tag} data-hero-chapter className="invisible absolute left-0 top-0 opacity-0">
              <p className="type-mono-tag mb-3 text-white/60">
                {String(i + 1).padStart(2, "0")} / {String(MILESTONES.length).padStart(2, "0")} · {item.tag}
              </p>
              <p className="max-w-[460px] font-display text-[30px] leading-[1.13] tracking-[-0.015em] text-white md:text-[45px]">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Metin bloğu: SOL ALTTA — Güzide'nin yüzü kapanmaz */}
      <div className="relative z-20 mx-auto w-full max-w-[1200px] px-5 pb-10 pt-32 md:px-6 md:pb-14">
        <div ref={contentRef} className="max-w-[560px]">
          <p className="type-mono-tag mb-3 text-white/65">
            Şef · Girişimci · Yazar
          </p>

          <h1 id="hero-heading" className="type-display mb-4 text-white">
            Güzide Mertcan
          </h1>

          <p className="type-body-lg mb-7 max-w-[480px] text-white/80">
            Mutfaktan edebiyata, tadı hikâyeye çeviren yazar.
          </p>

          <div className="mb-5 flex flex-wrap items-center gap-[11px]">
            <a
              href="#kitap"
              className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-bordo px-7 text-[14px] font-bold tracking-[-0.005em] text-white no-underline transition-colors duration-200 hover:bg-[#8E1B39]"
            >
              Kitabı Edin
            </a>
            <a
              href="#hakkimda"
              className="inline-flex min-h-[46px] items-center justify-center rounded-full px-5 text-[14px] font-medium tracking-[-0.005em] text-white/85 no-underline transition-colors duration-200 hover:bg-white/10 hover:text-white"
            >
              Hikâyemi Okuyun
            </a>
          </div>

          <p className="type-mono-tag text-[12px] text-white/60">
            Ephesus Yayınları · Aşk ve dram · ISBN 9786256090903
          </p>
        </div>
      </div>
    </section>
  );
}
