"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";

type Kartu = { id: string; kategori: readonly string[]; /** Selebar grid. */ lebar?: boolean; isi: ReactNode };
type Props = { kategori: readonly string[]; labelSemua: string; labelFilter: string; kartu: Kartu[] };

/** Tombol filter + grid. Isi kartu dirender di server dan hanya ditampilkan/disembunyikan di sini. */
export default function FilterPortofolio({ kategori, labelSemua, labelFilter, kartu }: Props) {
  const [aktif, setAktif] = useState(labelSemua);
  const grup = useRef<HTMLDivElement>(null);
  const indikator = useRef<HTMLSpanElement>(null);
  const grid = useRef<HTMLUListElement>(null);

  // Garis indikator (lebar dasar 1px) meluncur ke tombol aktif lewat transform saja
  function tempatkanIndikator() {
    const tombol = grup.current?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (!tombol || !indikator.current) return;
    const y = tombol.offsetTop + tombol.offsetHeight - 2;
    indikator.current.style.transform = `translate(${tombol.offsetLeft}px, ${y}px) scaleX(${tombol.offsetWidth})`;
  }

  useEffect(() => {
    if (!grup.current) return;
    // Callback pertama datang setelah layout selesai, jadi hidrasi tidak memaksa hitung ulang layout
    const observer = new ResizeObserver(tempatkanIndikator);
    observer.observe(grup.current);
    return () => observer.disconnect();
  }, []);

  function pilih(nama: string) {
    if (nama === aktif) return;
    const terapkan = () => {
      flushSync(() => setAktif(nama));
      tempatkanIndikator();
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return terapkan();
    if ("startViewTransition" in document) {
      document.startViewTransition(terapkan);
      return;
    }
    terapkan();
    grid.current?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 400, easing: "cubic-bezier(.2,.8,.2,1)" });
  }

  const cocok = (k: Kartu) => aktif === labelSemua || k.kategori.includes(aktif);

  // Kartu kecil terakhir yang sendirian di barisnya dilebarkan (2 kolom di tablet, 3 di desktop)
  const kecil = kartu.filter((k) => cocok(k) && !k.lebar);
  const terakhir = kecil.at(-1);
  const kelasSisa = `${kecil.length % 2 === 1 ? "sendiri-md" : ""} ${kecil.length % 3 === 1 ? "sendiri-lg" : ""}`;

  return (
    <>
      <div ref={grup} role="group" aria-label={labelFilter} className="relative mb-10 flex flex-wrap gap-x-6 gap-y-1">
        {[labelSemua, ...kategori].map((nama) => (
          <button
            key={nama}
            type="button"
            aria-pressed={nama === aktif}
            onClick={() => pilih(nama)}
            className={`h-11 text-kecil font-medium transition-colors duration-200 hover:text-biru ${
              nama === aktif ? "text-biru" : "text-teks-2"
            }`}
          >
            {nama}
          </button>
        ))}
        <span
          ref={indikator}
          aria-hidden
          className="absolute left-0 top-0 h-0.5 w-px origin-left [transform:scaleX(0)] bg-biru transition-transform duration-400 ease-halus"
        />
      </div>
      <p role="status" className="sr-only">
        {kartu.filter(cocok).length} proyek ditampilkan
      </p>

      <ul ref={grid} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {kartu.map((k) => (
          <li
            key={k.id}
            hidden={!cocok(k)}
            data-muncul="bergantian"
            className={`kartu-proyek ${k.lebar ? "col-span-full" : ""} ${k === terakhir ? kelasSisa : ""}`}
            style={{ viewTransitionName: `proyek-${k.id}` }}
          >
            {k.isi}
          </li>
        ))}
      </ul>
    </>
  );
}
