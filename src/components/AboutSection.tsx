"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MILESTONES } from "@/data/profile";
import { MOTION_EVENT, shouldRunMotion } from "@/components/MotionToggle";

const GALLERY_ITEMS = [
  {
    src: "/photos/gallery-01.jpg",
    alt: "Yağmurlu pencere kenarında kahve fincanı ve açık not defteri",
    label: "Kahve & Defter",
    caption: "Yağmurlu sabahlarda ilk satırların başladığı masa.",
  },
  {
    src: "/photos/gallery-02.jpg",
    alt: "Seramik tabakta dilimlenmiş bal kabaklı cheesecake",
    label: "Tat & Hafıza",
    caption: "Mutfaktan romana taşınan sıcak bir tat.",
  },
  {
    src: "/photos/gallery-03.jpg",
    alt: "Akşam yağmurunda ıslanmış Paris sokağı ve kafe ışıkları",
    label: "Fransa",
    caption: "Yasemin için Fransa'yı anlatmak, biraz da Ahmet'i anlatmak demek.",
  },
  {
    src: "/photos/gallery-04.jpg",
    alt: "Gün batımında sisli ve sakin deniz ufku",
    label: "Kırım Ufku",
    caption: "Hikâyenin bir ucuyla uzandığı memleket hafızası.",
  },
  {
    src: "/photos/gallery-05.jpg",
    alt: "Ahşap şef tezgâhında seramik kaseler ve taze malzemeler",
    label: "Mutfak",
    caption: "Sabır, ölçü ve küçük anlara gösterilen özen.",
  },
  {
    src: "/photos/gallery-06.jpg",
    alt: "Akşam kafe camında yağmur damlaları ve sıcak ışıklar",
    label: "Küçük Anlar",
    caption: "Bazen bir akşam yağmuru, bütün bir hikâyeyi değiştirir.",
  },
];

