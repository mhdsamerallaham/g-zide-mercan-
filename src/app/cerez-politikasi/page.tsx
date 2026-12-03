import type { Metadata } from "next";
import { CookiePolicyContent } from "@/components/CookiePolicyContent";

export const metadata: Metadata = {
  title: "Çerez Politikası — Güzide Mertcan",
  description:
    "Güzide Mertcan resmî web sitesinde kullanılan zorunlu ve isteğe bağlı analitik çerezler ile tercih yönetimi hakkında bilgilendirme.",
  alternates: { canonical: "/cerez-politikasi/" },
};

export default function CookiePolicyPage() {
  return <CookiePolicyContent />;
}
