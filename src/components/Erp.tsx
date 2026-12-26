import {
  Blocks,
  Check,
  Code2,
  LayoutDashboard,
  LifeBuoy,
  MessagesSquare,
  Presentation,
  SearchCheck,
  ShoppingCart,
  Truck,
  Users,
  Wallet,
  Warehouse,
  type LucideIcon,
} from "lucide-react";
import { site, waLink, type LangkahErp, type ModulErp } from "@/data/site";
import SectionHeader from "./SectionHeader";
import Tombol from "./Tombol";
import { Reveal, Stagger, StaggerItem } from "./motion";

const ikonModul: Record<ModulErp["ikon"], LucideIcon> = {
  stok: Warehouse,
  penjualan: ShoppingCart,
  pembelian: Truck,
  keuangan: Wallet,
  sdm: Users,
  dashboard: LayoutDashboard,
};

const ikonAlur: Record<LangkahErp["ikon"], LucideIcon> = {
  konsultasi: MessagesSquare,
  analisis: SearchCheck,
  development: Code2,
  pelatihan: Presentation,
  pendampingan: LifeBuoy,
};

/** Detail layanan ERP Custom: modul, keunggulan, alur kerja, dan ajakan konsultasi. */
export default function Erp() {
  const { erp } = site;

  return (
    // Garis bawah memisahkan section ini dari Portofolio yang berlatar sama
    <section id="erp" aria-labelledby="judul-erp" className="seksi bg-permukaan border-y border-garis">
      <div className="kontainer">
        <SectionHeader id="judul-erp" rata="split" badge={erp.badge} judul={erp.judul} deskripsi={erp.deskripsi} />

        <h3 className="text-h3 text-teks">{erp.judulModul}</h3>
        <Stagger as="ul" className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
          {erp.modul.map((modul) => {
            const Ikon = ikonModul[modul.ikon];
            return (
              <StaggerItem
                as="li"
                key={modul.judul}
                className="flex items-start gap-4 rounded-kartu border border-garis bg-latar p-5 sm:p-6"
              >
                <span className="grid place-items-center size-11 shrink-0 rounded-tombol bg-biru-lembut text-tautan">
                  <Ikon size={21} strokeWidth={1.75} aria-hidden />
                </span>
                <div>
                  <h4 className="text-isi font-bold text-teks">{modul.judul}</h4>
                  <p className="mt-1 text-kecil text-teks-2">{modul.deskripsi}</p>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>

        <Reveal className="mt-12 md:mt-16">
          <h3 className="text-h3 text-teks">{erp.judulKeunggulan}</h3>
          <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-3">
            {erp.keunggulan.map((poin) => (
              <li key={poin} className="flex items-start gap-2.5 text-kecil text-teks">
                <Check size={16} strokeWidth={2.5} aria-hidden className="mt-1 shrink-0 text-tautan" />
                <span>{poin}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <h3 className="mt-12 md:mt-16 text-h3 text-teks">{erp.judulAlur}</h3>
        <Stagger as="ol" className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-x-6 gap-y-6">
          {erp.alur.map((langkah, i) => {
            const Ikon = ikonAlur[langkah.ikon];
            return (
              <StaggerItem
                as="li"
                key={langkah.judul}
                className="relative flex items-center gap-4 lg:flex-col lg:items-start pt-5 border-t border-garis"
              >
                {/* Penanda biru di atas garis, sama seperti section Proses */}
                <span aria-hidden className="absolute -top-px left-0 h-0.5 w-14 bg-biru" />
                <span className="grid place-items-center size-11 shrink-0 rounded-tombol bg-biru-lembut text-tautan">
                  <Ikon size={21} strokeWidth={1.75} aria-hidden />
                </span>
                <h4 className="text-isi font-bold text-teks">
                  <span className="sr-only">Langkah {i + 1}: </span>
                  {langkah.judul}
                </h4>
              </StaggerItem>
            );
          })}
        </Stagger>

        <Reveal className="mt-12 md:mt-16 flex flex-col md:flex-row md:items-center gap-5 md:gap-6 rounded-kartu border border-garis bg-latar p-6 sm:p-7 shadow-kartu">
          <span className="grid place-items-center size-12 shrink-0 rounded-tombol bg-navy text-white">
            <Blocks size={22} strokeWidth={1.75} aria-hidden />
          </span>
          <div className="flex-1">
            <h3 className="text-h3 text-teks">{erp.harga.judul}</h3>
            <p className="mt-1 text-kecil text-teks-2 max-w-3xl">{erp.harga.teks}</p>
          </div>
          <Tombol href={waLink(site.pesanWa.erp)} eksternal varian="wa" ikonKiri="wa" className="shrink-0 w-full md:w-auto">
            {erp.harga.tombol}
          </Tombol>
        </Reveal>
      </div>
    </section>
  );
}
