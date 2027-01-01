import type { CSSProperties } from "react";
import { site } from "@/data/site";
import SectionHeader from "./SectionHeader";
import { ikonTeknologi } from "./ikonTeknologi";

const kelasUbin =
  "ubin group/ubin rounded-kartu border border-garis bg-putih transition-[translate,border-color] duration-250 ease-halus hover:-translate-y-0.5 hover:border-biru";

/**
 * Dua tab tanpa JavaScript: radio + :has() di globals.css menentukan panel yang tampil.
 * Animasi masuk & pergantian tab ditambahkan oleh GerakanMasuk (data-muncul="gelombang").
 */
export default function Teknologi() {
  const { teknologi } = site;
  const namaAlat = teknologi.alat.daftar;

  return (
    <section id="teknologi" aria-labelledby="judul-teknologi" className="seksi bg-putih">
      <SpriteLogo nama={[...teknologi.ai.daftar.map((p) => p.nama), ...namaAlat]} />
      <div className="kontainer">
        <SectionHeader
          id="judul-teknologi"
          nomor={teknologi.nomor}
          badge={teknologi.badge}
          judul={teknologi.judul}
          deskripsi={teknologi.deskripsi}
          className="mb-8 md:mb-10"
        />

        <div className="tab-teknologi">
          <div
            role="radiogroup"
            aria-label={teknologi.labelTab}
            className="relative mb-8 grid max-w-xl grid-cols-2 border-b border-garis"
          >
            {[teknologi.ai, teknologi.alat].map((grup, i) => (
              <label
                key={grup.judul}
                className="grid min-h-12 cursor-pointer place-items-center px-2 py-2 text-center text-kecil leading-snug font-semibold text-teks-2 text-balance transition-colors duration-250 hover:text-biru has-checked:text-biru has-focus-visible:outline-2 has-focus-visible:outline-biru"
              >
                <input
                  type="radio"
                  name="tab-teknologi"
                  value={i === 0 ? "ai" : "alat"}
                  defaultChecked={i === 0}
                  className="sr-only"
                />
                {grup.judul}
              </label>
            ))}
            <span
              aria-hidden
              className="tab-indikator absolute -bottom-px left-0 h-0.5 w-1/2 bg-biru transition-transform duration-400 ease-halus"
            />
          </div>

          {/* Kedua panel menempati sel grid yang sama supaya bisa saling memudar */}
          <div className="grid">
            <div data-panel="ai" className="panel-teknologi">
              <h3 className="sr-only">{teknologi.ai.judul}</h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                {teknologi.ai.daftar.map((penyedia) => (
                  <li key={penyedia.nama} data-muncul="gelombang" style={warnaMerek(penyedia.nama)} className={`${kelasUbin} p-6`}>
                    <div className="flex items-center gap-3">
                      <Logo nama={penyedia.nama} />
                      <p className="text-h3 text-teks">{penyedia.nama}</p>
                    </div>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {penyedia.model.map((m) => (
                        <li key={m} data-chip className="rounded-full border border-garis bg-abu px-3 py-1 text-sm font-medium text-teks-2">
                          {m}
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
            </div>

            <div data-panel="alat" className="panel-teknologi min-w-0">
              <h3 className="sr-only">{teknologi.alat.judul}</h3>
              <ul className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 md:gap-4">
                {namaAlat.map((nama) => (
                  <li
                    key={nama}
                    data-muncul="gelombang"
                    style={warnaMerek(nama)}
                    className={`${kelasUbin} flex flex-col items-center gap-3 px-1 py-5 md:py-6`}
                  >
                    <Logo nama={nama} />
                    <p className="text-sm font-medium text-teks">{nama}</p>
                  </li>
                ))}
              </ul>

              {/* Hiasan: isinya sama dengan grid di atas, jadi disembunyikan dari pembaca layar */}
              <div aria-hidden className="marquee mt-8 flex flex-col gap-6 overflow-hidden">
                <BarisLogo nama={namaAlat} />
                <BarisLogo nama={[...namaAlat].reverse()} className="marquee-balik hidden md:flex" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Dua salinan identik: saat bergeser -50% salinan kedua menempati posisi awal. */
function BarisLogo({ nama, className = "flex" }: { nama: string[]; className?: string }) {
  return (
    <div className={`marquee-jalur w-max ${className}`}>
      {[...nama, ...nama].map((n, i) => (
        <span key={i} className="mr-14">
          <Logo nama={n} />
        </span>
      ))}
    </div>
  );
}

const idIkon = (nama: string) => `logo-${nama.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

/** Warna asli brand untuk hover; tanpa ikon memakai warna aksen situs. */
function warnaMerek(nama: string) {
  const ikon = ikonTeknologi[nama];
  return { "--merek": ikon ? `#${ikon.hex}` : "var(--color-biru)" } as CSSProperties;
}

/** Path tiap logo ditulis sekali di sini, lalu dipakai ulang lewat <use>. */
function SpriteLogo({ nama }: { nama: string[] }) {
  return (
    <svg aria-hidden width="0" height="0" className="absolute">
      {nama.map((n) => {
        const ikon = ikonTeknologi[n];
        return (
          ikon && (
            <symbol key={n} id={idIkon(n)} viewBox="0 0 24 24">
              <path d={ikon.path} />
            </symbol>
          )
        );
      })}
    </svg>
  );
}

function Logo({ nama }: { nama: string }) {
  const kelas = "logo-merek size-7 shrink-0";
  if (!ikonTeknologi[nama]) {
    const inisial = nama.replace(/[^A-Z]/g, "").slice(0, 2);
    return (
      <span aria-hidden className={`${kelas} grid place-items-center rounded-kecil border-2 border-current text-xs font-bold`}>
        {inisial}
      </span>
    );
  }
  return (
    <svg aria-hidden className={`${kelas} fill-current`}>
      <use href={`#${idIkon(nama)}`} />
    </svg>
  );
}
