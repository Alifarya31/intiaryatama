"use client";

import { useState, type ReactNode } from "react";
import { kelasTombol } from "./Tombol";

type Kartu = { id: string; kategori: readonly string[]; isi: ReactNode };
type Props = {
  kategori: readonly string[];
  labelSemua: string;
  labelFilter: string;
  jumlahAwal: number;
  tombolSemua: string;
  tombolRingkas: string;
  kartu: Kartu[];
};

/** Filter + grid. Isi kartu dirender di server dan hanya ditampilkan/disembunyikan di sini. */
export default function FilterPortofolio({
  kategori,
  labelSemua,
  labelFilter,
  jumlahAwal,
  tombolSemua,
  tombolRingkas,
  kartu,
}: Props) {
  const [aktif, setAktif] = useState(labelSemua);
  const [terbuka, setTerbuka] = useState(false);

  const cocok = kartu.filter((k) => aktif === labelSemua || k.kategori.includes(aktif));
  const tampil = terbuka ? cocok : cocok.slice(0, jumlahAwal);

  return (
    <>
      <div role="group" aria-label={labelFilter} className="mt-6 flex flex-wrap gap-x-6">
        {[labelSemua, ...kategori].map((nama) => (
          <button
            key={nama}
            type="button"
            aria-pressed={nama === aktif}
            onClick={() => setAktif(nama)}
            className={`h-11 border-b-2 text-kecil font-medium transition-colors duration-200 hover:text-biru ${
              nama === aktif ? "border-biru text-biru" : "border-transparent text-teks-2"
            }`}
          >
            {nama}
          </button>
        ))}
      </div>
      <p role="status" className="sr-only">
        {tampil.length} proyek ditampilkan
      </p>

      <ul id="daftar-proyek" className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {kartu.map((k) => (
          <li key={k.id} data-muncul className={`kartu-proyek ${tampil.includes(k) ? "" : "hidden"}`}>
            {k.isi}
          </li>
        ))}
      </ul>

      {cocok.length > jumlahAwal && (
        <div className="tombol-proyek mt-10 text-center">
          <button
            type="button"
            aria-expanded={terbuka}
            aria-controls="daftar-proyek"
            onClick={() => setTerbuka(!terbuka)}
            className={kelasTombol("sekunder", "max-sm:w-full")}
          >
            {terbuka ? tombolRingkas : tombolSemua}
          </button>
        </div>
      )}
      {/* Tanpa JavaScript tombolnya tidak berfungsi, jadi semua proyek langsung tampil */}
      <noscript>
        <style>{`.kartu-proyek{display:block!important}.tombol-proyek{display:none}`}</style>
      </noscript>
    </>
  );
}