export function AboutSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeItem = GALLERY_ITEMS[activeIdx];

  const sectionRef = useRef<HTMLElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const portraitImgRef = useRef<HTMLImageElement>(null);

  const [motionEnabled, setMotionEnabled] = useState(false);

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

  /*
    3D SAHNENİN DEVAMI: Hero'da sola yerleşen portre düzlemiyle aynı yönde (sağ kenar öne)
    açılı ve derinden gelen ikinci fotoğraf, kaydırmayla düzleşerek yerine oturur.
    Yalnızca katı dönüşüm + kadraj içi hafif parallax; yüz oranları korunur.
  */
  useEffect(() => {
    if (!motionEnabled) return;
    gsap.registerPlugin(ScrollTrigger);
    const section = sectionRef.current;
    const portrait = portraitRef.current;
    const img = portraitImgRef.current;
    if (!section || !portrait || !img) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        portrait,
        { rotationY: -10, z: -90, xPercent: -4, opacity: 0.92, transformOrigin: "0% 50%" },
        {
          rotationY: 0,
          z: 0,
          xPercent: 0,
          opacity: 1,
          ease: "none",
          scrollTrigger: { trigger: portrait, start: "top bottom", end: "top 42%", scrub: 0.5 },
        }
      );
      gsap.fromTo(
        img,
        { yPercent: -3.5, scale: 1.08 },
        {
          yPercent: 3.5,
          scale: 1.08,
          ease: "none",
          scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: true },
        }
      );
    }, section);
    return () => ctx.revert();
  }, [motionEnabled]);

  return (
    <section
      ref={sectionRef}
      id="hakkimda"
      aria-labelledby="hakkimda-baslik"
      className="scroll-mt-24 bg-paper py-[56px] md:py-[75px]"
    >
      <div className="mx-auto max-w-[1200px] px-5 md:px-6">
        {/* Bölüm başlığı: 45–56px serif, ağırlık 400, sol hizalı, altında 30–40px boşluk */}
        <div className="mb-8 md:mb-10">
          <p className="type-mono-tag mb-2 text-muted">01 · Hakkımda</p>
          <h2
            id="hakkimda-baslik"
            className="font-display text-[36px] leading-[1.12] tracking-[-0.015em] font-normal text-ink md:text-[52px]"
          >
            Sofra başında başlayan, satırlara uzanan yolculuk
          </h2>
        </div>

        <div className="grid items-start gap-8 md:grid-cols-12 md:gap-10">
          {/* Sol: Hakkımda portresi */}
          <div className="[perspective:1200px] md:col-span-5">
            <div
              ref={portraitRef}
              className="overflow-hidden rounded-[15px] border border-hairline bg-surface will-change-transform"
            >
              <Image
                ref={portraitImgRef}
                src="/photos/about-ephesus.jpg"
                alt="Güzide Mertcan Ephesus Yayınları'nda ilk romanı için sözleşme imzalarken"
                width={900}
                height={1200}
                loading="lazy"
                className="aspect-[4/5] w-full object-cover object-center"
              />
            </div>
            <div className="mt-[11px] flex items-center justify-between text-muted">
              <span className="type-mono-tag">İzmir &rarr; İstanbul</span>
              <span className="type-caption">Şef · Girişimci · Yazar</span>
            </div>
          </div>

          {/* Sağ: Kısa mesleki biyografi */}
          <div className="flex flex-col gap-4 md:col-span-7">
            <p className="type-body-lg text-ink">
              İzmir&apos;de başlayan ve bugün İstanbul&apos;da devam eden hikâyem, her zaman üretmenin ve detaylara kulak vermenin etrafında şekillendi.
            </p>
            <p className="type-body text-muted">
              Peyzaj mezunluğumla doğanın dengesini, ardından moda ve tekstil dünyasıyla dokuların dilini öğrendim. Mutfağa duyduğum tutku beni 2019 yılında MasterChef Türkiye sahnesine taşıdı; sezonu üçüncü olarak tamamladım. 2023&apos;te ise All Star kadrosunda yeniden o heyecanı yaşadım.
            </p>
            <p className="type-body text-muted">
              Restoran işletmeciliğiyle bir sofrayı paylaşılan bir anıya dönüştürmenin inceliklerini deneyimledim. Zamanla fark ettim ki iyi bir tabakla iyi bir hikâyenin sırrı aynı: sabır, ölçü ve küçük anlara gösterilen özen. İlk romanım <em>Bal Kabaklı Cheesecake</em> ile şimdi mutfaktaki o sıcaklığı kelimelere emanet ediyorum.
            </p>

            {/* Mesleki duraklar */}
            <ul className="mt-2 grid list-none grid-cols-1 gap-[11px] p-0 sm:grid-cols-2">
              {MILESTONES.map((item) => (
                <li
                  key={item.tag}
                  className="rounded-[15px] border border-hairline bg-surface p-[19px]"
                >
                  <span className="type-mono-tag block text-muted">{item.tag}</span>
                  <span className="mt-1 block font-display text-[19px] leading-[1.3] text-ink">
                    {item.value}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-3 flex flex-wrap items-center gap-[11px]">
              <a
                href="#kitap"
                className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-bordo px-6 text-[13px] font-bold text-white no-underline transition-colors duration-200 hover:bg-[#8E1B39]"
              >
                Kitabı Edin
              </a>
              <span className="type-caption text-muted">
                İlk roman · Ephesus Yayınları
              </span>
            </div>
          </div>
        </div>

        {/* Fotoğraf Şeridi: 6 küçük dikdörtgen kare, 5px radius, aktif olanın kenarı bordo */}
        <div className="mt-12 border-t border-hairline pt-8">
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
            <p className="type-mono-tag text-muted">İlham &amp; Atmosfer · {activeItem.label}</p>
            <p className="type-body text-muted">{activeItem.caption}</p>
          </div>

          <div className="grid grid-cols-3 gap-[11px] sm:grid-cols-6">
            {GALLERY_ITEMS.map((item, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={item.src}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  aria-pressed={isActive}
                  aria-label={`${item.label}: ${item.alt}`}
                  className={`group relative overflow-hidden rounded-[5px] border-2 p-0 transition-all duration-200 ${
                    isActive
                      ? "border-bordo"
                      : "border-transparent hover:border-hairline"
                  }`}
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    width={400}
                    height={300}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
