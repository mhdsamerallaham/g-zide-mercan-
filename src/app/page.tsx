import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { AboutSection } from "@/components/AboutSection";
import { BookSection } from "@/components/BookSection";
import { QuotesSection } from "@/components/QuotesSection";
import { PressSection } from "@/components/PressSection";
import { FaqSection } from "@/components/FaqSection";
import { FAQ_ITEMS } from "@/data/faq";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { MotionToggle } from "@/components/MotionToggle";

const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://ALANADI.com/#person",
      name: "Güzide Mertcan",
      url: "https://ALANADI.com/",
      jobTitle: ["Yazar", "Şef", "Girişimci"],
      description:
        "Mutfaktan edebiyata, tadı hikâyeye çeviren yazar. İzmir doğumlu, İstanbul'da yaşıyor.",
      sameAs: [
        "https://www.instagram.com/guzidemertcan/",
        "https://www.youtube.com/@Guzide_Mertcan",
        "https://www.tiktok.com/@gzidemertcan",
        "https://x.com/GuzideMertcan",
      ],
    },
    {
      "@type": "Book",
      "@id": "https://ALANADI.com/#book",
      name: "Bal Kabaklı Cheesecake",
      author: { "@id": "https://ALANADI.com/#person" },
      publisher: { "@type": "Organization", name: "Ephesus Yayınları" },
      isbn: "9786256090903",
      inLanguage: "tr",
      genre: ["Aşk Romanı", "Dram"],
      description:
        "Yasemin için Fransa'yı anlatmak, biraz da Ahmet'i anlatmak demek. Bir ucuyla Fransa'ya, bir ucuyla Kırım'a uzanan; aşkın yanında memleketle kurulan bağa ve küçük anlara dokunan roman.",
    },
    {
      "@type": "FAQPage",
      "@id": "https://ALANADI.com/#faq",
      mainEntity: FAQ_ITEMS.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />
      <Navbar />
      <main id="ana-icerik">
        <Hero />
        <AboutSection />
        <BookSection />
        <QuotesSection />
        <PressSection />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
      <MotionToggle />
    </>
  );
}
