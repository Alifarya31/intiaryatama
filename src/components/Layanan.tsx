import {
  Blocks,
  CalendarCheck,
  Code2,
  Globe,
  LayoutDashboard,
  PenTool,
  Smartphone,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { site, waLink, type IkonLayanan } from "@/data/site";
import SectionHeader from "./SectionHeader";
import Tombol from "./Tombol";

const ikonLayanan: Record<IkonLayanan, LucideIcon> = {
  website: Globe,
  mobile: Smartphone,
  software: Code2,
  sistem: LayoutDashboard,
  erp: Blocks,
  booking: CalendarCheck,
  desain: PenTool,
  maintenance: Wrench,
};

/** Delapan kartu: 1 kolom (HP), 2 kolom (tablet), 4 kolom (desktop), lalu blok ringkas ERP. */
export default function Layanan() {
  const { layanan, erp } = site;

  return (
    <section id="layanan" aria-labelledby="judul-layanan" className="seksi bg-putih">
      <div className="kontainer">
        <SectionHeader
          id="judul-layanan"
          nomor={layanan.nomor}
          badge={layanan.badge}
          judul={layanan.judul}
          deskripsi={layanan.deskripsi}
        />

        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {layanan.daftar.map((item) => {
              const Ikon = ikonLayanan[item.ikon];
              return (
                <li
                  key={item.judul}
                  data-muncul="bergantian"
                  className="group rounded-kartu border border-garis bg-putih p-6 transition-colors duration-400 ease-halus hover:border-biru"
                >
                  <Ikon size={24} strokeWidth={1.5} aria-hidden className="text-biru transition-transform duration-400 ease-halus group-hover:-translate-y-0.5" />
                  <h3 className="mt-5 text-h3 text-teks">{item.judul}</h3>
                  <p className="mt-2 text-teks-2">{item.deskripsi}</p>
                </li>
              );
            })}
        </ul>

        <div data-muncul className="mt-4 lg:mt-6 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 rounded-kartu border border-garis p-6 md:p-10">
          <div>
            <h3 className="text-[1.375rem] md:text-[1.625rem] leading-snug font-bold tracking-tight text-teks text-balance">
              {erp.judul}
            </h3>
            <p className="mt-4 text-teks-2">{erp.deskripsi}</p>
            <p className="mt-3 text-teks-2">{erp.biaya}</p>
            <Tombol href={waLink(site.pesanWa.erp)} wa varian="sekunder" className="mt-7 w-full sm:w-auto">
              {erp.tombol}
            </Tombol>
          </div>
          <div>
            <h4 className="font-bold text-teks">{erp.judulModul}</h4>
            <ul className="mt-3 border-t border-garis divide-y divide-garis">
              {erp.modul.map((modul) => (
                <li key={modul.judul} className="py-3 sm:grid sm:grid-cols-[11rem_1fr] sm:gap-4 text-kecil">
                  <p className="font-semibold text-teks">{modul.judul}</p>
                  <p className="text-teks-2">{modul.deskripsi}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
