import type { CSSProperties } from "react";
import { site } from "@/data/site";
import SectionHeader from "./SectionHeader";
import { idIkon, ikonTeknologi, simbolIkon } from "./ikonTeknologi";

/** Kartu model AI, lalu marquee teknologi dua baris. Gerakan & hover ada di globals.css. */
export default function Teknologi() {
  const { teknologi } = site;
  const { ai, alat } = teknologi;

  return (
    <section id="teknologi" aria-labelledby="judul-teknologi" className="seksi overflow-hidden bg-putih">
      <svg aria-hidden className="hidden" dangerouslySetInnerHTML={{ __html: simbolIkon }} />

      <div className="kontainer">
        <SectionHeader
          id="judul-teknologi"
          nomor={teknologi.nomor}
          badge={teknologi.badge}
          judul={teknologi.judul}
          deskripsi={teknologi.deskripsi}
          className="mb-12"
        />
        <h3 className="text-h3 text-teks">{ai.judul}</h3>
        <ul className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {ai.daftar.map(({ nama, model }) => (
            <li
              key={nama}
              data-muncul="kartu"
              style={warnaMerek(nama)}
              className="bermerek rounded-[14px] border bg-putih p-[22px]"
            >
              <div className="flex items-center gap-3">
                <Logo nama={nama} className="size-7" />
                <p className="text-xl font-semibold text-teks">{nama}</p>
              </div>
              <ul className="mt-4 flex flex-wrap gap-2">
                {model.map((m) => (
                  <li key={m} className="rounded-full bg-[#f1f5f9] px-2.5 py-1 font-mono text-[11px] leading-4 text-teks-2">
                    {m}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
        <h3 className="mt-16 text-h3 text-teks">{alat.judul}</h3>
        <div className="marquee mt-5">
          <BarisMarquee daftar={alat.daftar} />
          {/* Isinya sama dengan baris pertama, jadi cukup dibacakan sekali */}
          <BarisMarquee daftar={alat.daftar.toReversed()} balik />
        </div>
      </div>
    </section>
  );
}

/** Isi digandakan supaya putarannya menyambung tanpa jeda. */
function BarisMarquee({ daftar, balik = false }: { daftar: string[]; balik?: boolean }) {
  return (
    <div aria-hidden={balik || undefined} className={`marquee-baris ${balik ? "marquee-balik" : ""}`}>
      {[false, true].map((salinan) => (
        <ul key={String(salinan)} aria-hidden={salinan || undefined}>
          {daftar.map((nama) => (
            <li
              key={nama}
              style={warnaMerek(nama)}
              className="bermerek flex h-12 shrink-0 items-center gap-2.5 rounded-full border bg-putih px-5 text-base whitespace-nowrap text-teks"
            >
              <Logo nama={nama} className="size-5" />
              {nama}
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}

/** Warna asli brand untuk hover; tanpa logo memakai warna aksen situs. */
function warnaMerek(nama: string) {
  const ikon = ikonTeknologi[nama];
  return { "--merek": ikon ? `#${ikon.hex}` : "var(--color-biru)" } as CSSProperties;
}

function Logo({ nama, className }: { nama: string; className: string }) {
  if (!ikonTeknologi[nama]) {
    return (
      <span aria-hidden className={`logo-merek ${className} grid shrink-0 place-items-center rounded-sm border border-current text-[8px] leading-none font-bold`}>
        {nama.slice(0, 3)}
      </span>
    );
  }
  return (
    <svg aria-hidden className={`logo-merek ${className} shrink-0 fill-current`}>
      <use href={`#${idIkon(nama)}`} />
    </svg>
  );
}
