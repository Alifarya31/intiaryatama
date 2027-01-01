import type { ComponentProps, ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/data/site";
import IkonWhatsApp from "./IkonWhatsApp";

export type VarianTombol = "utama" | "sekunder";

const dasar =
  "inline-flex items-center justify-center gap-2.5 font-semibold whitespace-nowrap rounded-full transition-colors duration-200";

const varian: Record<VarianTombol, string> = {
  utama: "bg-biru text-white hover:bg-biru-hover",
  sekunder: "bg-putih text-teks border border-garis-kuat hover:border-teks hover:bg-abu",
};

const bentukKelas = {
  besar: "h-12 px-6 text-isi",
  /** Untuk navbar dan kartu paket. */
  kecil: "h-11 px-5 text-kecil",
};

/** Kelas tombol, dipakai juga oleh <button> di formulir. */
export function kelasTombol(v: VarianTombol = "utama", tambahan = "", bentuk: keyof typeof bentukKelas = "besar") {
  return `${dasar} ${bentukKelas[bentuk]} ${varian[v]} ${tambahan}`;
}

/** Panah ↗ untuk tombol yang membuka tab baru. */
export function PanahTabBaru() {
  return <ArrowUpRight size={17} strokeWidth={1.75} aria-hidden className="-ml-1 shrink-0" />;
}

type Props = Omit<ComponentProps<"a">, "className"> & {
  varian?: VarianTombol;
  bentuk?: keyof typeof bentukKelas;
  className?: string;
  children: ReactNode;
  /** Tautan WhatsApp: tampilkan logo, buka di tab baru, dan beri tanda ↗. */
  wa?: boolean;
};

/** Tombol berbentuk tautan. Semua CTA di halaman memakai komponen ini. */
export default function Tombol({ varian: v = "utama", bentuk, className, children, wa = false, ...props }: Props) {
  if (wa) {
    return (
      <a {...props} target="_blank" rel="noopener noreferrer" className={kelasTombol(v, className, bentuk)}>
        <IkonWhatsApp size={18} />
        <span>
          {children} <span className="sr-only">{site.labelTabBaru}</span>
        </span>
        <PanahTabBaru />
      </a>
    );
  }
  return (
    <a {...props} className={kelasTombol(v, className, bentuk)}>
      {children}
    </a>
  );
}
