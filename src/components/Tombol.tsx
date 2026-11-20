import type { ComponentProps, ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import IkonWhatsApp from "./IkonWhatsApp";

export type VarianTombol = "utama" | "sekunder" | "terang" | "garis-terang" | "wa";
export type UkuranTombol = "md" | "lg";

const dasar =
  "group inline-flex items-center justify-center gap-2 font-semibold whitespace-nowrap rounded-tombol transition-[background-color,border-color,color,box-shadow,translate] duration-200 ease-out motion-safe:active:translate-y-px focus-visible:outline-offset-3";

const varian: Record<VarianTombol, string> = {
  utama: "bg-biru text-on-biru shadow-kartu hover:bg-biru-hover hover:shadow-angkat",
  sekunder: "bg-permukaan text-teks border border-garis-kuat hover:border-teks-3 hover:bg-permukaan-2",
  terang: "bg-white text-[#142b4a] hover:bg-white/90",
  "garis-terang": "text-on-navy border border-on-navy/30 hover:bg-on-navy/10 hover:border-on-navy/50",
  wa: "bg-wa text-on-wa hover:bg-wa-hover shadow-kartu",
};

const ukuran: Record<UkuranTombol, string> = {
  md: "h-11 px-5 text-[0.9375rem]",
  lg: "h-13 px-6 text-base",
};

/** Kelas tombol, dipakai juga oleh <button> di formulir. */
export function kelasTombol(v: VarianTombol = "utama", u: UkuranTombol = "md", tambahan = "") {
  return `${dasar} ${varian[v]} ${ukuran[u]} ${tambahan}`;
}

type Props = Omit<ComponentProps<"a">, "className"> & {
  varian?: VarianTombol;
  ukuran?: UkuranTombol;
  className?: string;
  children: ReactNode;
  /** Ikon di kiri: "wa" menampilkan logo WhatsApp. */
  ikonKiri?: "wa";
  /** Panah di kanan yang bergeser saat hover. */
  panah?: boolean;
  /** Tautan eksternal: buka di tab baru dengan rel yang aman. */
  eksternal?: boolean;
};

/** Tombol berbentuk tautan. Semua CTA di halaman memakai komponen ini. */
export default function Tombol({
  varian: v = "utama",
  ukuran: u = "md",
  className = "",
  children,
  ikonKiri,
  panah = false,
  eksternal = false,
  ...props
}: Props) {
  return (
    <a
      {...props}
      {...(eksternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={kelasTombol(v, u, className)}
    >
      {ikonKiri === "wa" && <IkonWhatsApp size={u === "lg" ? 20 : 18} />}
      <span>{children}</span>
      {panah && (
        <ArrowRight
          size={u === "lg" ? 18 : 16}
          aria-hidden
          className="transition-transform duration-200 ease-out motion-safe:group-hover:translate-x-0.5"
        />
      )}
    </a>
  );
}
