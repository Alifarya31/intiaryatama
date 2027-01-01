import type { CSSProperties } from "react";
import { site } from "@/data/site";
import SectionHeader from "./SectionHeader";

/** Timeline enam langkah: vertikal di HP/tablet, horizontal mulai 1024px. */
export default function Proses() {
  const { proses } = site;

  return (
    <section id="proses" aria-labelledby="judul-proses" className="seksi bg-putih">
      <div className="kontainer">
        <SectionHeader
          id="judul-proses"
          nomor={proses.nomor}
          badge={proses.badge}
          judul={proses.judul}
          deskripsi={proses.deskripsi}
          belah
        />
        {/* Desktop: subgrid menyejajarkan angka, judul, kalimat, dan hasil di semua kolom */}
        <ol data-muncul className="timeline grid grid-cols-1 lg:grid-cols-6 lg:grid-rows-[auto_auto_auto_auto] lg:gap-x-6">
          {proses.langkah.map((langkah, i) => (
            <li
              key={langkah.judul}
              style={{ "--i": i } as CSSProperties}
              className="group relative pl-10 pb-12 last:pb-0 lg:row-span-4 lg:grid lg:grid-rows-subgrid lg:gap-y-0 lg:pl-0 lg:pt-10 lg:pb-0"
            >
              {/* Garis ke langkah berikutnya; titiknya menyala saat garis sampai */}
              <span
                aria-hidden
                className="absolute bg-garis group-last:hidden left-[0.4375rem] top-5 -bottom-5 w-0.5 lg:left-0 lg:-right-6 lg:top-[0.4375rem] lg:bottom-auto lg:w-auto lg:h-0.5"
              >
                <span className="timeline-garis absolute inset-0 bg-biru" />
              </span>
              <span aria-hidden className="absolute left-0 top-3 lg:top-0 size-4 rounded-full border-2 border-biru bg-putih">
                <span className="timeline-titik absolute -inset-0.5 rounded-full bg-biru" />
              </span>

              <p aria-hidden className="text-angka text-teks">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-3 text-h3 lg:text-isi lg:font-bold text-teks">{langkah.judul}</h3>
              <p className="mt-2 text-kecil text-teks-2">{langkah.deskripsi}</p>
              <p className="mt-4 text-kecil text-teks-2 lg:border-t lg:border-garis lg:pt-4">
                <span className="font-semibold text-biru">{proses.labelHasil}</span> {langkah.hasil}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
