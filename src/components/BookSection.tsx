import Image from "next/image";

export function BookSection() {
  return (
    <section
      id="kitap"
      aria-labelledby="kitap-baslik"
      className="scroll-mt-24 border-y border-hairline bg-surface py-[56px] md:py-[75px]"
    >
      <div className="mx-auto max-w-[1200px] px-5 md:px-6">
        <div className="mb-8 md:mb-10">
          <p className="type-mono-tag mb-2 text-muted">02 · İlk Roman</p>
          <h2
            id="kitap-baslik"
            className="font-display text-[36px] leading-[1.12] tracking-[-0.015em] font-normal text-ink md:text-[52px]"
          >
            Bal Kabaklı Cheesecake
          </h2>
        </div>

        {/* Sitedeki tek dekoratif obje: Referanstaki membership kartının karşılığı */}
        <div className="grid items-center gap-8 rounded-[15px] border border-hairline bg-paper p-[19px] shadow-[0_2px_2px_0_rgba(0,0,0,0.05)] md:grid-cols-12 md:gap-10 md:p-8">
          <div className="md:col-span-5">
            {/*
              YAYINEVİ İZNİ / TELİF NOTU:
              /public/photos/cover.jpg kapak görseli ve Ephesus Yayınları logosu için
              yayınevi izni alındıktan sonra resmî baskı kapağı ile güncellenmelidir.
            */}
            <div className="mx-auto max-w-[340px] overflow-hidden rounded-[15px] shadow-[0_2px_2px_0_rgba(0,0,0,0.05)]">
              <Image
                src="/photos/cover.jpg"
                alt="Güzide Mertcan'ın ilk romanı Bal Kabaklı Cheesecake kitap kapağı — Ephesus Yayınları"
                width={720}
                height={1080}
                loading="lazy"
                className="aspect-[2/3] w-full object-cover"
              />
            </div>
          </div>

          <div className="flex flex-col gap-5 md:col-span-7">
            <div className="flex flex-wrap items-center gap-2">
              <span className="type-mono-tag rounded-full border border-hairline bg-surface px-3 py-1 text-muted">
                Birinci Baskı · 2026
              </span>
              <span className="type-mono-tag rounded-full border border-hairline bg-surface px-3 py-1 text-muted">
                Ephesus Yayınları
              </span>
            </div>

            <div className="space-y-3">
              <p className="type-body-lg text-ink">
                Yasemin için Fransa&apos;yı anlatmak, biraz da Ahmet&apos;i anlatmak demek.
              </p>
              <p className="type-body text-muted">
                Bir ucuyla Fransa&apos;nın sokaklarına, bir ucuyla Kırım&apos;ın hafızasına uzanan <em>Bal Kabaklı Cheesecake</em>; aşkın yanında insanın memleketiyle kurduğu bağa ve hayatı sessizce değiştiren küçük anlara dokunuyor.
              </p>
            </div>

            {/* YAZAR ONAYI BEKLİYOR: Arka kapak alıntısı (spoiler içermez) */}
            <blockquote className="m-0 border-l-2 border-hairline pl-4 font-display text-[22px] leading-[1.3] tracking-[-0.012em] text-ink">
              “İnsan bazen bir şehri sırf orada birini sevdiği için özler.”
            </blockquote>

            {/* Künye — bilinmeyen bilgi uydurulmadı */}
            <dl className="grid grid-cols-2 gap-[11px] border-y border-hairline py-4 sm:grid-cols-4">
              <div>
                <dt className="type-mono-tag text-subtle">Yayınevi</dt>
                <dd className="mt-1 text-[14px] text-ink">Ephesus Yayınları</dd>
              </div>
              <div>
                <dt className="type-mono-tag text-subtle">ISBN</dt>
                <dd className="mt-1 text-[14px] text-ink">9786256090903</dd>
              </div>
              <div>
                <dt className="type-mono-tag text-subtle">Tür</dt>
                <dd className="mt-1 text-[14px] text-ink">Aşk ve dram</dd>
              </div>
              <div>
                <dt className="type-mono-tag text-subtle">Çıkış Tarihi</dt>
                <dd className="mt-1 text-[14px] text-muted">[Çıkış tarihi eklenecek]</dd>
              </div>
            </dl>

            <div className="flex flex-col items-start gap-2">
              {/*
                SATIN ALMA LİNKİ YER TUTUCU:
                Doğrudan satış URL'si netleştiğinde href değerini güncelleyin.
              */}
              <a
                href="#iletisim"
                className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-bordo px-7 text-[14px] font-bold tracking-[-0.005em] text-white no-underline transition-colors duration-200 hover:bg-[#8E1B39]"
              >
                Kitabı Edin
              </a>
              <p className="type-mono-tag text-[12px] text-muted">
                Ephesus Yayınları · Aşk ve dram · ISBN 9786256090903
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
