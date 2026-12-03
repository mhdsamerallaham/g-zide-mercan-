/*
  DİKKAT — YAZAR ONAYI BEKLİYOR:
  Aşağıdaki 5 alıntı yazar onayı beklemektedir.
  1. bölümün sonundaki sürpriz sahne ve son cümle (spoiler) kesinlikle kullanılmamıştır.
*/
const QUOTES = [
  {
    text: "İnsan bazen bir şehri sırf orada birini sevdiği için özler.",
    source: "Bal Kabaklı Cheesecake · Arka Kapak",
    featured: true,
  },
  {
    text: "Erkekler evden çıkmadan eşleri ile 3 saniye sarılırlarsa ömürleri uzuyormuş.",
    source: "Bal Kabaklı Cheesecake",
    featured: false,
  },
  {
    text: "Mutlu olmak işte bu kadar kolay.",
    source: "Bal Kabaklı Cheesecake",
    featured: false,
  },
  {
    text: "Bazen verilen mesajları dinlemek gerekiyor sanırım.",
    source: "Bal Kabaklı Cheesecake",
    featured: false,
  },
  {
    text: "Bu kış bir tık romantik geçecek.",
    source: "Güzide Mertcan",
    featured: false,
  },
];

export function QuotesSection() {
  return (
    <section
      id="alintilar"
      aria-labelledby="alintilar-baslik"
      className="scroll-mt-24 bg-paper py-[56px] md:py-[75px]"
    >
      <div className="mx-auto max-w-[1200px] px-5 md:px-6">
        <div className="mb-8 md:mb-10">
          <p className="type-mono-tag mb-2 text-muted">03 · Alıntılar</p>
          <h2
            id="alintilar-baslik"
            className="font-display text-[36px] leading-[1.12] tracking-[-0.015em] font-normal text-ink md:text-[52px]"
          >
            Satır aralarından küçük anlar
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-[11px] md:grid-cols-2">
          {QUOTES.map((item) => (
            <figure
              key={item.text}
              className={`m-0 flex flex-col justify-between gap-4 rounded-[15px] border border-hairline p-[19px] ${
                item.featured
                  ? "bg-surface md:col-span-2 md:p-7"
                  : "bg-paper"
              }`}
            >
              {/* YAZAR ONAYI BEKLİYOR */}
              <blockquote
                className={`m-0 font-display font-normal text-ink ${
                  item.featured
                    ? "text-[26px] leading-[1.2] tracking-[-0.014em] md:text-[34px]"
                    : "text-[21px] leading-[1.28] tracking-[-0.012em]"
                }`}
              >
                “{item.text}”
              </blockquote>
              <figcaption className="type-mono-tag text-muted">
                {item.source}
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-6">
          <p className="type-body text-muted">
            Hikâyenin tamamı sayfalarda seni bekliyor.
          </p>
          <a
            href="#kitap"
            className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-bordo px-6 text-[13px] font-bold text-white no-underline transition-colors duration-200 hover:bg-[#8E1B39]"
          >
            Kitabı Edin
          </a>
        </div>
      </div>
    </section>
  );
}
