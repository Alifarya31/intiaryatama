import type { CSSProperties } from "react";
import { site } from "@/data/site";
import SectionHeader from "./SectionHeader";
import { idIkon, ikonTeknologi } from "./ikonTeknologi";

/** Matriks: kategori di kolom kiri, logo di kanan. Tiap baris muncul bergantian. */
export default function Teknologi() {
  const { teknologi } = site;

  return (
    <section id="teknologi" aria-labelledby="judul-teknologi" className="seksi bg-putih">
      <div className="kontainer">
        <SectionHeader
          id="judul-teknologi"
          nomor={teknologi.nomor}
          badge={teknologi.badge}
          judul={teknologi.judul}
          deskripsi={teknologi.deskripsi}
          className="mb-12"
        />
        <dl className="border-b border-garis">
          {teknologi.kelompok.map((k) => (
            <div
              key={k.judul}
              data-muncul="bergantian"
              className="grid grid-cols-1 lg:grid-cols-[12.5rem_1fr] gap-4 lg:gap-8 border-t border-garis py-6"
            >
              <dt className="text-kecil font-semibold text-teks lg:pt-4">{k.judul}</dt>
              <dd>
                <ul
                  className={`grid gap-3 md:grid-cols-3 xl:grid-cols-4 ${
                    k.daftar.some((d) => d.model) ? "grid-cols-1" : "grid-cols-2"
                  }`}
                >
                  {k.daftar.map((d) => (
                    <li
                      key={d.nama}
                      style={{ "--merek": warnaMerek(d.nama) } as CSSProperties}
                      className="ubin flex h-14 items-center gap-3 rounded-kartu border border-garis bg-putih px-3.5 transition-colors duration-250 ease-halus hover:border-biru"
                    >
                      <Logo nama={d.nama} />
                      <span className="min-w-0 leading-tight">
                        <span className="block text-kecil leading-tight font-semibold text-teks">{d.nama}</span>
                        {d.model && <span className="block text-caption leading-tight text-teks-2">{d.model}</span>}
                      </span>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/** Warna asli brand untuk hover; tanpa ikon memakai warna aksen situs. */
function warnaMerek(nama: string) {
  const ikon = ikonTeknologi[nama];
  return ikon ? `#${ikon.hex}` : "var(--color-biru)";
}

function Logo({ nama }: { nama: string }) {
  const kelas = "logo-merek size-7 shrink-0";
  const ikon = ikonTeknologi[nama];
  if (!ikon) {
    return (
      <span aria-hidden className={`${kelas} grid place-items-center rounded-md border-2 border-current text-[0.6875rem] font-bold`}>
        {nama.replace(/[^A-Z]/g, "").slice(0, 2)}
      </span>
    );
  }
  return (
    <svg aria-hidden className={`${kelas} fill-current`}>
      <use href={`/ikon-teknologi.svg#${idIkon(nama)}`} />
    </svg>
  );
}
