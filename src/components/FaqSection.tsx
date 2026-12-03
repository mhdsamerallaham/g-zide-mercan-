"use client";

import { useState } from "react";
import { FAQ_ITEMS } from "@/data/faq";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="sss"
      aria-labelledby="sss-baslik"
      className="scroll-mt-24 bg-paper py-[56px] md:py-[75px]"
    >
      <div className="mx-auto max-w-[1200px] px-5 md:px-6">
        <div className="mb-8 md:mb-10">
          <p className="type-mono-tag mb-2 text-muted">05 · Sık Sorulan Sorular</p>
          <h2
            id="sss-baslik"
            className="font-display text-[36px] leading-[1.12] tracking-[-0.015em] font-normal text-ink md:text-[52px]"
          >
            Merak edilenler
          </h2>
        </div>

        {/* Kutusuz, çizgisiz SSS: 30–37px serif soru + sağda ghost "Devamı" linki, 11px aralık */}
        <div className="flex flex-col gap-[11px]">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            const panelId = `faq-panel-${index}`;
            const btnId = `faq-btn-${index}`;

            return (
              <div key={item.q} className="py-1">
                <h3 className="m-0">
                  <button
                    id={btnId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex min-h-[48px] w-full cursor-pointer items-baseline justify-between gap-6 border-0 bg-transparent p-0 text-left transition-opacity duration-200 hover:opacity-75"
                  >
                    <span className="font-display text-[24px] leading-[1.18] tracking-[-0.014em] font-normal text-ink md:text-[34px]">
                      {item.q}
                    </span>
                    <span className="shrink-0 rounded-full px-3 py-1 text-[13px] font-medium text-muted">
                      {isOpen ? "Kapat" : "Devamı"}
                    </span>
                  </button>
                </h3>
                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={btnId}
                    className="mt-2 max-w-[68ch] pb-2"
                  >
                    <p className="type-body text-muted">{item.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
