/* Yalnızca yazarlık haberleri — alıntı veya yorum eklenmedi, haber fotoğrafı kullanılmadı */
const PRESS_ITEMS = [
  {
    outlet: "Sözcü",
    title: "MasterChef yarışmacısı bu kez aşk romanı yazdı",
    href: "https://www.sozcu.com.tr/masterchef-yarismacisinin-yeni-gelir-kapisi-sasirtti-bu-kez-ask-romani-yazdi-p384258",
  },
  {
    outlet: "Yasemin",
    title: "Şeflikten yazarlığa: Güzide Mertcan'ın yeni mesleği gündem oldu",
    href: "https://www.yasemin.com/magazin/haber/3065601-seflikten-yazarliga-guzide-mertcanin-yeni-meslegi-gundem-oldu",
  },
  {
    outlet: "Mynet",
    title: "MasterChef Güzide Mertcan'dan yeni proje: Roman yazdı",
    href: "https://www.mynet.com/magazin/masterchef-guzide-mertcan-dan-yeni-proje-roman-yazdi-130100607588",
  },
  {
    outlet: "Türkiye Gazetesi",
    title: "Restoran işletmeciliği yapıyordu: MasterChef Güzide Mertcan'dan sürpriz proje",
    href: "https://www.turkiyegazetesi.com.tr/magazin/restoran-isletmeciligi-yapiyordu-masterchef-guzide-mertcandan-surpriz-proje-1831557",
  },
  {
    outlet: "HaberAktüel",
    title: "Güzide Mertcan'dan roman: Bal Kabaklı Cheesecake",
    href: "https://www.haberaktuel.com/guzide-mertcandan-roman-bal-kabakli-cheesecake-3533652",
  },
  {
    outlet: "Ege Telgraf",
    title: "MasterChef'in eski yarışmacısı Güzide Mertcan yazar oldu, romanının adı dikkat çekti",
    href: "https://www.egetelgraf.com/masterchefin-eski-yarismacisi-guzide-mertcan-yazar-oldu-romaninin-adi-dikkat-cekti",
  },
];

export function PressSection() {
  return (
    <section
      id="basinda"
      aria-labelledby="basinda-baslik"
      className="scroll-mt-24 border-y border-hairline bg-surface py-[56px] md:py-[75px]"
    >
      <div className="mx-auto max-w-[1200px] px-5 md:px-6">
        <div className="mb-8 md:mb-10">
          <p className="type-mono-tag mb-2 text-muted">04 · Basında</p>
          <h2
            id="basinda-baslik"
            className="font-display text-[36px] leading-[1.12] tracking-[-0.015em] font-normal text-ink md:text-[52px]"
          >
            Yazarlık yolculuğundan haberler
          </h2>
        </div>

        <ul className="m-0 list-none divide-y divide-hairline border-y border-hairline p-0">
          {PRESS_ITEMS.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-[68px] flex-col justify-between gap-2 py-4 no-underline transition-colors duration-200 sm:flex-row sm:items-center"
              >
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-5">
                  <span className="type-mono-tag w-[132px] shrink-0 text-muted">
                    {item.outlet}
                  </span>
                  <span className="font-display text-[20px] leading-[1.25] tracking-[-0.012em] text-ink transition-opacity duration-200 group-hover:opacity-70 md:text-[22px]">
                    {item.title}
                  </span>
                </div>
                <span
                  aria-hidden="true"
                  className="type-mono-tag shrink-0 text-muted transition-transform duration-200 group-hover:translate-x-1"
                >
                  Habere git &rarr;
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
