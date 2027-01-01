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
import { site, type IkonLayanan } from "@/data/site";
import SectionHeader from "./SectionHeader";
import { Stagger, StaggerItem } from "./motion";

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

/** Delapan kartu: 1 kolom (HP), 2 kolom (tablet), 4 kolom (desktop). */
export default function Layanan() {
  const { layanan } = site;

  return (
    <section id="layanan" aria-labelledby="judul-layanan" className="seksi bg-latar">
      <div className="kontainer">
        <SectionHeader id="judul-layanan" rata="split" badge={layanan.badge} judul={layanan.judul} deskripsi={layanan.deskripsi} />

        <Stagger as="ul" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {layanan.daftar.map((item) => {
            const Ikon = ikonLayanan[item.ikon];
            return (
              <StaggerItem
                as="li"
                key={item.judul}
                className="rounded-kartu border border-garis bg-permukaan p-5 sm:p-6 shadow-kartu"
              >
                {/* HP: ikon sebaris dengan judul agar kartu lebih ringkas */}
                <div className="flex items-center gap-4 sm:flex-col sm:items-start sm:gap-5">
                  <span className="grid place-items-center size-11 sm:size-12 shrink-0 rounded-tombol bg-navy text-white">
                    <Ikon size={22} strokeWidth={1.75} aria-hidden />
                  </span>
                  <h3 className="text-h3 text-teks">{item.judul}</h3>
                </div>
                <p className="mt-3 sm:mt-2 text-kecil text-teks-2">{item.deskripsi}</p>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
