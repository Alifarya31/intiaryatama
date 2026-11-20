import {
  ArrowRight,
  Check,
  Code2,
  Globe,
  LayoutDashboard,
  PenTool,
  Smartphone,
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
  desain: PenTool,
};

/*
 * Lima kartu dalam grid 6 kolom (desktop): 2 kartu lebar di baris pertama,
 * 3 kartu di baris kedua. Tablet: 2 kolom, kartu terakhir melebar penuh.
 */
const span = [
  "lg:col-span-3",
  "lg:col-span-3",
  "lg:col-span-2",
  "lg:col-span-2",
  "md:col-span-2 lg:col-span-2",
];

export default function Layanan() {
  const { layanan } = site;

  return (
    <section id="layanan" aria-labelledby="judul-layanan" className="seksi bg-latar">
      <div className="kontainer">
        <SectionHeader id="judul-layanan" rata="split" badge={layanan.badge} judul={layanan.judul} deskripsi={layanan.deskripsi} />

        <Stagger as="ul" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5 lg:gap-6">
          {layanan.daftar.map((item, i) => {
            const Ikon = ikonLayanan[item.ikon];
            return (
              <StaggerItem
                as="li"
                key={item.judul}
                className={`group relative flex flex-col rounded-kartu border border-garis bg-permukaan p-5 sm:p-7 shadow-kartu transition-[border-color,box-shadow,translate] duration-200 hover:border-garis-kuat hover:shadow-angkat motion-safe:hover:-translate-y-0.5 ${span[i]}`}
              >
                {/* HP: ikon sebaris dengan judul agar kartu lebih ringkas */}
                <div className="flex items-center gap-4 sm:flex-col sm:items-start sm:gap-5">
                  <span className="grid place-items-center size-11 sm:size-12 shrink-0 rounded-tombol bg-navy text-white">
                    <Ikon size={22} strokeWidth={1.75} aria-hidden />
                  </span>
                  <h3 className="text-h3 text-teks">{item.judul}</h3>
                </div>
                <p className="mt-3 sm:mt-2 text-kecil text-teks-2">{item.deskripsi}</p>

                <p className="sr-only">{layanan.labelManfaat}:</p>
                <ul className="mt-4 pt-4 sm:mt-5 sm:pt-5 border-t border-garis flex flex-col gap-2.5">
                  {item.manfaat.map((m) => (
                    <li key={m} className="flex items-start gap-2.5 text-kecil text-teks">
                      <Check size={16} strokeWidth={2.5} aria-hidden className="mt-1 shrink-0 text-tautan" />
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={item.tautan.href}
                  className="mt-auto pt-5 sm:pt-6 inline-flex items-center gap-1.5 self-start text-kecil font-semibold text-tautan hover:underline underline-offset-4"
                >
                  {item.tautan.label}
                  <ArrowRight
                    size={16}
                    aria-hidden
                    className="transition-transform duration-200 motion-safe:group-hover:translate-x-0.5"
                  />
                </a>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
