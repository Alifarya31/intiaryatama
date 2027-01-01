import type { ComponentProps, ReactNode } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { site } from "@/data/site";
import IkonWhatsApp from "./IkonWhatsApp";

export type VarianTombol = "utama" | "sekunder" | "terang" | "garis";

const dasar =
  "group/tombol relative inline-flex items-center justify-center gap-2.5 font-semibold whitespace-nowrap rounded-full transition-[background-color,border-color,scale] duration-200 ease-halus active:scale-[.97]";

const varian: Record<VarianTombol, string> = {
  utama: "bg-biru text-white hover:bg-biru-hover",
  sekunder: "bg-putih text-teks border border-garis-kuat hover:border-teks hover:bg-abu",
  /** Untuk latar navy. */
  terang: "bg-white text-navy hover:bg-tint",
  garis: "border border-white/40 text-white hover:border-white hover:bg-white/10",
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

/** Panah ↗ untuk tautan tab baru; bergeser 4px saat tombol di-hover. */
export function PanahTabBaru() {
  return (
    <ArrowUpRight
      size={17}
      strokeWidth={1.75}
      aria-hidden
      className="-ml-1 shrink-0 transition-transform duration-400 ease-halus group-hover/tombol:translate-x-1"
    />
  );
}

type Props = Omit<ComponentProps<"a">, "className"> & {
  varian?: VarianTombol;
  bentuk?: keyof typeof bentukKelas;
  className?: string;
  children: ReactNode;
  /** Tautan WhatsApp: tampilkan logo, buka di tab baru, dan beri tanda ↗. */
  wa?: boolean;
  /** Ikon di kiri teks (menggantikan panah → saat hover). */
  ikon?: ReactNode;
};

/** Tombol berbentuk tautan. Semua CTA di halaman memakai komponen ini. */
export default function Tombol({ varian: v = "utama", bentuk, className, children, wa = false, ikon, ...props }: Props) {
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
  if (ikon) {
    return (
      <a {...props} className={kelasTombol(v, className, bentuk)}>
        {ikon}
        {children}
      </a>
    );
  }
  return (
    <a {...props} className={kelasTombol(v, className, bentuk)}>
      <span className="transition-transform duration-400 ease-halus group-hover/tombol:-translate-x-1.5">{children}</span>
      {/* Panah → muncul saat hover; absolut agar lebar tombol tidak berubah */}
      <ArrowRight
        size={17}
        strokeWidth={1.75}
        aria-hidden
        className="absolute right-3 -translate-x-1 opacity-0 transition-[opacity,translate] duration-400 ease-halus group-hover/tombol:translate-x-0 group-hover/tombol:opacity-100"
      />
    </a>
  );
}
