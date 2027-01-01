import { CalendarCheck, Code2, Globe, PenTool, ShoppingCart, Smartphone, type LucideIcon } from "lucide-react";
import { site, type IkonLayanan } from "@/data/site";
import JudulSection from "./JudulSection";

const ikonLayanan: Record<IkonLayanan, LucideIcon> = {
  website: Globe,
  mobile: Smartphone,
  software: Code2,
  kasir: ShoppingCart,
  booking: CalendarCheck,
  desain: PenTool,
};

export default function Layanan() {
  const { layanan } = site;

  return (
    <section id="layanan" aria-labelledby="judul-layanan" className="seksi bg-abu">
      <div className="kontainer">
        <JudulSection id="judul-layanan">{layanan.judul}</JudulSection>
        <ul data-muncul className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {layanan.daftar.map(({ ikon, judul, deskripsi }) => {
            const Ikon = ikonLayanan[ikon];
            return (
              <li key={judul} className="kartu p-6 lg:p-8">
                <Ikon size={24} strokeWidth={1.75} aria-hidden className="text-biru" />
                <h3 className="mt-5 text-h3 text-teks">{judul}</h3>
                <p className="mt-2 text-isi text-teks-2">{deskripsi}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
