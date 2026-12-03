# DESIGN-NOTES.md — Tasarım Kararları ve Skill Kontrol Kaydı

## 1. Skill ve Araç Kontrolü
Aşama A başında `.claude/skills`, `~/.claude/skills` ve diğer yerel skill klasörleri tarandı. Aşağıdaki 8 skill yerel ortamda **bulunamadı**; sessizce atlanmadı ve kullanıcıya raporlandı:

| Skill | Durum | Not |
|---|---|---|
| `frontend-design` | Bulunamadı | Bağlayıcı Superpower / Refero tasarım sistemi kuralları doğrudan uygulandı. |
| `high-end-visual-design` | Bulunamadı | Tek vurgu rengi, poster yoğunluğunda ince serif başlık, bol beyaz alan disiplini uygulandı. |
| `design-taste-frontend` | Bulunamadı | Jenerik şablonlardan kaçınıldı; yüzey sırası `paper → surface → night` olarak kilitlendi. |
| `awwwards-animations` | Bulunamadı | GSAP + ScrollTrigger ile yalnızca amaçlı, 150–400 ms ease-out hareketler tanımlandı. |
| `ui-ux-pro-max` | Bulunamadı | WCAG AA kontrast, en az 44px dokunma hedefi, net form durumları uygulandı. |
| `design-motion-principles` | Bulunamadı | 150–400 ms ease-out, hafif hero parallax, `prefers-reduced-motion` tam kapatma kuralı uygulandı. |
| `Taste` | Bulunamadı | Gölgeler en fazla `--shadow-subtle` ile sınırlandı; ayrım için hairline ve boşluk kullanıldı. |
| `Impeccable` | Bulunamadı | 4px taban birim, 1200px max genişlik, 75px (mobil 56px) bölüm aralığı, 19px kart padding'i uygulandı. |
| Refero MCP | Bağlı değil | Kullanıcının yüklediği `reference/superpower-ref.jpg` ekran görüntüsü doğrudan analiz edildi. |

## 2. Temel Tasarım Kararları
- **Tek Vurgu Kuralı (`#7A1630`):** Bordo yalnızca dolu birincil hap CTA butonlarında (`Kitabı Edin`), marka işaretinde ve fotoğraf şeridinin aktif kare çerçevesinde kullanılır. Outline/ghost bordo CTA üretilmez; hardal-altın UI rengi olarak eklenmez (yalnızca kitap kapağının kendi görselinde yer alır).
- **Yüzey Hiyerarşisi:** `paper (#FFFFFF)` → `surface (#F6F2EF)` → `night (#1A0A0E)`. Ara renkli yüzeyler kullanılmaz.
- **Tipografi:** Başlıklarda `Fraunces` (ağırlık 400, poster yoğunluğunda sıkı harf aralığı `-0.025em` ila `-0.012em`), gövde/UI'da `Inter Tight`, küçük baskı/ISBN etiketlerinde `JetBrains Mono` (`11–13px`). Tüm fontlar `next/font/google` ile `latin-ext` (İ, ı, ş, ğ, ç, ö, ü) desteği ve `display: "swap"` ile yüklenir.
- **Three.js:** Referans sistem düz ve sade olduğu için kapalı tutulmuştur.
- **Fotoğraf Düzenleme:** Kullanıcının talebiyle, yüklediği Güzide Mertcan portresi (`reference/guzide-source.jpg`) üzerindeki metinler kaldırılarak ve Superpower referansının sinematik ışık atmosferine uyarlanarak `/public/photos/` altına üretilmiştir.
